package plataforma.controller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping; // Importante
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.Valid;
import plataforma.model.Produto;
import plataforma.model.StatusProduto;
import plataforma.model.Usuario;
import plataforma.repository.ProdutoRepository;
import plataforma.service.NotificacaoService;

// define a rota base de acesso aos produtos e permite conexões de diferentes origens
@RestController
@RequestMapping("/produtos")
@CrossOrigin(origins = "*")
public class ProdutoController {

    // declara o serviço de notificações para enviar alertas quando produtos forem alterados
    private final NotificacaoService notificacaoService;

    // injeta a interface do repositório para realizar operações diretas no banco de dados
    @Autowired
    private ProdutoRepository produtoRepository;

    // @Autowired
    // private ProdutoService produtoService;

    // inicializa o controlador configurando a dependência do serviço de notificação


    ProdutoController(NotificacaoService notificacaoService) {
        this.notificacaoService = notificacaoService;
    }

    // define o endpoint de listagem que aceita filtros opcionais de nome categoria e dono
    @GetMapping
    public List<Produto> listar(
            @RequestParam(required = false) String nome,
            @RequestParam(required = false) plataforma.model.Categoria categoria,
            @RequestParam(required = false) Long donoId) {
        
        // verifica se a busca é por um dono específico para mostrar apenas os itens ativos dele
        if (donoId != null) {
            // criando um objeto usuário apenas com ID para busca (o JPA entende)
            Usuario filtroDono = new Usuario();
            filtroDono.setId(donoId);
            return produtoRepository.findByDonoAndAtivoTrue(filtroDono);
        } 
        // executa a busca por parte do nome ignorando letras maiúsculas ou minúsculas
        else if (nome != null && !nome.isEmpty()) {
            return produtoRepository.findByNomeContainingIgnoreCaseAndAtivoTrue(nome);
        } 
        // filtra os produtos pela categoria selecionada garantindo que o item esteja ativo
        else if (categoria != null) {
            return produtoRepository.findByCategoriaAndAtivoTrue(categoria);
        }
        // retorna todos os produtos ativos do sistema caso nenhum filtro seja aplicado
        return produtoRepository.findByAtivoTrue(); 
    }

