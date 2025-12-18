package plataforma.config;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

/**
 * Classe de configuração principal de segurança do Spring Security.
 * Define as regras de quem pode acessar o que (Autorização) e como (Autenticação).
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private SecurityFilter securityFilter; // Nosso filtro customizado que lê o Token

    /**
     * Configura a corrente de filtros de segurança (Security Filter Chain).
     * O Spring intercepta todas as requisições HTTP aqui.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            // Configura o CORS (Cross-Origin Resource Sharing) para permitir o Frontend
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            
            // Desabilita CSRF (não é necessário em APIs Stateless baseadas em Token)
            .csrf(csrf -> csrf.disable())
            
            // Configuração para permitir o console do banco H2 (ambiente de dev)
            .headers(headers -> headers.frameOptions(frameOptions -> frameOptions.disable()))
            
            // Define a política de sessão como STATELESS (sem sessão no servidor, tudo via Token)
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            
            // Define as permissões de acesso por URL
            .authorizeHttpRequests(req -> {
                // Métodos OPTIONS (pre-flight do navegador) liberados
                req.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll();
                
                // Rotas PÚBLICAS (Login, Registro, Visualizar Produtos)
                req.requestMatchers(HttpMethod.POST, "/auth/**").permitAll();
                req.requestMatchers(HttpMethod.GET, "/produtos/**").permitAll();
                req.requestMatchers(HttpMethod.GET, "/uploads/**").permitAll();
                req.requestMatchers(HttpMethod.POST, "/auth/restaurar").permitAll();
                req.requestMatchers("/h2-console/**").permitAll();
                
                // Rotas PRIVADAS (Propostas, Histórico, etc) exigem autenticação
                req.requestMatchers("/propostas/**").authenticated();
                req.requestMatchers("/api/historico-trocas/**").authenticated();
                
                // Qualquer outra rota não mapeada acima exige autenticação
                req.anyRequest().authenticated();
            })
            // Adiciona nosso filtro de Token ANTES do filtro padrão de usuário/senha
            .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }
    
    /**
     * Configuração detalhada do CORS.
     * Permite que o Angular (localhost:4200) converse com o Backend.
     */
    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:4200")); // Origem permitida
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS")); // Verbos permitidos
        config.setAllowedHeaders(List.of("*")); // Cabeçalhos permitidos
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    /**
     * Define o algoritmo de hash de senha (BCrypt).
     * O Spring usará isso para conferir senhas no login e criptografar no registro.
     */
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    // Expõe o AuthenticationManager para ser usado no Controller se necessário
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }
}