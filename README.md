# Arctus - Sistema de Pedidos de Remédios

Projeto: braço robótico Arctus que retira remédios de uma caixa e os coloca em outra, de acordo com os pedidos feitos em um site.

Esta etapa contém:
- **Página inicial** (`index.html`): apresentação genérica da empresa, com um botão "Cadastrar novo pedido".
- **Página de pedido** (`cadastro.html`): login do auditor, formulário com busca de remédios e botões **+ / −** de quantidade, e a lista de pedidos enviados — cada um com um botão de ação (**Projeto finalizado** → **Gerar relatório**).
- **Página de criação de conta** (`registro.html`): cadastro de novos usuários/auditores, incluindo a especialidade.
- **Backend** (Node.js + Express): login, catálogo de remédios, pedidos e finalização.
- **Banco de dados: arquivo JSON local** (`arctus.json`).
- **Catálogo real de 96 remédios** e **28 auditores**, importados da planilha enviada.
- **Relatório em PDF**, gerado no navegador, seguindo o modelo que você mandou.

## ⚠️ Aviso sobre o login

O login é **só para prototipagem**: senha em texto puro, sessão guardada no navegador (`sessionStorage`). Não usar assim em produção — ver sugestões no final deste arquivo.

## Como funciona o "Projeto finalizado" / "Gerar relatório"

Isso simula o momento em que o braço robótico termina de separar um pedido:

1. Na tabela de "Pedidos enviados", cada pedido tem um botão **"Projeto finalizado"**.
2. Ao clicar, o site chama `PATCH /api/pedidos/:id/finalizar`, que:
   - grava o horário exato em que foi finalizado (`finalizado_em`);
   - marca todos os remédios daquele pedido como `concluido`.
3. A tabela é atualizada e o botão daquele pedido vira **"Gerar relatório"**.
4. Ao clicar em "Gerar relatório", o navegador monta um **PDF** e baixa automaticamente, com:
   - Número do pedido (`Relatório de processo nº 000000001`)
   - Solicitante (nome do auditor)
   - Data da solicitação
   - Tempo de execução (calculado entre `criado_em` e `finalizado_em`, no formato `HH:MM:SS`)
   - Tabela com cada remédio do pedido e a quantidade
   - Um robozinho decorativo no canto inferior direito (desenhado com formas geométricas simples, sem precisar de nenhuma imagem)

O visual segue o modelo que você enviou: faixa roxa no topo com o título, campos em laranja com o valor ao lado, tabela com cabeçalho roxo, e o robozinho no rodapé.

> Nesta versão, "Projeto finalizado" é um botão manual — é você simulando o robô ter terminado. Quando o braço robótico real estiver integrado, ele pode chamar essa mesma rota (`PATCH /api/pedidos/:id/finalizar`) assim que terminar de fato a separação.

## Geração do PDF funciona 100% offline

A geração do relatório usa a biblioteca **jsPDF** (para montar o PDF) e o plugin **jspdf-autotable** (para desenhar a tabela). Esses dois arquivos já vêm **incluídos dentro do projeto**, na pasta `frontend/vendor/`:

```
frontend/vendor/
├── jspdf.umd.min.js
└── jspdf.plugin.autotable.min.js
```

O `cadastro.html` carrega esses arquivos locais (`<script src="vendor/jspdf.umd.min.js">`), então **não precisa de internet** para gerar o relatório — só para abrir a página pela primeira vez (baixar os arquivos do computador não conta como "internet", é tudo local).

### Como isso foi feito (caso queira atualizar a versão da biblioteca no futuro)

Se um dia você quiser trocar de versão ou baixar de novo, o processo é:

1. Em qualquer computador com Node.js, crie uma pasta separada (não precisa ser dentro do projeto) e rode:
   ```bash
   npm init -y
   npm install jspdf@2.5.1 jspdf-autotable@3.8.2
   ```
2. Isso baixa os pacotes para dentro de `node_modules`. Os arquivos prontos para o navegador (já "compilados", sem precisar de import/build) ficam em:
   ```
   node_modules/jspdf/dist/jspdf.umd.min.js
   node_modules/jspdf-autotable/dist/jspdf.plugin.autotable.min.js
   ```
3. Copie esses dois arquivos para dentro de `arctus/frontend/vendor/`, substituindo os que já estão lá.
4. Não precisa mexer em mais nada — o `cadastro.html` já aponta pra esses arquivos locais.

## Auditores já cadastrados (vindos da planilha)

Todos os 28 auditores já vêm cadastrados, com **senha padrão `1234`**. O usuário foi gerado a partir do nome — por exemplo:

| Nome completo         | Usuário         | Especialidade |
|------------------------|-----------------|----------------|
| Ana Beatriz Carvalho    | `ana.beatriz`   | Neurologia     |
| André Luiz Pacheco      | `andre.luiz`    | Cardiologia    |
| Vanessa Melo Guimarães  | `vanessa.melo`  | Angiologia     |
| ... (28 no total)       |                 |                |

