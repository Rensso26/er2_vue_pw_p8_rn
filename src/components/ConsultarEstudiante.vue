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
    
  </div>
</template>

<script>
export default {
        props: {
        estudiate: {
            type: Object,
            required: true
        }
    },
    data() {
        return {
            estudiante : this.estudiate,
            mostrarMensaje: false
        }
    },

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

</style>