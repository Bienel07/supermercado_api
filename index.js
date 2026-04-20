import express from 'express';
import cors from 'cors';

import produtoRoutes from './routes/produtoRoutes.js';
import pedidoRoutes from './routes/pedidoRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';



const app = express();

app.use(cors());
app.use(express.json());

app.use('/api', produtoRoutes);
app.use('/api', pedidoRoutes);
app.use('/api', clienteRoutes);

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});