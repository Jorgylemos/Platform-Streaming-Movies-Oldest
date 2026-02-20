## 📑 Sumário

- [🎬 StreamApp - Plataforma de Streaming de Filmes](#-streamapp---plataforma-de-streaming-de-filmes)
- [🚀 Visão Geral](#-visão-geral)
  - [Principais Funcionalidades](#principais-funcionalidades)
- [📐 Design do Sistema](#-design-do-sistema)
  - [Arquitetura de Microsserviços](#arquitetura-de-microsserviços)
- [📂 Estrutura do Projeto](#-estrutura-do-projeto)
- [✅ Tarefas Pendentes](#-tarefas-pendentes)
- [⚙️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)


<h1>🎬 StreamApp - Plataforma de Streaming de Filmes</h1>
<p>
StreamApp, é uma aplicação de streaming de filmes que permite aos usuários explorar, assistir e interagir com uma ampla variedade de conteúdos audiovisuais. O projeto utiliza uma arquitetura backend robusta com autenticação segura, cache de dados, processamento de vídeos e armazenamento em nuvem, garantindo uma experiência rápida e otimizada para os usuários.
</p>

<h2>🚀 Visão Geral</h2>
<p>
O objetivo do StreamApp é fornecer uma experiência de navegação e visualização de filmes personalizada e interativa. Este projeto foi desenvolvido com foco em segurança, escalabilidade e uma arquitetura de alta disponibilidade para suportar um grande volume de usuários.
</p>

<h3>Principais Funcionalidades</h3>
<ul>
<li><b>Cadastro e Login:</b> Permite que os usuários se registrem e façam login com autenticação JWT para sessões seguras.</li>
<li><b>Perfil de Usuário:</b> Exibe informações e preferências do usuário, permitindo personalização.</li>
<li><b>Catálogo de Filmes:</b> Oferece uma lista de filmes organizados por categorias, gênero e popularidade.</li>
<li><b>Stream e Interação:</b> Usuários podem assistir a filmes, curtir, compartilhar e enviar mensagens.</li>
<li><b>Processamento de Vídeo:</b> Converte e otimiza vídeos para diferentes resoluções e formatos compatíveis.</li>
</ul>

<h2>📐 Design do Sistema</h2>
<h3>Arquitetura</h3>
<p>O projeto segue uma arquitetura backend distribuída com foco em modularidade, alta disponibilidade e eficiência de cache e armazenamento. Abaixo está um diagrama de sistema atualizado com o balanceamento de carga entre dois servidores após o Nginx:</p>

```
                                 ┌──────────────┐
                                 │    Client    │
                                 └──────┬───────┘
                                        │
                               ┌────────▼────────┐
                               │   Load Balancer │
                               │     (Nginx)     │
                               └────────┬────────┘
                                        │
                     ┌──────────────────┴───────────────────┐
                     │                                      │
              ┌──────▼───────┐                     ┌────────▼─────────┐
              │   Server 1   │                     │    Server 2      │
              │    Backend   │                     │     Backend      │
              │  (Node.js)   │                     │    (Node.js)     │
              └──────┬───────┘                     └───────┬──────────┘
                     │                                      │
        ┌────────────┼────────────┐              ┌─────────▼──────────┐
        │            │            │              │                    │
┌───────▼──────┐ ┌───▼───────┐ ┌──▼─────────┐ ┌──▼────────────┐
│  Auth Service│ │ Movie      │ │ User       │ │ Video Processing │
│   (JWT/OAuth)│ │ Service    │ │ Service    │ │ Service (S3)      │
│              │ │ (Catálogo) │ │ (Perfil)   │ │                   │
└──────────────┘ └────────────┘ └────────────┘ └────────────────────┘
               │                │             │
               │                │             │
          ┌────▼─────┐   ┌─────▼─────┐   ┌───▼─────┐
          │   Cache  │   │ Database   │   │  Storage│
          │  (Redis) │   │  (MongoDB) │   │   (S3)  │
          └──────────┘   └────────────┘   └─────────┘

```

<ul>
<li><b>Load Balancer (Nginx):</b> Gerencia o tráfego entre o cliente e os servidores backend, distribuindo a carga de forma uniforme entre os dois servidores para garantir alta disponibilidade.</li>
<li><b>Servidor 1 e Servidor 2:</b> Ambos executam o backend Node.js e são balanceados pelo Nginx. Cada servidor contém os mesmos serviços de autenticação, catálogo de filmes e gerenciamento de perfis, garantindo redundância.</li>
<li><b>Authentication Service:</b> Garante a segurança e autenticação de usuários através de JWT e OAuth.</li>
<li><b>Movie Service:</b> Manipula operações de filmes, incluindo listagem e detalhes.</li>
<li><b>User Service:</b> Controla o perfil dos usuários e preferências.</li>
<li><b>Redis Cache:</b> Utilizado para cachear dados de alta frequência de acesso, como sessões de usuário e dados de filmes populares, para otimizar a resposta.</li>
<li><b>Video Processing Service:</b> Converte e otimiza vídeos para diferentes resoluções e formatos, armazenando-os no Amazon S3 para rápida recuperação e exibição.</li>
<li><b>Bucket S3:</b> Armazena os arquivos de vídeo e mídia, oferecendo escalabilidade e alta disponibilidade.</li>
</ul>

<h2>📂 Estrutura do Projeto</h2>

```
stream-app/
├── nginx
├── docker-compose.yml
├── backend/
│   ├── src/
│   │   ├── http/
│   │   ├── errors/
│   │   ├── env/
│   │   ├── lib/
│   │   ├── repositories/
│   │   ├── use-cases/
│   │   ├── app.ts
│   │   └── server.ts
│   ├── prisma
│   ├── .env
│   ├── .env.development.local
│   ├── .env.production.local
│   └── swagger-docs.json
└── README.md
```

<h2>✅ Tarefas Pendentes</h2>

| Status | Tarefa                                     |
|--------|--------------------------------------------|
| ✔️     | Configurar o projeto para encontrar erros  |
| ✔️     | Configurar o ambiente de testes            |
| ✔️     | Adicionar o banco de dados                 |
| 🔲     | Adicionar dashboard administrativo         |
| ✔️     | Criar a rota de registro                   |
| 🔲     | Criar a rota de autenticação + Bearer Auth |
| 🔲     | Criar a rota de obter o perfil + middleware de validação |

<h2>⚙️ Tecnologias Utilizadas</h2>
<ul>
    <li><b>Backend:</b> Node.js, Express, MongoDB</li>
    <li><b>Cache:</b> Redis para cacheamento de sessões e dados de filmes</li>
    <li><b>Armazenamento e Processamento de Mídia:</b> AWS S3 e processamento de vídeos</li>
    <li><b>Autenticação:</b> JWT (JSON Web Token) e OAuth</li>
    <li><b>Balanceamento de Carga:</b> Nginx com balanceamento entre dois servidores para alta disponibilidade</li>
</ul>
