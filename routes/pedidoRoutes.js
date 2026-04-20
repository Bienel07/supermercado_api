import express from 'express';
import {
  criarPedido,
  listarPedidos,
  obterPedido,
  atualizarStatus
} from '../controllers/pedidoController.js';

const router = express.Router();

router.post('/pedido', criarPedido);
router.get('/pedido', listarPedidos);
router.get('/pedido/:id', obterPedido);
router.put('/pedido/:id/status', atualizarStatus);

export default router;