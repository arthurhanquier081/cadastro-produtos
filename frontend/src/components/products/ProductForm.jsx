import React, { useState } from 'react';

export default function ProductForm({ onAddProduct }) {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [categoria, setCategoria] = useState('');
    
    // Estado para controlar mensagens de erro visuais na tela
    const [erro, setErro] = useState('');
    const [campoComErro, setCampoComErro] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErro(''); // Limpa erros anteriores
        setCampoComErro('');

        // Validação 1: Campos vazios
        if (!nome.trim() || !preco || !categoria.trim()) {
            setErro('⚠️ Por favor, preencha todos os campos do formulário.');
            return;
        }

        // Validação 2: Preço inválido
        if (Number(preco) <= 0) {
            setErro('⚠️ O preço do produto precisa ser maior que zero!');
            setCampoComErro('preco');
            return;
        }

        // Tenta cadastrar chamando a função do pai
        await onAddProduct({
            nome,
            preco: Number(preco),
            categoria
        });

        // Se deu tudo certo, limpa os campos do formulário
        setNome('');
        setPreco('');
        setCategoria('');
    };

    // Estilo padrão e estilo com erro para os inputs
    const getInputStyle = (nomeCampo) => ({
        width: '100%',
        padding: '10px',
        borderRadius: '4px',
        border: campoComErro === nomeCampo ? '2px solid #dc3545' : '1px solid #ccc',
        backgroundColor: campoComErro === nomeCampo ? '#fff8f8' : '#fff',
        boxSizing: 'border-box',
        outline: 'none'
    });

    return (
        <div style={{ marginBottom: '30px', padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#f9f9f9', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
            <h3 style={{ marginTop: 0, color: '#333' }}>Cadastrar Novo Produto</h3>
            
            {/* Caixa de Alerta Visual de Erro */}
            {erro && (
                <div style={{ padding: '10px 15px', marginBottom: '15px', backgroundColor: '#f8d7da', color: '#721c24', borderLeft: '4px solid #dc3545', borderRadius: '4px', fontWeight: '500' }}>
                    {erro}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Nome do Produto:</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => { setNome(e.target.value); setErro(''); setCampoComErro(''); }}
                        placeholder="Ex: Teclado Mecânico RGB"
                        style={getInputStyle('nome')}
                    />
                </div>

                <div style={{ marginBottom: '12px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Preço (R$):</label>
                    <input
                        type="number"
                        step="0.01"
                        value={preco}
                        onChange={(e) => { setPreco(e.target.value); setErro(''); setCampoComErro(''); }}
                        placeholder="Ex: 250.00"
                        style={getInputStyle('preco')}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold', color: '#555' }}>Categoria:</label>
                    <input
                        type="text"
                        value={categoria}
                        onChange={(e) => { setCategoria(e.target.value); setErro(''); setCampoComErro(''); }}
                        placeholder="Ex: Periféricos"
                        style={getInputStyle('categoria')}
                    />
                </div>

                <button
                    type="submit"
                    style={{ padding: '12px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold', width: '100%', fontSize: '16px' }}
                >
                    + Cadastrar no Banco de Dados
                </button>
            </form>
        </div>
    );
}