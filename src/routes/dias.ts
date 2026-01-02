import { Router } from 'express'
import { prisma } from '../lib/prisma'

const router = Router()

// GET /api/dias - Listar todos os dias com treinos e refeições
router.get('/', async (req, res) => {
  try {
    const dias = await prisma.diaDaSemana.findMany({
      include: {
        treinos: {
          include: {
            exercicios: {
              orderBy: { createdAt: 'asc' }
            }
          },
          orderBy: { createdAt: 'asc' }
        },
        refeicoes: {
          include: {
            alimentos: {
              orderBy: { createdAt: 'asc' }
            }
          },
          orderBy: { createdAt: 'asc' }
        }
      },
      orderBy: { ordem: 'asc' }
    })
    res.json(dias)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch dias' })
  }
})

// GET /api/dias/:id - Buscar dia específico
router.get('/:id', async (req, res) => {
  try {
    const dia = await prisma.diaDaSemana.findUnique({
      where: { id: req.params.id },
      include: {
        treinos: {
          include: {
            exercicios: {
              orderBy: { createdAt: 'asc' }
            }
          },
          orderBy: { createdAt: 'asc' }
        },
        refeicoes: {
          include: {
            alimentos: {
              orderBy: { createdAt: 'asc' }
            }
          },
          orderBy: { createdAt: 'asc' }
        }
      }
    })
    
    if (!dia) {
      return res.status(404).json({ error: 'Dia not found' })
    }
    
    res.json(dia)
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to fetch dia' })
  }
})

export { router as diasRoutes }