A lista completa está em `backend/database.js`, na constante `USUARIOS_INICIAIS`.

## Catálogo de remédios

Os 96 remédios da planilha, com nome, dimensões e peso (kg), estão na constante `REMEDIOS_INICIAIS` em `backend/database.js`. Para adicionar mais, é só incluir novos objetos nesse mesmo formato:
```json
{ "id": 10096, "nome": "NOME DO REMÉDIO", "dimensoes": "50x20x100mm", "peso_kg": 0.015 }
```

## Estrutura de pastas

```
arctus/
├── frontend/
│   ├── index.html      (página inicial / sobre a empresa)
│   ├── cadastro.html   (login + formulário de pedido + relatório)
│   ├── cadastro.js     (login, remédios, pedido, finalizar e gerar PDF)
│   ├── registro.html   (criação de novo usuário/auditor)
│   ├── registro.js
│   ├── style.css
│   └── vendor/
│       ├── jspdf.umd.min.js              (biblioteca local, funciona offline)
│       └── jspdf.plugin.autotable.min.js (plugin de tabela, local)
└── backend/
    ├── server.js
    ├── database.js       (catálogo de remédios, auditores e lógica do banco)
    ├── package.json
    └── arctus.json       (criado automaticamente na primeira execução)
```

## Como rodar

Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

### 1. Backend

```bash
cd arctus/backend
npm install
npm start
```

O servidor roda em `http://localhost:3000`. O `arctus.json` é criado automaticamente na primeira execução, já com os 96 remédios e os 28 auditores.

> Se você já tinha um `arctus.json` de uma versão anterior, apague-o antes de rodar `npm start`, para recriar com os dados atualizados.

### 2. Frontend

Abra `arctus/frontend/index.html` no navegador. Tudo funciona offline, inclusive a geração do relatório em PDF.

> Importante: o backend precisa estar rodando para login, envio de pedidos e finalização funcionarem.

## Fluxo de navegação

1. **`index.html`** → botão "Cadastrar novo pedido" leva a `cadastro.html`.
2. **`cadastro.html` (login)** → login com usuário/senha (ex: `ana.beatriz` / `1234`), ou "Cadastre-se aqui" para criar conta em `registro.html`.
3. **`cadastro.html` (pedido)** → busca de remédios, botões **+ / −** de quantidade, envio do pedido.
4. **Tabela de pedidos** → botão **"Projeto finalizado"** em cada pedido; depois de clicado, vira **"Gerar relatório"**, que baixa o PDF.

## Estrutura de um pedido

```json
{
  "id": 1,
  "auditor": "Ana Beatriz Carvalho",
  "criado_em": "2026-09-24T20:16:47.285Z",
  "finalizado_em": "2026-09-24T20:16:47.295Z",
  "itens": [
    {
      "id": 1,
      "remedio_id": 10008,
      "remedio": "DONAREN RETARD 150MG CX C/5",
      "dimensoes": "46x21x97mm",
      "peso_kg": 0.015,
      "quantidade": 9,
      "status": "concluido"
    }
  ]
}
```

## Rotas da API

| Método | Rota                                        | Descrição                                                              |
|--------|----------------------------------------------|----------------------------------------------------------------------------|
| POST   | `/api/login`                                 | Confere usuário/senha e retorna nome, especialidade e matrícula            |
| POST   | `/api/usuarios`                              | Cria um novo usuário (nome, usuário, senha, especialidade)                 |
| GET    | `/api/remedios`                              | Lista o catálogo de remédios (id, nome, dimensões, peso)                   |
| POST   | `/api/pedidos`                               | Cria um novo pedido (auditor + lista de `{ remedio_id, quantidade }`)      |
| GET    | `/api/pedidos`                               | Lista todos os pedidos, com seus itens                                     |
| GET    | `/api/pedidos/:id`                           | Busca um pedido específico                                                 |
| PATCH  | `/api/pedidos/:id/finalizar`                 | Marca o pedido inteiro como finalizado (simula o robô terminando)          |
| GET    | `/api/itens/pendentes`                       | Lista achatada dos remédios ainda não processados                          |
| PATCH  | `/api/pedidos/:pedidoId/itens/:itemId`       | Atualiza o status de UM remédio específico                                 |

## Próximos passos sugeridos

- Trocar o login de prototipagem por autenticação real (hash de senha + token de sessão).
- Integrar o braço robótico de verdade com `PATCH /api/pedidos/:id/finalizar`, no lugar do clique manual.
- Adicionar tela de administração para cadastrar novos remédios pela interface.
- Guardar os PDFs gerados também no servidor (hoje eles só são baixados no navegador de quem clicou).
