# Desafio ITAU - Backend API

## Descrição

Este projeto é uma implementação do desafio técnico para backend do Itaú Unibanco. O objetivo é criar uma API REST que gerencie transações financeiras, valide entradas, armazene dados em memória (sem uso de banco de dados) e forneça estatísticas sobre as transações ocorridas nos últimos 60 segundos.

A API foi desenvolvida utilizando o framework NestJS com TypeScript, proporcionando uma estrutura modular, escalável e eficiente para aplicações server-side em Node.js. Ela atende às restrições técnicas do desafio, incluindo armazenamento em memória, validação de transações e respostas em JSON.

### Funcionalidades Principais
- **Registro de Transações**: Aceita transações com valor e data/hora, validando regras como não permitir valores negativos ou transações no futuro.
- **Limpeza de Dados**: Apaga todas as transações armazenadas.
- **Estatísticas**: Calcula contagem, soma, média, mínimo e máximo das transações nos últimos 60 segundos.

## Tecnologias Utilizadas
- **NestJS**: Framework principal para construção da API.
- **TypeScript**: Linguagem de programação para tipagem estática e melhor manutenção.
- **Node.js**: Runtime para execução do servidor.
- **Jest**: Framework de testes para unitários e e2e.
- **Outras dependências**: Configurações com ESLint, Prettier e TypeScript para qualidade de código.

## Pré-requisitos
- Node.js (versão 16 ou superior)
- npm (gerenciador de pacotes)

## Instalação
1. Clone o repositório:
   ```
   git clone https://github.com/Higino-Neto/Desafio-ITAU.git
   ```
2. Acesse o diretório do projeto:
   ```
   cd Desafio-ITAU
   ```
3. Instale as dependências:
   ```
   npm install
   ```

## Execução
- **Modo Desenvolvimento** (com watch mode):
  ```
  npm run start:dev
  ```
- **Modo Produção**:
  ```
  npm run start:prod
  ```
O servidor será iniciado na porta padrão 3000 (ou configurada via variáveis de ambiente).

## Endpoints da API

### 1. POST /transacao
Registra uma nova transação.

**Corpo da Requisição (JSON):**
```json
{
  "valor": 123.45,
  "dataHora": "2020-08-07T12:34:56.789-03:00"
}
```

**Respostas:**
- 201 Created: Transação registrada com sucesso.
- 422 Unprocessable Entity: Transação inválida (ex: valor negativo, data no futuro).
- 400 Bad Request: Requisição malformada.

### 2. DELETE /transacao
Apaga todas as transações armazenadas.

**Resposta:**
- 200 OK: Dados apagados com sucesso.

### 3. GET /estatistica
Retorna estatísticas das transações nos últimos 60 segundos.

**Resposta (JSON):**
```json
{
  "count": 10,
  "sum": 1234.56,
  "avg": 123.456,
  "min": 12.34,
  "max": 123.56
}
```
- Se não houver transações, todos os valores serão 0.

## Testes
O projeto inclui testes unitários e end-to-end para validar a lógica e os endpoints.

- Executar todos os testes:
  ```
  npm run test
  ```
- Testes e2e:
  ```
  npm run test:e2e
  ```
- Cobertura de testes:
  ```
  npm run test:cov
  ```

## Observações
- Os dados são armazenados em memória, então serão perdidos ao reiniciar o servidor.
- A API segue estritamente os formatos de entrada/saída e nomes de endpoints especificados no desafio.
- Para mais detalhes sobre a implementação, consulte os arquivos em `src/` (módulos, controllers e services).

## Contato
Desenvolvido por Higino Neto. Para dúvidas ou feedback, abra uma issue no repositório.