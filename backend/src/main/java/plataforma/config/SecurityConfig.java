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
 * Classe de configuração principal de segurança do spring security
 * Define quem pode acessar o que e como a autenticação funciona
 */
@Configuration
@EnableWebSecurity
public class SecurityConfig {

    @Autowired
    private SecurityFilter securityFilter;

    /**
     * Define a cadeia de filtros de segurança
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            // Configura o CORS (Cross-Origin Resource Sharing) para permitir que o Angular acesse o Backend
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            // Desabilita CSRF pois estamos usando autenticação via Token (Stateless), não via Sessão/Cookies
            .csrf(csrf -> csrf.disable())
            // Define que a aplicação não guardará estado/sessão do usuário no servidor (Stateless)
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(req -> {
                // 1. Permite requisições OPTIONS (Preflight) globalmente - Essencial para evitar erros de CORS em PUT/DELETE
                req.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll();
                
                // 2. Libera endpoints públicos (Login, Registro e visualização de Produtos)
                req.requestMatchers(HttpMethod.POST, "/auth/**").permitAll();
                req.requestMatchers(HttpMethod.GET, "/produtos/**").permitAll();
                req.requestMatchers(HttpMethod.GET, "/uploads/**").permitAll(); // Libera acesso às imagens

                req.requestMatchers("/propostas/**").authenticated(); // Endpoints de propostas — REQUEREM TOKEN
                // 3. Qualquer outra rota exige que o usuário esteja autenticado (Token válido)
                req.anyRequest().authenticated(); 
            })
            // Adiciona nosso filtro de Token ANTES do filtro padrão de usuário/senha do Spring
            .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
            .build();
    }

    /**
     * Configuração detalhada do CORS
     * Diz quais sites (origins) e métodos HTTP são aceitos
     */
    @Bean
    public UrlBasedCorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:4200"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration configuration) throws Exception {
        return configuration.getAuthenticationManager();
    }


}