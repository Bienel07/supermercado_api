import db from '../db.js';

// POST /pedido
export const criarPedido = (req, res) => {
  const { cliente_id, itens, entrega } = req.body;

  const pedidoQuery = `
    INSERT INTO pedido (cliente_id, status, total)
    VALUES (?, 'Pendente', 0)
  `;

  db.query(pedidoQuery, [cliente_id], (err, result) => {
    if (err) return res.status(500).json(err);

    const pedidoId = result.insertId;
    let total = 0;

    const promises = itens.map(item => {
      return new Promise((resolve, reject) => {
        const { produto_id, quantidade, preco } = item;

        total += quantidade * preco;

        const query = `
          INSERT INTO item_pedido (pedido_id, produto_id, quantidade, preco_unitario)
          VALUES (?, ?, ?, ?)
        `;

        db.query(query, [pedidoId, produto_id, quantidade, preco], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    });

    Promise.all(promises)
      .then(() => {
        db.query(
          `UPDATE pedido SET total = ? WHERE id = ?`,
          [total, pedidoId]
        );

        if (entrega) {
          db.query(
            `INSERT INTO entrega (pedido_id, endereco, valor_frete)
             VALUES (?, ?, ?)`,
            [pedidoId, entrega.endereco, entrega.valor_frete]
          );
        }

        res.json({ mensagem: 'Pedido criado!', pedidoId });
      })
      .catch(err => res.status(500).json(err));
  });
};

// GET /pedido
export const listarPedidos = (req, res) => {
  const query = `
    SELECT p.*, c.nome AS cliente
    FROM pedido p
    JOIN cliente c ON p.cliente_id = c.id
  `;

  db.query(query, (err, pedidos) => {
    if (err) return res.status(500).json(err);
    res.json(pedidos);
  });
};

// GET /pedido/:id (detalhado)
export const obterPedido = (req, res) => {
  const { id } = req.params;

  const query = `
    SELECT 
      p.id, p.status, p.total,
      c.nome AS cliente,
      pr.nome AS produto,
      ip.quantidade,
      ip.preco_unitario
    FROM pedido p
    JOIN cliente c ON p.cliente_id = c.id
    JOIN item_pedido ip ON p.id = ip.pedido_id
    JOIN produto pr ON ip.produto_id = pr.id
    WHERE p.id = ?
  `;

  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// PUT /pedido/:id/status
export const atualizarStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.query(
    'UPDATE pedido SET status = ? WHERE id = ?',
    [status, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ mensagem: 'Status atualizado!' });
    }
  );
};