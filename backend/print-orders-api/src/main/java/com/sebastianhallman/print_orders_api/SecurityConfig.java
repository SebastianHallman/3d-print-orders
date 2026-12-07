package com.sebastianhallman.print_orders_api;

import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.servlet.util.matcher.PathPatternRequestMatcher;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;


@Configuration 
public class SecurityConfig {
    @Bean
    public SecurityFilterChain springSecurityWebFilterChain(
            HttpSecurity http, @Value("${frontend.origin:http://localhost:3000}") String frontendOrigin) {
        http.authorizeHttpRequests((authorize) -> authorize
            .requestMatchers(HttpMethod.POST,"/orders/add").permitAll()
            .requestMatchers(HttpMethod.GET, "/orders/status").permitAll()
            .requestMatchers(HttpMethod.GET, "/csrf").permitAll()
            .requestMatchers(HttpMethod.GET, "/orders/{id}").permitAll()
                .anyRequest().authenticated()
        ).formLogin(form -> form.defaultSuccessUrl(frontendOrigin + "/admin", true))
        .exceptionHandling((e) -> e.defaultAuthenticationEntryPointFor(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED), PathPatternRequestMatcher.withDefaults().matcher(HttpMethod.GET, "/orders")))
        .logout(logout -> logout.logoutSuccessUrl(frontendOrigin + "/admin/login"))
        .cors(cors -> cors.configurationSource(corsConfigurationSource(frontendOrigin)))
        .csrf(config -> config.ignoringRequestMatchers((PathPatternRequestMatcher.withDefaults().matcher(HttpMethod.POST, "/orders/add")))
    );
        return http.build();
    }

    private UrlBasedCorsConfigurationSource corsConfigurationSource(String frontendOrigin) {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(List.of(frontendOrigin));
        configuration.setAllowedMethods(List.of("GET", "POST", "PATCH", "DELETE"));
        configuration.setAllowedHeaders(List.of("Content-Type", "X-CSRF-TOKEN"));
        configuration.setAllowCredentials(true);
        configuration.validateAllowCredentials();

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/orders/**", configuration);
        source.registerCorsConfiguration("/csrf", configuration);
        return source;
    }
}

