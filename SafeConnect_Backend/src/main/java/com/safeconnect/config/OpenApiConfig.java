package com.safeconnect.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import java.util.List;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configures OpenAPI 3 / Swagger UI metadata and JWT Bearer security scheme
 * without exposing protected endpoints or attaching global auth requirements to public routes.
 */
@Configuration
public class OpenApiConfig {

    public static final String BEARER_SCHEME_NAME = "bearerAuth";

    @Bean
    public OpenAPI safeConnectOpenAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("SafeConnect Women Safety Platform API")
                .version("1.0.0")
                .description(
                    "REST API for SafeConnect public safety resources, official portals, "
                        + "SakhiCircle community endpoints (USER/ADMIN JWT), and Admin moderation/CMS (ADMIN JWT)."
                ))
            .servers(List.of(new Server().url("/").description("Current Server")))
            .components(new Components()
                .addSecuritySchemes(
                    BEARER_SCHEME_NAME,
                    new SecurityScheme()
                        .name(BEARER_SCHEME_NAME)
                        .type(SecurityScheme.Type.HTTP)
                        .scheme("bearer")
                        .bearerFormat("JWT")
                        .description("Enter the JWT returned by POST /api/auth/login.")
                ));
    }
}
