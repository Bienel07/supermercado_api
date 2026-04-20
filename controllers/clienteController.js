import db from '../db.js';

export const criarCliente = (req, res) => {
  const { nome, telefone, endereco } = req.body;

  const query = `
    INSERT INTO cliente (nome, telefone, endereco)
    VALUES (?, ?, ?)
  `;

  db.query(query, [nome, telefone, endereco], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ mensagem: 'Cliente criado!', id: result.insertId });
  });
};

export const listarClientes = (req, res) => {
  db.query('SELECT * FROM cliente', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};