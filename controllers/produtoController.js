import db from '../db.js';

// GET /produtos
export const listarProdutos = (req, res) => {
  db.query('SELECT * FROM produto', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// POST /produtos
export const criarProduto = (req, res) => {
  const { nome, preco, estoque } = req.body;

  const query = `
    INSERT INTO produto (nome, preco, estoque)
    VALUES (?, ?, ?)
  `;

  db.query(query, [nome, preco, estoque], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Produto criado!', id: result.insertId });
  });
};

// PUT /produtos/:id
export const atualizarProduto = (req, res) => {
  const { id } = req.params;
  const { nome, preco, estoque } = req.body;

  const query = `
    UPDATE produto
    SET nome = ?, preco = ?, estoque = ?
    WHERE id = ?
  `;

  db.query(query, [nome, preco, estoque, id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Produto atualizado!' });
  });
};

// DELETE /produtos/:id
export const deletarProduto = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM produto WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Produto removido!' });
  });
};

// GET /produtos/busca?nome=...
export const buscarProduto = (req, res) => {
  const { nome } = req.query;

  if (!nome) {
    return res.status(400).json({ erro: 'Informe o nome do produto' });
  }

  const query = `
    SELECT * FROM produto
    WHERE nome LIKE ?
  `;

  db.query(query, [`%${nome}%`], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};