<template>
  <consultar-estudiantes-tabla :estudiates ="estudiantes" 
  @obtenerEstudiantes="obtenerEstudiates"
  @obtenerEstudiate="obtenerEstudiante"/>
  <ConsultarEstudiante :estudiate = "estudiante"
  v-if="estudiante"/>
</template>

<script>
import { obtenerEstudianteFachada, obtenerTodosEstudiantesFachada } from '@/clientes/EstudiantesClientes';
import ConsultarEstudiantesTabla from '@/components/ConsultarEstudiantesTabla.vue';
import ConsultarEstudiante from '@/components/ConsultarEstudiante.vue';
export default {
  components: { ConsultarEstudiantesTabla,
    ConsultarEstudiante
   },
data() {
    return {
        estudiantes: [0],
        estudiante: null,

    }
  },
  methods: {
    async obtenerEstudiates(){
        this.estudiantes = await obtenerTodosEstudiantesFachada();
    },
    async obtenerEstudiante(cedula) {
        this.estudiante = await obtenerEstudianteFachada(cedula);
    }
  }
}
</script>

<style>

</style>