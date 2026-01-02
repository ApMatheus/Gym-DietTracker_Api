import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

const router = Router()

const createRefeicaoSchema = z.object({
  nome: z.string().min(1).max(100),
  calorias: z.number().int().min(0).max(5000).default(0),
  proteinas: z.number().min(0).max(500).default(0),
  diaDaSemanaId: z.string().min(1)
})

const updateRefeicaoSchema = z.object({
  nome: z.string().min(1).max(100).optional(),
  calorias: z.number().int().min(0).max(5000).optional(),
  proteinas: z.number().min(0).max(500).optional(),
  concluida: z.boolean().optional()
})

// POST /api/refeicoes - Criar refeição
router.post('/', async (req, res) => {
  try {
    const data = createRefeicaoSchema.parse(req.body)
    
    const refeicao = await prisma.refeicao.create({
      data,
      include: { alimentos: true }
    })
    
    res.status(201).json(refeicao)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to create refeicao' })
  }
})

// PUT /api/refeicoes/:id - Atualizar refeição
router.put('/:id', async (req, res) => {
  try {
    const data = updateRefeicaoSchema.parse(req.body)
    
    const refeicao = await prisma.refeicao.update({
      where: { id: req.params.id },
      data
    })
    
    res.json(refeicao)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to update refeicao' })
  }
})

// PATCH /api/refeicoes/:id/toggle - Toggle concluída
router.patch('/:id/toggle', async (req, res) => {
  try {
    const refeicao = await prisma.refeicao.findUnique({
      where: { id: req.params.id }
    })
    
    if (!refeicao) {
      return res.status(404).json({ error: 'Refeicao not found' })
    }
    
    const updated = await prisma.refeicao.update({
      where: { id: req.params.id },
      data: { concluida: !refeicao.concluida }
    })
    
    res.json(updated)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to toggle refeicao' })
  }
})

// DELETE /api/refeicoes/:id - Deletar refeição
router.delete('/:id', async (req, res) => {
  try {
    await prisma.refeicao.delete({
      where: { id: req.params.id }
    })
    
    res.status(204).send()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to delete refeicao' })
  }
})

export { router as refeicoesRoutes }

