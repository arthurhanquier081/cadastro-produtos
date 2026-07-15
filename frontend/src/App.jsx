import React, { useState, useEffect } from 'react';
import ProductForm from './components/products/ProductForm';
import ProductList from './components/products/ProductList';

// Aponta para a porta 8181 onde seu servidor e PostgreSQL estão rodando
const API_URL = 'http://localhost:8181/api/produtos';

export default function App() {
    const [produtos, setProdutos] = useState([]);
    const [carregando, setCarregando] = useState(true);

    // 1. Busca os dados em tempo real direto do banco PostgreSQL
    const buscarProdutos = async () => {
        try {
            const resposta = await fetch(API_URL);
            if (!resposta.ok) throw new Error('Erro ao buscar produtos');
            const dados = await resposta.json();
            
            setProdutos(dados); // Atualiza a tela com os dados do banco
        } catch (erro) {
            console.error('Erro na requisição GET:', erro);
            alert('Erro: Verifique se o servidor backend e o Docker estão rodando!');
        } finally {
            setCarregando(false);
        }
    };

    // Executa a busca assim que abre a página
    useEffect(() => {
        buscarProdutos();
    }, []);

    // 2. Envia os dados para o banco e sincroniza a tela em tempo real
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
                const erroBanco = await resposta.json();
                throw new Error(erroBanco.erro || 'Erro ao salvar produto no banco');
            }

            // O SEGREDO DO TEMPO REAL:
            // Assim que o POST faz sucesso, buscamos a lista atualizada do banco!
            await buscarProdutos();
            
        } catch (erro) {
            console.error('Erro na requisição POST:', erro);
            alert(`Não foi possível salvar: ${erro.message}`);
        }
    };

    return (
        <div style={{ maxWidth: '800px', margin: '40px auto', padding: '0 20px', fontFamily: 'Arial, sans-serif' }}>
            <header style={{ borderBottom: '2px solid #4CAF50', marginBottom: '25px', paddingBottom: '15px', textAlign: 'center' }}>
                <h1 style={{ color: '#333', margin: 0 }}>Sistema de Cadastro — Prática 6</h1>
                <p style={{ color: '#666', margin: '5px 0 0 0', fontWeight: 'bold' }}>
                    🟢 Conectado em Tempo Real com PostgreSQL via Docker
                </p>
            </header>

            <main>
                <ProductForm onAddProduct={handleAddProduct} />
                
                {carregando ? (
                    <p style={{ textAlign: 'center', color: '#666' }}>Carregando dados do banco PostgreSQL...</p>
                ) : (
                    <ProductList produtos={produtos} />
                )}
            </main>
        </div>
    );
}