    // busca as informações detalhadas de um único produto através do seu identificador
    @GetMapping("/{id}")
    public ResponseEntity<Produto> buscarPorId(@PathVariable Long id) {
        return produtoRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // cria um novo produto recebendo os dados em formato json e um arquivo de imagem
    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> criar(
            @RequestPart("produto") @Valid Produto produto, // @Valid valida nome, descricao, categoria
            @RequestPart(value = "imagem", required = false) MultipartFile imagem,
            @AuthenticationPrincipal Usuario usuarioLogado) { 

        try {
            // valida se existe um usuário autenticado através do token enviado na requisição
            if (usuarioLogado == null) {
                return ResponseEntity.status(403).body("Usuário não autenticado.");
            }

            // obriga o envio de uma imagem no momento do cadastro do produto
            if (imagem == null || imagem.isEmpty()) {
                return ResponseEntity.badRequest().body(java.util.Map.of("imagem", "A imagem é obrigatória!"));
            }
            // limita o tamanho do arquivo de imagem para evitar sobrecarga no servidor
            if (imagem.getSize() > 2 * 1024 * 1024) {
                return ResponseEntity.badRequest().body(java.util.Map.of("imagem", "Imagem muito grande. Máximo 2MB!"));
            }
            
            // gera um nome único para o arquivo usando o tempo atual para evitar sobreposição
            String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
            Path caminho = Paths.get("uploads/" + nomeArquivo);
            Files.createDirectories(caminho.getParent());
            Files.write(caminho, imagem.getBytes());
            // salva o caminho local da imagem no atributo foto do objeto produto
            produto.setFoto(caminho.toString());

            // vincula o produto ao usuário logado e define o estado inicial como ativo
            produto.setDono(usuarioLogado);
            produto.setAtivo(true); // Garante que nasce ativo
            
            return ResponseEntity.ok(produtoRepository.save(produto));

        } catch (IOException e) {
            return ResponseEntity.internalServerError().body("Erro ao salvar imagem: " + e.getMessage());
        }
    }

    // atualiza os dados de um produto existente verificando as permissões de dono
    @PutMapping(value = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> atualizar(
            @PathVariable Long id,
            @RequestPart("produto") @Valid Produto produtoAtualizado, 
            @RequestPart(value = "imagem", required = false) MultipartFile imagem,
            @AuthenticationPrincipal Usuario usuarioLogado) {
        
        return produtoRepository.findById(id).map(produtoExistente -> {
            
            // impede que um usuário edite um produto que não pertence a ele
            if (!produtoExistente.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).body("Proibido.");
            }

            // atualiza as informações básicas do produto com os novos dados recebidos
            produtoExistente.setNome(produtoAtualizado.getNome());
            produtoExistente.setDescricao(produtoAtualizado.getDescricao());
            produtoExistente.setCategoria(produtoAtualizado.getCategoria());
            produtoExistente.setCondicao(produtoAtualizado.getCondicao());
            
            // processa a nova imagem caso o usuário tenha enviado uma atualização de foto
            if (imagem != null && !imagem.isEmpty()) {
                try {
                    String nomeArquivo = System.currentTimeMillis() + "_" + imagem.getOriginalFilename();
                    Path caminho = Paths.get("uploads/" + nomeArquivo);
                    Files.createDirectories(caminho.getParent());
                    Files.write(caminho, imagem.getBytes());
                    produtoExistente.setFoto(caminho.toString());
                } catch (IOException e) {
                    throw new RuntimeException("Erro ao salvar imagem", e);
                }
            }

            return ResponseEntity.ok(produtoRepository.save(produtoExistente));
        }).orElse(ResponseEntity.notFound().build());
    }

    // executa a exclusão lógica do produto alterando seu status em vez de remover
    @DeleteMapping("/{id}")
    public ResponseEntity<?> excluir(@PathVariable Long id, @AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findById(id).map(produto -> {
            
            // valida se o autor da requisição de exclusão é realmente o dono do item
            if (!produto.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).build();
            }

            // desativa o produto da vitrine e marca seu estado interno como excluído
            produto.setAtivo(false); 
            produto.setStatus(StatusProduto.EXCLUIDO); 
            
            produtoRepository.save(produto);
            // envia notificação automática para os usuários que favoritaram esse item
            notificacaoService.notificarProdutoFavoritoExcluido(produto);
            
            return ResponseEntity.noContent().build();
        }).orElse(ResponseEntity.notFound().build());
    }

    // lista os produtos que foram movidos para a lixeira pelo usuário logado
    @GetMapping("/lixeira")
    public List<Produto> listarLixeira(@AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findByDonoAndAtivoFalse(usuarioLogado);
    }

    // restaura um produto da lixeira voltando seu status para disponível na vitrine
    @PutMapping("/{id}/restaurar")
    public ResponseEntity<?> restaurar(@PathVariable Long id, @AuthenticationPrincipal Usuario usuarioLogado) {
        return produtoRepository.findById(id).map(produto -> {
            
            if (!produto.getDono().getId().equals(usuarioLogado.getId())) {
                return ResponseEntity.status(403).build();
            }

            produto.setAtivo(true);
            produto.setStatus(StatusProduto.DISPONIVEL);
            return ResponseEntity.ok(produtoRepository.save(produto));
        }).orElse(ResponseEntity.notFound().build());
    }
    

    @GetMapping("/usuario/{id}")
    public List<Produto> listarPorUsuario(@PathVariable Long id) {
        // Ajustado para usar lógica direta ou via service se atualizado
         Usuario u = new Usuario(); 
         u.setId(id);
         return produtoRepository.findByDonoAndAtivoTrue(u);
        // return produtoService.listarPorUsuario(id);
    }

}
