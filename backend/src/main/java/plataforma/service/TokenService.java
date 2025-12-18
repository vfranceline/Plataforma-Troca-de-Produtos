package plataforma.service;

import java.nio.charset.StandardCharsets;
import java.util.Date;
import javax.crypto.SecretKey;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;
import plataforma.model.Usuario;

/**
 * Serviço responsável por manipular o Token JWT (JSON Web Token).
 * Aqui geramos o token no login e validamos o token nas requisições protegidas.
 */
@Service
public class TokenService {
    
    // Segredo configurado no application.properties
    // É usado para assinar digitalmente o token
    @Value("${api.security.token.secret}")
    private String secret;

    /**
     * Gera um token JWT para um usuário autenticado.
     * O token contém o ID e Email do usuário e uma data de expiração.
     */
    public String gerarToken (Usuario usuario){
        long expiracao = 7200000; // 2 horas em milissegundos
        
        // Cria a chave criptográfica usando o segredo
        SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        
        return Jwts.builder()
                .setSubject(usuario.getEmail()) // Define o Email como "Assunto" (identificador principal)
                .claim("id", usuario.getId())   // Adiciona o ID no payload (corpo do token)
                .claim("nome", usuario.getNome())
                .setIssuedAt(new Date())        // Data de criação
                .setExpiration(new Date(System.currentTimeMillis() + expiracao)) // Data de validade
                .signWith(key, SignatureAlgorithm.HS256) // Assina com algoritmo seguro
                .compact(); // Compacta em uma String
    }

    /**
     * Valida o token e recupera o "Subject" (Email) que estava guardado nele.
     * Se o token for inválido ou expirado, retorna null.
     */
    public String getSubject (String token){
        try {
            SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
            
            // Faz o parser (leitura) do token. Se a assinatura não bater, lança exceção.
            Claims claims = Jwts.parserBuilder()
                                .setSigningKey(key)
                                .build()
                                .parseClaimsJws(token)
                                .getBody();
            
            return claims.getSubject(); // Retorna o email
        } catch (Exception e) {
            return null; // Token inválido, expirado ou adulterado
        }
    }
}