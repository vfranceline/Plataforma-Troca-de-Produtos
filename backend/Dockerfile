# backend/Dockerfile
FROM ubuntu:22.04

# Instala Java 21, Maven e utilitários
RUN apt-get update && \
    apt-get install -y curl wget unzip openjdk-21-jdk maven && \
    apt-get clean

WORKDIR /app

# Copia o projeto
COPY pom.xml .
COPY src ./src

# Compila o projeto
RUN mvn clean package -DskipTests

# procura qualquer arquivo .jar na pasta target e o renomeia para 'app.jar' garantindo que o nome esteja sempre certo
RUN find target -type f -name "*.jar" ! -name "*original*" -exec cp {} app.jar \;

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]
