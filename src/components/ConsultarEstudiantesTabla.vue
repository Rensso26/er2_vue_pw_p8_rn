<template>
    <div class="container">
        <button @click="$emit('obtenerEstudiantes')">Obtener</button>
        <table>
            <thead>
                <tr>
                    <th>Cedula</th>
                    <th>Nombre</th>
                    <th>Accion</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="estudiante in estudiates" :key="estudiante.cedula">
                    <td>{{ estudiante.cedula }}</td>
                    <td>{{ estudiante.nombre }}</td>
                    <td><button @click="visualizarEstudiante(estudiante)">Visualizar</button></td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script>
export default {
    props: {
        estudiates: {
            type: Array,
            required: true
        },
        estudiante: {
            type: Object,
            default: null
        }
    },
    methods: {
        visualizarEstudiante(estudiante) {
            this.estudiante = estudiante;
            this.$emit('obtenerEstudiate', estudiante.cedula);
        },
    },
    data() {
        return {
            estudiante: null
        };
    }

}
</script>

<style scoped>
.container {
    display: flex;
    flex-direction: column;
    width: 600px;
    margin: auto;
}
table {
    width: 100%;
    border-collapse: collapse;
}
th, td {
    border: 1px solid #ddd;
    padding: 8px;
    text-align: left;
}
</style>