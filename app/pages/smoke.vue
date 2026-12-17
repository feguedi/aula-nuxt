<script setup lang="ts">
/**
 * TEMPORAL — recorrido vertical de la fase 1 (T-012).
 * Lee de PostgreSQL pasando por servicio y repositorio, y enseña qué pasa
 * cuando la capacidad falta. Se borra al terminar la fase 2.
 */
interface Note {
  id: number
  title: string
}

type Rol = 'guest' | 'student' | 'teacher'

const role = ref<Rol>('teacher')

const { data, error, status } = await useAsyncData(
  'smoke-notes',
  () => $fetch<{ notes: Note[] }>('/api/smoke/notes', { query: { role: role.value } }),
  { watch: [role] },
)

// Marca de hidratación. Sin ella, una prueba puede tocar el `select` antes
// de que Vue tome el control y el valor se pierde al hidratar.
const hydrated = ref(false)
onMounted(() => {
  hydrated.value = true
})

useHead({ title: 'Recorrido vertical' })
</script>

<template>
  <main :data-hydrated="hydrated ? 'true' : 'false'">
    <h1>Recorrido vertical</h1>

    <label for="role">Rol</label>
    <select id="role" v-model="role" data-testid="role">
      <option value="guest">Invitado</option>
      <option value="student">Estudiante</option>
      <option value="teacher">Docente</option>
    </select>

    <p v-if="status === 'pending'" data-testid="loading">Cargando…</p>

    <p v-else-if="error" data-testid="forbidden">
      Este rol no tiene la capacidad <code>smoke/note:view</code>.
    </p>

    <ul v-else data-testid="notes">
      <li v-for="note in data?.notes ?? []" :key="note.id">{{ note.title }}</li>
    </ul>
  </main>
</template>
