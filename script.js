class Tarea {
    constructor(texto) {
      this.texto = texto;
      this.completada = false;
    }
  }
  
  class GestorTareas {
    constructor() {
      this.tareas = JSON.parse(localStorage.getItem("tareas")) || [];
    }
  
    agregar(texto) {
      this.tareas.push(new Tarea(texto));
      this.guardar();
    }
  
    completar(index) {
      this.tareas[index].completada = !this.tareas[index].completada;
      this.guardar();
    }
  
    eliminar(index) {
      this.tareas.splice(index, 1);
      this.guardar();
    }
  
    guardar() {
      localStorage.setItem("tareas", JSON.stringify(this.tareas));
    }
  }
  