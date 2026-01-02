import { Router } from 'express'
import { prisma } from '../lib/prisma'
import { z } from 'zod'

const router = Router()

const createAlimentoSchema = z.object({
  nome: z.string().min(1).max(100),
  quantidade: z.string().max(50).optional(),
  calorias: z.number().int().min(0).max(5000).default(0),
  proteinas: z.number().min(0).max(500).default(0),
  refeicaoId: z.string().min(1)
})

const updateAlimentoSchema = z.object({
  nome: z.string().min(1).max(100).optional(),
  quantidade: z.string().max(50).optional().nullable(),
  calorias: z.number().int().min(0).max(5000).optional(),
  proteinas: z.number().min(0).max(500).optional()
})

// Função auxiliar para atualizar totais da refeição
async function updateRefeicaoTotais(refeicaoId: string) {
  const alimentos = await prisma.alimento.findMany({
    where: { refeicaoId }
  })

  const totalCalorias = alimentos.reduce((acc, a) => acc + a.calorias, 0)
  const totalProteinas = alimentos.reduce((acc, a) => acc + a.proteinas, 0)

  await prisma.refeicao.update({
    where: { id: refeicaoId },
    data: {
      calorias: totalCalorias,
      proteinas: totalProteinas
    }
  })
}

// POST /api/alimentos - Criar alimento
router.post('/', async (req, res) => {
  try {
    const data = createAlimentoSchema.parse(req.body)
    
    const alimento = await prisma.alimento.create({
      data
    })
    
    await updateRefeicaoTotais(data.refeicaoId)
    
    res.status(201).json(alimento)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to create alimento' })
  }
})

// PUT /api/alimentos/:id - Atualizar alimento
router.put('/:id', async (req, res) => {
  try {
    const data = updateAlimentoSchema.parse(req.body)
    
    const alimento = await prisma.alimento.update({
      where: { id: req.params.id },
      data
    })
    
    await updateRefeicaoTotais(alimento.refeicaoId)
    
    res.json(alimento)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors })
    }
    console.error(error)
    res.status(500).json({ error: 'Failed to update alimento' })
  }
})

// DELETE /api/alimentos/:id - Deletar alimento
router.delete('/:id', async (req, res) => {
  try {
    const alimento = await prisma.alimento.findUnique({
      where: { id: req.params.id }
    })
    
    if (!alimento) {
      return res.status(404).json({ error: 'Alimento not found' })
    }
    
    await prisma.alimento.delete({
      where: { id: req.params.id }
    })
    
    await updateRefeicaoTotais(alimento.refeicaoId)
    
    res.status(204).send()
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to delete alimento' })
  }
})

export { router as alimentosRoutes }

