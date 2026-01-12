# Challenger2

## Descrição

Projeto onde a aplicação integra o endereço do técnico com dados do ViaCEP e gerencia chamadas de serviço em um banco de dados MongoDB.
</br>
Projeto tambem tras o tecnico que tem mais chamados de clientes atendidos.
</br>
Os endpoints de assinatura e tecnico vieram do projeto [challenge-apiRest](https://github.com/DouglasVilasBoas/challenge-apiRest/tree/master)
</br>
Existe a parte 1 deste desafio. [challenge-parte-1](https://github.com/DouglasVilasBoas/challenge-part-1/tree/master)


## Tecnologias

- **Express.js** (^5.2.1): Framework web para Node.js
- **MongoDB** (^7.0.0): Banco de dados NoSQL para armazenamento de dados
- **Axios** (^1.13.2): Cliente HTTP para requisições a APIs externas (ViaCEP)
- **UUID** (^13.0.0): Geração de identificadores únicos
- **dotenv** (^17.2.3): Gerenciamento de variáveis de ambiente
- **http-errors** (^2.0.1): Criação de objetos de erro HTTP padronizados

## Estrutura do Projeto

```
├── config/                          # Configurações da aplicação
│   └── index.js
├── database/                        # Conexão com MongoDB
│   └── index.js
├── repository/                      # Camada de acesso a dados (Repository Pattern)
│   ├── factory.js                  # Factory para criar repositórios
│   └── index.js
├── service/                         # Lógica de negócio
│   ├── technicalService.js         # Serviço de técnicos
│   └── viacep.js                   # Integração com API ViaCEP
├── src/
│   ├── adapter/                     # Adaptadores e transformações
│   │   ├── deleteAddressTechnical.js
│   │   ├── technicalMostCall.js
│   │   ├── technicalWithCep.js
│   │   └── updateAddressTechnical.js
│   └── controller/                  # Controladores de rotas
│       ├── deleteAddressTechnical.js
│       ├── technicalMostCall.js
│       ├── technicalWithCep.js
│       └── updateAddressTechnical.js
├── index.js                         # Arquivo principal da aplicação
├── route.js                         # Definição de rotas
└── package.json                     # Dependências do projeto
```

## API Endpoints

### POST `/technical/registered/cep`
Registra um técnico com seu endereço através do CEP.

**Body:**
```json
{
  "idTechnical": "string",
  "cep": "string",
  "numberHouse": "number",
  "complement": "string (opcional)"
}
```

**Respostas:**
- Status 201: Técnico e endereço registrados com sucesso
- Status 400: Dados inválidos ou incompletos
- Status 409: Técnico já possui endereço registrado

### POST `/technical/update/address`
Atualiza o endereço de um técnico já registrado.

**Body:**
```json
{
  "idTechnical": "string",
  "cep": "string",
  "numberHouse": "number",
  "complement": "string"
}
```

**Respostas:**
- Status 200: Endereço atualizado com sucesso
- Status 400: Dados inválidos
- Status 404: Técnico não encontrado

### DELETE `/technical/delete/address`
Remove o endereço de um técnico.

**Body:**
```json
{
  "id": "string"
}
```

**Respostas:**
- Status 200: Endereço deletado com sucesso
- Status 404: Endereço não encontrado

### GET `/technical/most-call`
Retorna o técnico com o maior número de chamados de serviço.

**Respostas:**
- Status 200: Técnico com mais chamados retornado com sucesso
- Status 404: Nenhum técnico encontrado

## Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd challenger2
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente criando um arquivo `.env` na raiz do projeto

## Uso

Para iniciar o servidor em modo de desenvolvimento com auto-reload:

```bash
npm start
```

O servidor executará na porta configurada nas variáveis de ambiente (padrão: 3000).

## Configuração

### Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017
MONGO_DB=technical_database
MONGO_COLLECTION_SERVICE_CALL=service_calls
MONGO_COLLECTION_TECHNICAL_ADDRESS=technical_addresses
TECHNICAL_SERVICE=http://localhost:5000/api/technical/
VIACEP_SERVICE=https://viacep.com.br
```

**Descrição das variáveis:**

- `PORT`: Porta em que o servidor será executado (padrão: 3000)
- `MONGO_URI`: URI de conexão com o MongoDB (ex: `mongodb://localhost:27017` ou `mongodb+srv://usuario:senha@cluster.mongodb.net`)
- `MONGO_DB`: Nome do banco de dados MongoDB
- `MONGO_COLLECTION_SERVICE_CALL`: Nome da coleção para armazenar chamadas de serviço
- `MONGO_COLLECTION_TECHNICAL_ADDRESS`: Nome da coleção para armazenar endereços dos técnicos
- `TECHNICAL_SERVICE`: URL base da API de técnicos
- `VIACEP_SERVICE`: URL base da API ViaCEP para consulta de CEPs (https://viacep.com.br)

### Integração com ViaCEP

A aplicação utiliza a API ViaCEP para buscar informações de endereço baseado no CEP. Quando um técnico é registrado com um CEP, a aplicação:

1. Consulta a API ViaCEP com o CEP fornecido
2. Obtém as informações completas do endereço (rua, bairro, cidade, estado)
3. Armazena no banco de dados com os dados adicionais do técnico (número, complemento)

O serviço ViaCEP é implementado em `service/viacep.js` e é chamado pelo adapter `src/adapter/technicalWithCep.js`. 
</br></br>
O projeto segue uma arquitetura em camadas e padrões de design:

- **Controller**: Recebe requisições HTTP e orquestra as operações
- **Adapter**: Adapta e transforma os dados entre camadas
- **Service**: Contém a lógica de negócio (integração com APIs externas)
- **Repository**: Camada de acesso aos dados com padrão Factory
- **Config**: Gerenciamento centralizado de configurações e variáveis de ambiente
- **Database**: Conexão e inicialização com MongoDB

## Desenvolvido

Projeto desenvolvido como desafio técnico para estudos de integração de APIs, padrões arquiteturais e gerenciamento de dados.

## Licença

ISC
