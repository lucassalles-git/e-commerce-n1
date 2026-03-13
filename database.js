//chamando o motor sqlite3
const sqlite3 = require("sqlite3");

//chamando o nosso tradutor sqlite
const { open } = require("sqlite");

//cria a função assíncrona para gerenciar o banco
const criarBanco = async () => {
  //abrimos (ou criamos) o arquivo do Banco de Dados
  const db = await open({
    filename: "./database.db", //nome do arquivo que será criado
    driver: sqlite3.Database, //o motor que vai realizar as operações
  });

  //criar a tabela de produtos
  await db.exec(`
        CREATE TABLE IF NOT EXISTS produtos(
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        categoria TEXT,
        quantidade INTEGER,
        preco REAL
        )
        `);

  //inserindo dados iniciais (O "C" do CRUD) - INSERT
  //insira dentro da tabela produtos especificamente nestas colunas () os valores...
  await db.exec(`
            INSERT INTO produtos(nome, categoria, quantidade, preco) VALUES
            ('Smartphone Samsung G24', 'Eletrônicos', 54, 2500.00),
            ('Notebook Dell Inspiron', 'Informática', 10, 4200.00),
            ('Cadeira Gamer RGB', 'Móveis', 15, 1200.00)
            `);

  //buscar todos os produtos (O 'R' do CRUD) - SELECT
  //busque/selecione tudo da tabela produtos
  const inventario = await db.all(`SELECT * FROM produtos`);

  console.log("INVENTÁRIO COMPLETO:");
  //mostrar no console em formato de tabela
  console.table(inventario);

  //Passo 7: Buscando um produto específico
  const produtoEspecifico = await db.all(`
    SELECT preco FROM produtos WHERE id = 2
    `);

  console.log(produtoEspecifico);

  //atualizar informação (U - Update)

  await db.run(`
    UPDATE produtos  --Atualize a tabela de produtos
    SET preco = 4500.00  --Definindo que o notebook vai ser 4500.00
    WHERE id = 2 -- CUIDADO Sem o WHERE vai atualizar TODOS os preços
    `);

  //Consultando novamente se a alteração aconteceu
  const produtoAtualizado = await db.get(`
      SELECT * FROM produtos WHERE id = 2
      `);

  console.table(produtoAtualizado);

  //Atualizando múltiplos campos
  await db.run(`
        UPDATE produtos 
        SET preco = 5100.23,
        quantidade = 30
        WHERE id = 2
        `);

  //Remover um produto (D - Deletar)

  await db.run(`
          DELETE FROM produtos
          WHERE id = 3
          `);

  await db.exec(`
            INSERT INTO produtos (nome, categoria, quantidade, preco) VALUES
            ('Mouse', 'Informática', 10, 40.00)
            `);
};

//chamando a função
criarBanco();
