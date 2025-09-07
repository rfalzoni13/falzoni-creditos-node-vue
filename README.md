# Projeto de Demonstração Falzoni Créditos por Renato Falzoni

Este projeto é de simples demonstração, desenvolvido com tecnologia Nest.js 11 para Back end, Nuxt.js 4 para Frontend e com RabbitMQ para troca de mensagens

Após baixar ou clonar os projetos, os mesmos podem ser executados cada um individualmente na IDE de sua preferência (recomenda-se VS Code), para isso é necessário que esteja instalado ou rodando em um container à parte o RabbitMQ apontando para a porta 5672. Ou você pode executar diretamente o arquivo Docker Compose contido na raiz do projeto (recomendado).

Os requisitos para executar os projetos são:
- Node (à partir da versão 20+)
- MySQL (à partir da versão 8)
- Docker (com Docker Compose) para execução dos containers

Comando para rodar o Docker Compose:

`docker compose up -d`

O banco de dados utilizado na aplicação é o MySQL na versão 8.0.43. O pode ser executado localmente, ou pode ser executado pelo Docker Compose e também é necessário criar um arquivo .env à partir de .env.example para incluir as chaves de conexão para o banco.

O projeto segue rigorosamente os padrões SOLID, YIELD, KISS, DRY para um código mais simples, plausível e de fácil manutenção.

O projeto Falzoni Créditos segue a seguinte estrutura:
- falzoni-creditos-web: Projeto Frontend Nuxt.js, que segue a UI e a interface de funcionalidades
- falzoni-java-creditos-nf: Projeto Backend que contém os serviços e regras de negócio

Os projetos por padrão são executados nas seguintes portas (em ambiente de desenvolvimento):
- RabbitMQ: Executado na porta 5672 com interface na 15672
- MySQL: Execuado na porta 3306
- API: Executado na porta 3000
- Web: Executado na porta padrão 80
