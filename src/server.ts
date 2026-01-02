import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { diasRoutes } from './routes/dias'
import { treinosRoutes } from './routes/treinos'
import { exerciciosRoutes } from './routes/exercicios'
import { refeicoesRoutes } from './routes/refeicoes'
import { alimentosRoutes } from './routes/alimentos'
import { resetRoutes } from './routes/reset'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

// Middlewares
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}))
app.use(express.json())

// Health check
app.get('/', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'Gym & Diet API is running!',
    version: '1.0.0'
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'healthy' })
})

// Routes
app.use('/api/dias', diasRoutes)
app.use('/api/treinos', treinosRoutes)
app.use('/api/exercicios', exerciciosRoutes)
app.use('/api/refeicoes', refeicoesRoutes)
app.use('/api/alimentos', alimentosRoutes)
app.use('/api/reset', resetRoutes)

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({ error: 'Something went wrong!' })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
})

