import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

const router = Router()

const createExercicioSchema = z.object({
  nome: z.string().min(1).max(100),
  series: z.number().int().min(1).max(20).default(3),
  repeticoes: z.number().int().min(1).max(100).default(10),
  carga: z.number().min(0).max(1000).default(0),
  treinoId: z.string().min(1)
})

const updateExercicioSchema = z.object({
  nome: z.string().min(1).max(100).optional(),
  series: z.number().int().min(1).max(20).optional(),
  repeticoes: z.number().int().min(1).max(100).optional(),
  carga: z.number().min(0).max(1000).optional(),
  concluido: z.boolean().optional()
})

// POST /api/exercicios - Criar exercício
router.post('/', async (req, res) => {
  try {
    const data = createExercicioSchema.parse(req.body)
    
    const exercicio = await prisma.exercicio.create({
      data
    })
    
    res.status(201).json(exercicio)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to create exercicio' })
  }
})

// PUT /api/exercicios/:id - Atualizar exercício
router.put('/:id', async (req, res) => {
  try {
    const data = updateExercicioSchema.parse(req.body)
    
    const exercicio = await prisma.exercicio.update({
      where: { id: req.params.id },
      data
    })
    
    res.json(exercicio)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to update exercicio' })
  }
})

// PATCH /api/exercicios/:id/toggle - Toggle concluído
router.patch('/:id/toggle', async (req, res) => {
  try {
    const exercicio = await prisma.exercicio.findUnique({
      where: { id: req.params.id }
    })
    
    if (!exercicio) {
      return res.status(404).json({ error: 'Exercicio not found' })
    }
    
    const updated = await prisma.exercicio.update({
      where: { id: req.params.id },
      data: { concluido: !exercicio.concluido }
    })
    
    res.json(updated)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to toggle exercicio' })
  }
})

// DELETE /api/exercicios/:id - Deletar exercício
router.delete('/:id', async (req, res) => {
  try {
    await prisma.exercicio.delete({
      where: { id: req.params.id }
    })
    
    res.status(204).send()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to delete exercicio' })
  }
})

export { router as exerciciosRoutes }

