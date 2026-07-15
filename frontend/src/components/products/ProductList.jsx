import React from 'react';

export default function ProductList({ produtos }) {
    return (
        <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px', backgroundColor: '#fff' }}>
            <h3 style={{ marginTop: 0, color: '#333' }}>Produtos Cadastrados</h3>
            {produtos.length === 0 ? (
                <p style={{ color: '#666' }}>Nenhum produto cadastrado no momento.</p>
            ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #4CAF50' }}>
                            <th style={{ padding: '10px' }}>ID</th>
                            <th style={{ padding: '10px' }}>Nome</th>
                            <th style={{ padding: '10px' }}>Preço</th>
                            <th style={{ padding: '10px' }}>Categoria</th>
                        </tr>
                    </thead>
                    <tbody>
                        {produtos.map((produto) => (
                            <tr key={produto.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px' }}>{produto.id}</td>
                                <td style={{ padding: '10px', fontWeight: 'bold' }}>{produto.nome}</td>
                                <td style={{ padding: '10px' }}>R$ {Number(produto.preco).toFixed(2)}</td>
                                <td style={{ padding: '10px', color: '#555' }}>{produto.categoria}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}