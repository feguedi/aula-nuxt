import { z } from 'zod'
import { purgarCumplidos, pendientesDesdeAntesDe } from '../repositories/adhoc-task.repository'
import { purgar } from '../repositories/event-log.repository'
import { TRABAJO_DE_REPARTO, repartirA, reponerSinRepartir } from '../services/event.service'
import { useCola } from '../utils/queue'
import { useEnv } from '../utils/env'
import { registrarTarea, registrarTrabajo } from './registry'

/**
 * Lo que el núcleo sabe hacer solo: sus tareas y sus manejadores de cola.
 *
 * Son pocas y todas de mantenimiento. Es lo que corresponde: el núcleo no
 * tiene lógica de negocio que programar todavía. Lo que sí tiene es la
 * obligación de que sus propias tablas no crezcan para siempre y de que nada
 * encolado se pierda, y eso es exactamente esta lista.
 */

const datosDelReparto = z.object({
  eventLogId: z.number().int().positive(),
  observador: z.string().min(1),
})

export function instalarTareasDelNucleo(): void {
  // -- Manejadores de cola ---------------------------------------------------

  registrarTrabajo(TRABAJO_DE_REPARTO, async (datos) => {
    const { eventLogId, observador } = datosDelReparto.parse(datos)
    await repartirA(eventLogId, observador)
  })

  // -- Tareas con calendario -------------------------------------------------

  registrarTarea({
    componente: 'core',
    nombre: 'purgeEventLog',
    calendario: '30 3 * * *',
    descripcion: 'Borra del registro los eventos más viejos que la retención configurada.',
    duracionEsperadaMs: 30 * 60_000,
    ejecutar: async () => {
      const dias = useEnv().EVENT_LOG_RETENTION_DAYS
      // Cero significa «guardar para siempre». Hace falta una forma de
      // decirlo: hay instituciones con obligación de conservar la pista de
      // auditoría, y una retención obligatoria sería un fallo de cumplimiento
      // disfrazado de mantenimiento.
      if (dias <= 0) return
      const limite = new Date(Date.now() - dias * 24 * 60 * 60_000)
      await purgar(limite)
    },
  })

  registrarTarea({
    componente: 'core',
    nombre: 'redispatchEvents',
    calendario: '*/5 * * * *',
    descripcion: 'Reparte los eventos que se quedaron sin entregar a sus observadores.',
    ejecutar: async () => {
      await reponerSinRepartir()
    },
  })

  registrarTarea({
    componente: 'core',
    nombre: 'repostQueuedJobs',
    calendario: '*/5 * * * *',
    descripcion: 'Vuelve a encolar en Redis los trabajos que quedaron solo anotados en Postgres.',
    ejecutar: async () => {
      // Diez minutos de margen: menos que eso y se repondrían trabajos que
      // simplemente están esperando su turno en una cola con cola.
      const pendientes = await pendientesDesdeAntesDe(new Date(Date.now() - 10 * 60_000), 500)
      for (const trabajo of pendientes) {
        // `jobId` repetido: si el trabajo sigue en Redis, BullMQ lo reconoce
        // y no lo duplica. Reponer es seguro aunque no hiciera falta.
        await useCola(trabajo.queue as 'eventos').add(
          trabajo.jobName,
          { adhocId: trabajo.id, datos: trabajo.payload },
          { jobId: `adhoc-${trabajo.id}` },
        )
      }
    },
  })

  registrarTarea({
    componente: 'core',
    nombre: 'purgeDoneJobs',
    calendario: '0 4 * * *',
    descripcion: 'Borra el rastro de los trabajos ya cumplidos. No es un archivo histórico.',
    ejecutar: async () => {
      await purgarCumplidos(new Date(Date.now() - 7 * 24 * 60 * 60_000))
    },
  })
}
