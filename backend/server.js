const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 8181;

app.use(cors());
app.use(express.json());

// Lista de produtos simulada em memória (Prática 5)
let produtos = [
    {
        id: 1,
        nome: "Gabinete",
        preco: 500,
        categoria: "Eletrônicos"

    },
    {
        id: 2,
        nome: "Monitor",
        preco: 3000,
        categoria: "Eletrônicos" 
    },
    {
        id: 3,
        nome: "Mouse logitech g203",
        preco: 100,
        categoria: "Eletrônicos" 
    }
];

// Rota raiz apenas para testar se a API está online
app.get("/", (req, res) => {
    res.send("API de Cadastro de Produtos");
});

// Rota GET: Retorna todos os produtos do array
app.get("/api/produtos", (req, res) => {
    res.json(produtos);
});

// Rota POST: Recebe um novo produto e adiciona no array
app.post("/api/produtos", (req, res) => {
    const { nome, preco, categoria } = req.body;

    if (!nome || !preco || !categoria) {
        return res.status(400).json(
            { erro: "Nome, Preço e categoria são obrigatórios" }
        );
    }

    // Criar o objeto do produto
    const novoProduto = {
        id: produtos.length + 1,
        nome,
        preco: Number(preco),
        categoria
    };

    // Adiciona o produto no array
    produtos.push(novoProduto);

    res.status(201).json(novoProduto);
});

// Inicia o servidor na porta 8181
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});