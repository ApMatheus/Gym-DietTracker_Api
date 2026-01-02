import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

const router = Router()

const createTreinoSchema = z.object({
  nome: z.string().min(1).max(100),
  diaDaSemanaId: z.string().min(1)
})

const updateTreinoSchema = z.object({
  nome: z.string().min(1).max(100)
})

// POST /api/treinos - Criar treino
router.post('/', async (req, res) => {
  try {
    const data = createTreinoSchema.parse(req.body)
    
    const treino = await prisma.treino.create({
      data,
      include: { exercicios: true }
    })
    
    res.status(201).json(treino)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to create treino' })
  }
})

// PUT /api/treinos/:id - Atualizar treino
router.put('/:id', async (req, res) => {
  try {
    const data = updateTreinoSchema.parse(req.body)
    
    const treino = await prisma.treino.update({
      where: { id: req.params.id },
      data
    })
    
    res.json(treino)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to update treino' })
  }
})

// DELETE /api/treinos/:id - Deletar treino
router.delete('/:id', async (req, res) => {
  try {
    await prisma.treino.delete({
      where: { id: req.params.id }
    })
    
    res.status(204).send()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to delete treino' })
  }
})

export { router as treinosRoutes }

