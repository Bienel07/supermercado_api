import express from 'express';
import {
  listarProdutos,
  criarProduto,
  atualizarProduto,
  deletarProduto,
  buscarProduto
} from '../controllers/produtoController.js';

const router = express.Router();

router.get('/produtos', listarProdutos);
router.get('/produtos/busca', buscarProduto);
router.post('/produtos', criarProduto);
router.put('/produtos/:id', atualizarProduto);
router.delete('/produtos/:id', deletarProduto);

export default router;