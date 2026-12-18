import type { ScheduledTask, TaskResult } from '@prisma/client'
import { usePrisma } from '../utils/prisma'

/** Las tareas programadas, tal como viven en Postgres (REQ-082). */

export interface DeclaracionGuardable {
  component: string
  name: string
  schedule: string
  nextRunAt: Date
}

/**
 * Da de alta una tarea declarada, **sin pisar lo que haya tocado quien
 * administra**.
 *
 * Mismo criterio que con las capacidades en T-014: el código declara que la
 * tarea existe y cada cuánto toca por defecto; si alguien la desactivó o le
 * cambió el calendario desde administración, eso gana. Un despliegue que
 * reactiva en silencio una tarea que se apagó a propósito es una forma
 * excelente de volver a provocar la avería que motivó apagarla.
 */
export async function registrar(declaracion: DeclaracionGuardable): Promise<void> {
  await usePrisma().scheduledTask.upsert({
    where: { component_name: { component: declaracion.component, name: declaracion.name } },
    create: declaracion,
    // A propósito vacío: existir ya es todo lo que el alta tiene que hacer.
    update: {},
  })
}

/** Retira las tareas de un componente que ya no las declara (REQ-088). */
export async function olvidarTareasDe(component: string, salvo: string[]): Promise<number> {
  const { count } = await usePrisma().scheduledTask.deleteMany({
    where: { component, name: { notIn: salvo } },
  })
  return count
}

/** Las que tocan ya: habilitadas y con la hora cumplida. */
export async function vencidas(ahora: Date): Promise<ScheduledTask[]> {
  return usePrisma().scheduledTask.findMany({
    where: { isEnabled: true, nextRunAt: { lte: ahora } },
    orderBy: { nextRunAt: 'asc' },
  })
}

export async function porNombre(component: string, name: string): Promise<ScheduledTask | null> {
  return usePrisma().scheduledTask.findUnique({ where: { component_name: { component, name } } })
}

export async function todas(): Promise<ScheduledTask[]> {
  return usePrisma().scheduledTask.findMany({ orderBy: [{ component: 'asc' }, { name: 'asc' }] })
}

export interface Desenlace {
  lastRunAt: Date
  lastDurationMs: number
  lastResult: TaskResult
  lastError: string | null
  nextRunAt: Date
}

export async function anotarDesenlace(id: number, desenlace: Desenlace): Promise<void> {
  await usePrisma().scheduledTask.update({
    where: { id },
    data: {
      ...desenlace,
      // El texto de un error puede ser una traza entera; la columna son 1000
      // caracteres. Recortar aquí y no en quien llama evita que un error
      // largo haga fallar justamente al código que registra errores.
      lastError: desenlace.lastError?.slice(0, 1000) ?? null,
    },
  })
}

export async function habilitar(id: number, habilitada: boolean): Promise<void> {
  await usePrisma().scheduledTask.update({ where: { id }, data: { isEnabled: habilitada } })
}

/** Adelanta la próxima ejecución a ahora: el «ejecutar a mano» de REQ-082. */
export async function pedirEjecucionInmediata(id: number): Promise<void> {
  await usePrisma().scheduledTask.update({ where: { id }, data: { nextRunAt: new Date() } })
}
