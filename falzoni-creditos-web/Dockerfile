# Dockerfile para aplicação Nuxt.js com Nginx Alpine

# Stage 1: Build da aplicação
FROM node:22.17-alpine AS builder

# Definir diretório de trabalho
WORKDIR /app

# Adicionar ARG para receber variável em tempo de execução
ARG NUXT_PUBLIC_API_URL
ENV NUXT_PUBLIC_API_URL=$NUXT_PUBLIC_API_URL

# Copiar arquivos de dependências
COPY package*.json ./

# Instalar dependências
RUN npm ci --only=production

# Copiar código fonte
COPY . .

# Build da aplicação Nuxt como site estático
RUN npm run generate

# Stage 2: Servir com Nginx
FROM nginx:alpine

# Remover configuração padrão do Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copiar arquivos buildados do Nuxt
COPY --from=builder /app/.output/public /usr/share/nginx/html

# Ajustar permissões dos arquivos
RUN chown -R nginx:nginx /usr/share/nginx/html && \
    chmod -R 755 /usr/share/nginx/html

# Copiar configuração personalizada do Nginx
COPY nginx.conf /etc/nginx/nginx.conf

# Expor porta 80
EXPOSE 80

# Comando para iniciar o Nginx
CMD ["nginx", "-g", "daemon off;"]
