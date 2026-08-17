# Arctus - Sistema de Pedidos de Remédios

Projeto: braço robótico Arctus que retira remédios de uma caixa e os coloca em outra, de acordo com os pedidos feitos em um site.

Esta etapa contém:
- **Página inicial** (`index.html`): apresentação genérica da empresa, com um botão "Cadastrar novo pedido".
- **Página de pedido** (`cadastro.html`): primeiro exige login do auditor; depois de logado, mostra a lista de remédios cadastrados (com busca), cada um com botões **+ / −** para escolher a quantidade, e o histórico de pedidos enviados.
- **Página de criação de conta** (`registro.html`): cadastro de novos usuários/auditores, incluindo a **especialidade**.
- **Backend** (Node.js + Express): login, catálogo de remédios e recebimento/salvamento dos pedidos.
- **Banco de dados: arquivo JSON local** (`arctus.json`), gerenciado pelo próprio Node.js (sem depender de módulos nativos, evitando erros de compilação).
- **Catálogo real de 96 remédios** e **28 auditores** já cadastrados, importados da planilha enviada.

## ⚠️ Aviso importante sobre o login

O login atual é **só para prototipagem**: usuário e senha ficam em texto puro no arquivo `arctus.json`, e não existe token de sessão real (a "sessão" é guardada só no navegador, em `sessionStorage`). Isso é suficiente para apresentar o funcionamento do sistema, mas **não deve ser usado assim em produção**. Para evoluir depois:
- Guardar senhas com hash (ex: biblioteca `bcrypt`), nunca em texto puro.
- Usar tokens de sessão (ex: JWT) em vez de apenas guardar o nome no navegador.
- Adicionar HTTPS quando o sistema for usado fora da rede local.

## Auditores já cadastrados (vindos da planilha)

Todos os 28 auditores da planilha foram cadastrados automaticamente na primeira execução, com a **senha padrão `1234`** para todos (troque depois se for usar de verdade). O nome de usuário foi gerado a partir do primeiro e do segundo nome, em minúsculas e sem acento — por exemplo:

| Nome completo         | Usuário         | Especialidade |
|------------------------|-----------------|----------------|
| Ana Beatriz Carvalho    | `ana.beatriz`   | Neurologia     |
| Rafael Oliveira Nunes   | `rafael.oliveira` | Neurologia   |
| André Luiz Pacheco      | `andre.luiz`    | Cardiologia    |
| Vanessa Melo Guimarães  | `vanessa.melo`  | Angiologia     |
| ... (28 no total)       |                 |                |

A lista completa está no arquivo `backend/database.js`, na constante `USUARIOS_INICIAIS`, e também aparece em `backend/arctus.json` depois que o servidor roda pela primeira vez. Cada auditor também guarda a **matrícula** original da planilha (ex: `REP001`), para rastreabilidade.

## Catálogo de remédios

Os 96 remédios da planilha foram cadastrados com **nome, dimensões da caixa e peso (kg)** — esses dados de dimensão/peso ficam guardados também dentro de cada pedido, pensando em quando o braço robótico for programado (ele pode usar isso para calcular espaço/carga). A lista fica na constante `REMEDIOS_INICIAIS` em `backend/database.js`.

Para adicionar mais remédios depois, edite essa constante (ou o arquivo `arctus.json` diretamente) seguindo o mesmo formato:
```json
{ "id": 10096, "nome": "NOME DO REMÉDIO", "dimensoes": "50x20x100mm", "peso_kg": 0.015 }
```

## Estrutura de pastas

```
arctus/
├── frontend/
│   ├── index.html      (página inicial / sobre a empresa)
│   ├── cadastro.html   (login + formulário de novo pedido)
│   ├── cadastro.js     (lógica de login, catálogo de remédios e envio do pedido)
│   ├── registro.html   (criação de novo usuário/auditor, com especialidade)
│   ├── registro.js     (lógica de criação de conta)
│   └── style.css
└── backend/
    ├── server.js
    ├── database.js       (contém o catálogo de remédios e os auditores iniciais)
    ├── package.json
    └── arctus.json       (criado automaticamente na primeira execução)
```

## Como rodar

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

### 1. Backend (API + banco de dados)

```bash
cd arctus/backend
npm install
npm start
```

O servidor vai rodar em `http://localhost:3000`. O arquivo `arctus.json` é criado automaticamente na primeira vez que o servidor é iniciado, já com os 96 remédios e os 28 auditores da planilha.

