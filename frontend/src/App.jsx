import React, { useState, useEffect } from 'react';
import ProductForm from './components/products/ProductForm';
import ProductList from './components/products/ProductList';

// Aponta exatamente para o seu backend rodando na porta 8181
const API_URL = 'http://localhost:8181/api/produtos';

export default function App() {
    const [produtos, setProdutos] = useState([]);

    // Função para buscar produtos no backend (GET)
    const buscarProdutos = async () => {
        try {
            const resposta = await fetch(API_URL);
            if (!resposta.ok) {
                throw new Error('Erro ao buscar produtos');
            }
            const dados = await resposta.json();
            setProdutos(dados); // Salva no estado do React
        } catch (erro) {
            console.error('Erro na requisição GET:', erro);
            alert('Não foi possível carregar os produtos do servidor backend.');
        }
    };

    // Executado uma única vez ao renderizar a tela
    useEffect(() => {
        buscarProdutos();
    }, []);

    // Função para cadastrar produto no backend (POST)
    const handleAddProduct = async (novoProduto) => {
        try {
            const resposta = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(novoProduto),
            });

            if (!resposta.ok) {
                throw new Error('Erro ao salvar produto');
            }

            const produtoSalvo = await resposta.json();

            // Sincroniza a lista local no estado do React sem precisar atualizar a página inteira
            setProdutos((produtosAtuais) => [...produtosAtuais, produtoSalvo]);
        } catch (erro) {
            console.error('Erro na requisição POST:', erro);
            alert('Erro ao tentar cadastrar o produto no backend.');
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' }}>
            <header style={{ borderBottom: '2px solid #eee', marginBottom: '20px', paddingBottom: '10px' }}>
                <h1 style={{ color: '#333', margin: 0 }}>Cadastro de Produtos — Prática 5</h1>
                <p style={{ color: '#666', margin: '5px 0 0 0' }}>Integração Frontend React & Backend Node na Porta 8181</p>
            </header>

            <main>
                {/* Renderiza o formulário e envia a função de cadastro */}
                <ProductForm onAddProduct={handleAddProduct} />
                
                {/* Renderiza a tabela passando o array de produtos atualizado */}
                <ProductList produtos={produtos} />
            </main>
        </div>
    );
}