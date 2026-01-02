import { Router } from 'express'
import { prisma } from '../lib/prisma'

const router = Router()

// Função para obter o número da semana do ano
function getWeekNumber(date: Date): number {
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1)
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7)
}

// Função para obter a chave da semana atual
function getCurrentWeekKey(): string {
  const now = new Date()
  const year = now.getFullYear()
  const week = getWeekNumber(now)
  return `${year}-W${week.toString().padStart(2, '0')}`
}

// GET /api/reset/check - Verificar se precisa resetar
router.get('/check', async (req, res) => {
  try {
    const currentWeekKey = getCurrentWeekKey()
    
    const lastWeekConfig = await prisma.systemConfig.findUnique({
      where: { key: 'lastResetWeek' }
    })

    const needsReset = !lastWeekConfig || lastWeekConfig.value !== currentWeekKey

    res.json({ 
      needsReset, 
      currentWeek: currentWeekKey,
      lastReset: lastWeekConfig?.value || null
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to check reset status' })
  }
})

// POST /api/reset/execute - Executar reset
router.post('/execute', async (req, res) => {
  try {
    const currentWeekKey = getCurrentWeekKey()
    
    // Resetar todos os exercícios e refeições
    await prisma.$transaction([
      prisma.exercicio.updateMany({
        data: { concluido: false }
      }),
      prisma.refeicao.updateMany({
        data: { concluida: false }
      })
    ])

    // Atualizar registro da semana
    await prisma.systemConfig.upsert({
      where: { key: 'lastResetWeek' },
      update: { value: currentWeekKey },
      create: { key: 'lastResetWeek', value: currentWeekKey }
    })

    res.json({ 
      success: true, 
      weekKey: currentWeekKey,
      message: 'Reset executed successfully' 
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to execute reset' })
  }
})

// GET /api/reset/week-info - Informações da semana atual
router.get('/week-info', async (req, res) => {
  try {
    const now = new Date()
    const weekNumber = getWeekNumber(now)
    const year = now.getFullYear()
    
    // Calcular início da semana (segunda-feira)
    const dayOfWeek = now.getDay()
    const diff = now.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1)
    const startDate = new Date(now)
    startDate.setDate(diff)
    startDate.setHours(0, 0, 0, 0)
    
    // Calcular fim da semana (domingo)
    const endDate = new Date(startDate)
    endDate.setDate(startDate.getDate() + 6)
    endDate.setHours(23, 59, 59, 999)

    res.json({
      weekKey: getCurrentWeekKey(),
      weekNumber,
      year,
      startDate: startDate.toISOString(),
      endDate: endDate.toISOString()
    })
  } catch (error) {
    console.error(error)
    res.status(500).json({ error: 'Failed to get week info' })
  }
})

export { router as resetRoutes }