> Se você já tinha um `arctus.json` de uma versão anterior do projeto, apague-o antes de rodar `npm start`, para que o novo catálogo e os novos auditores sejam criados.

### 2. Frontend (site)

Abra o arquivo `arctus/frontend/index.html` no navegador. A partir dali, clique em "Cadastrar novo pedido" para ir até a tela de login.

> Importante: o backend precisa estar rodando (passo 1) para o login e o envio dos pedidos funcionarem.

## Fluxo de navegação

1. **`index.html`** — página sobre a empresa, com o botão "Cadastrar novo pedido" que leva para `cadastro.html`.
2. **`cadastro.html` (tela de login)** — o auditor digita usuário e senha (ex: `ana.beatriz` / `1234`). Se estiver certo, o nome e a especialidade do auditor ficam guardados no navegador (`sessionStorage`) e a tela muda para o formulário de pedido. Quem ainda não tem conta pode clicar em "Cadastre-se aqui", que leva até `registro.html`.
3. **`registro.html`** — formulário para criar um novo usuário: nome completo, **especialidade** (lista com as 13 especialidades da planilha, ou "Outra" para digitar uma nova), usuário e senha. Envia os dados para `POST /api/usuarios`; se o nome de usuário já existir, o backend recusa e avisa. Depois de criar a conta, a pessoa é redirecionada para `cadastro.html` para fazer login.
4. **`cadastro.html` (tela de pedido)** — mostra o nome e a especialidade do auditor logado, um campo de busca para filtrar entre os 96 remédios, cada um com botões **+ / −** para ajustar a quantidade (começando em 0), e o botão "Sair" para encerrar a sessão.

## Estrutura de um pedido

Cada pedido pertence a **um auditor** e contém **uma lista de remédios** (itens), cada um com quantidade, status e os dados físicos copiados do catálogo (dimensões/peso) no momento do pedido:

```json
{
  "id": 1,
  "auditor": "Ana Beatriz Carvalho",
  "criado_em": "2026-08-17T18:49:31.564Z",
  "itens": [
    {
      "id": 1,
      "remedio_id": 10000,
      "remedio": "ALOIS 10MG CX C/7 CP",
      "dimensoes": "72x25x115mm",
      "peso_kg": 0.016,
      "quantidade": 2,
      "status": "pendente"
    }
  ]
}
```

O site, ao enviar o pedido, manda apenas `remedio_id` e `quantidade` — o backend busca o restante (nome, dimensões, peso) no catálogo, para garantir que os dados batam com o que está cadastrado.

## Rotas da API

| Método | Rota                                        | Descrição                                                              |
|--------|----------------------------------------------|----------------------------------------------------------------------------|
| POST   | `/api/login`                                 | Confere usuário/senha e retorna nome, especialidade e matrícula do auditor |
| POST   | `/api/usuarios`                              | Cria um novo usuário (nome, usuário, senha, especialidade)                 |
| GET    | `/api/remedios`                              | Lista o catálogo de remédios disponíveis (id, nome, dimensões, peso)       |
| POST   | `/api/pedidos`                               | Cria um novo pedido (auditor + lista de `{ remedio_id, quantidade }`)      |
| GET    | `/api/pedidos`                               | Lista todos os pedidos, cada um com sua lista de itens                     |
| GET    | `/api/pedidos/:id`                           | Busca um pedido específico pelo id                                         |
| GET    | `/api/itens/pendentes`                       | Lista achatada (um remédio por linha) dos itens ainda não processados      |
| PATCH  | `/api/pedidos/:pedidoId/itens/:itemId`       | Atualiza o status de UM remédio específico (`pendente`, `em_execucao`, `concluido`) |

O código que vai rodar no braço robótico (Python, por exemplo) pode consultar `GET /api/itens/pendentes` periodicamente para saber quais remédios precisa separar (já com dimensões e peso de cada um), e depois atualizar o status de cada um com `PATCH` conforme for concluindo.

## Próximos passos sugeridos

- Trocar o login de prototipagem por autenticação real (hash de senha + token de sessão).
- Adicionar uma tela de administração para cadastrar novos remédios pela interface (hoje é feito editando o arquivo/código).
- Criar um script em Python para o braço robótico consumir a rota `/api/itens/pendentes`.
- Adicionar campo de "posição na prateleira" para o robô saber onde pegar cada remédio.
