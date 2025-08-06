<template>
  <div class="container">
    <label for="nombre">Nombre</label>
    <input type="text" id="nombre" v-model="estudiante.nombre">
    <label for="apellido">Apellido</label>
    <input type="text" id="nombre" v-model="estudiante.apellido">
    <label for="cedula">Cedula</label>
    <input type="number" id="cedula" v-model="estudiante.cedula">
    <label for="fecha">Fecha de fechaNacimiento</label>
    <input type="date" id="fecha" v-model="estudiante.fechaNacimiento">
    <label for="genero">genero</label>
    <select id="genero" v-model="estudiante.genero">
      <option value="masculino">Masculino</option>
      <option value="femenino">Femenino</option>
    </select>
    <button @click="guardar()">Guardar</button>
    <h1 v-if="mostrar">Estudiante Creado</h1>
  </div>
</template>

<script>
import { guardarEstudianteFachada } from '@/clientes/EstudiantesClientes';
export default {
    data() {
        return {
            estudiante: {
                cedula: null,
                nombre: null,
                apellido: null,
                fechaNacimiento: null,
                genero: null
            },
            mostrar: false
        }
    },
    methods: {
        async guardar(){
            await guardarEstudianteFachada(this.estudiante);
            this.limpiarFormularuo();
            this.mostrar = true;
            setTimeout(() => {
                this.mostrar = false;
            }, 2000);
        },
            limpiarFormularuo(){
        this.estudiante = {
                cedula: null,
                nombre: null,
                apellido: null,
                fechaNacimiento: null,
                genero: null
            }
        }
    }

}
</script>

<style scoped>

.container {
    display: flex;
    flex-direction: column;
    width: 300px;
    margin: auto;
}
label {
    margin-top: 10px;
    text-align: left;
}
input, select {
    padding: 5px;
    font-size: 16px;
}
button {
    margin: 2px auto;
}

</style>