package plataforma.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
@EnableWebSecurity
public class SecurityConfig {

    // @Autowired
    // private SecurityFilter securityFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        return http
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            .csrf(csrf -> csrf.disable())
            .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(req -> {
                // --- LIBERAÇÃO GERAL ---
                req.requestMatchers("/auth/**").permitAll();
                req.requestMatchers("/produtos/**").permitAll(); 
                req.requestMatchers("/uploads/**").permitAll();
                
                // Permite qualquer outra requisição para facilitar testes
                req.anyRequest().permitAll(); 
            })
            // Removemos o filtro de token para evitar erros de autenticação na sua parte
            .build();
            // .cors(cors -> cors.configurationSource(corsConfigurationSource()))
            // .csrf(csrf -> csrf.disable())
            // .sessionManagement(sm -> sm.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            // .authorizeHttpRequests(req -> {
            //     req.requestMatchers(HttpMethod.POST, "/auth/login").permitAll();
            //     req.requestMatchers(HttpMethod.POST, "/auth/register").permitAll();
                
            //     req.requestMatchers(HttpMethod.GET, "/produtos").permitAll();  // vr produtos sem login
            //     req.requestMatchers(HttpMethod.GET, "/uploads/**").permitAll(); // ver as fotos sem login

            //     req.anyRequest().authenticated(); // o rsto precisa de token
            // })
            // .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
            // .build();
    }

    // Configuração para aceitar pedidos do Angular (localhost:4200)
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