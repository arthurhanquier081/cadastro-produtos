const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 8181;

// Configuração do pool de conexões com o PostgreSQL usando as variáveis do .env
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

app.use(cors());
app.use(express.json());

// Rota raiz apenas para teste
app.get("/", (req, res) => {
    res.send("API de Cadastro de Produtos conectada ao PostgreSQL");
});

// Rota GET: Retorna os produtos salvos diretamente do Banco de Dados
app.get("/api/produtos", async (req, res) => {
    try {
        // Busca todos os produtos ordenados pelo ID
        const resultado = await pool.query("SELECT * FROM produtos ORDER BY id ASC");
        res.json(resultado.rows);
    } catch (erro) {
        console.error("Erro ao buscar produtos no banco:", erro);
        res.status(500).json({ erro: "Erro ao buscar produtos no banco de dados." });
    }
});

// Rota POST: Salva um novo produto no Banco de Dados
app.post("/api/produtos", async (req, res) => {
    const { nome, preco, categoria } = req.body;

    if (!nome || !preco || !categoria) {
        return res.status(400).json({ erro: "Nome, Preço e categoria são obrigatórios" });
    }

    try {
        const queryText = "INSERT INTO produtos (nome, preco, categoria) VALUES ($1, $2, $3) RETURNING *";
        const valores = [nome, Number(preco), categoria];
        
        const resultado = await pool.query(queryText, valores);
        
        // Retorna o produto que acabou de ser inserido no banco (com o ID gerado automaticamente)
        res.status(201).json(resultado.rows[0]);
    } catch (erro) {
        console.error("Erro ao salvar produto no banco:", erro);
        res.status(500).json({ erro: "Erro ao tentar salvar o produto no banco de dados." });
    }
});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor backend integrado rodando em http://localhost:${PORT}`);
});