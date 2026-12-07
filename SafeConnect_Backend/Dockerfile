# syntax=docker/dockerfile:1

# --- Build Stage (Java 21 + Maven Wrapper) ---
FROM eclipse-temurin:21-jdk AS builder

WORKDIR /build

# Copy Maven wrapper and POM first for dependency layer caching
COPY .mvn/ .mvn/
COPY mvnw pom.xml ./

# Normalize Windows line endings if present and ensure wrapper is executable
RUN sed -i 's/\r$//' mvnw && chmod +x mvnw \
    && ./mvnw -B dependency:go-offline

# Copy application source and ensure local secret overrides are never present
COPY src/ src/
RUN rm -f src/main/resources/application-local.properties \
          src/main/resources/application-cloud-local.properties \
          src/main/resources/*-local.properties

# Build Spring Boot executable JAR (tests run separately in CI)
RUN ./mvnw -B clean package -DskipTests \
    && JAR_FILE="$(find target -maxdepth 1 -type f -name '*.jar' ! -name '*.original' | head -n 1)" \
    && test -n "$JAR_FILE" \
    && cp "$JAR_FILE" /build/app.jar

# --- Runtime Stage (Java 21 JRE) ---
FROM eclipse-temurin:21-jre

WORKDIR /app

# Create non-root runtime user and upload storage directory
RUN groupadd --system safeconnect \
    && useradd --system --gid safeconnect --home-dir /app safeconnect \
    && mkdir -p /app/uploads/resources \
    && chown -R safeconnect:safeconnect /app

COPY --from=builder /build/app.jar /app/app.jar
RUN chown safeconnect:safeconnect /app/app.jar

ENV SPRING_PROFILES_ACTIVE=cloud \
    PORT=8080 \
    JAVA_OPTS="-XX:MaxRAMPercentage=75.0"

EXPOSE 8080

USER safeconnect

# Render injects PORT; credentials and JWT secret come strictly from environment variables
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -Dserver.port=${PORT:-8080} -Dspring.profiles.active=${SPRING_PROFILES_ACTIVE:-cloud} -jar /app/app.jar"]
