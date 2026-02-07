const { createApp } = Vue;

createApp({
  data() {
    return {
      filtroGenero: "",
      orden: "",
      seleccionados: [],
      juegos: [
        {
          id: 1,
          nombre: "Undertale",
          genero: "RPG",
          rating: 4.8,
          precio: 199,
          plataforma: "PC / Switch",
          descripcion: "Juego RPG indie con historia emocional y decisiones morales.",
          imagen: "img/undertale.jpg"
        },
        {
          id: 2,
          nombre: "Hollow Knight",
          genero: "Acción",
          rating: 4.9,
          precio: 179,
          plataforma: "PC / Switch / PS4",
          descripcion: "Metroidvania con exploración profunda y combates desafiantes.",
          imagen: "img/holllow.jpg"
        },
        {
          id: 3,
          nombre: "Fran Bow",
          genero: "Aventura",
          rating: 4.7,
          precio: 149,
          plataforma: "PC",
          descripcion: "Aventura psicológica con narrativa oscura y puzzles.",
          imagen: "img/fran.jpg"
        },
        {
          id: 4,
          nombre: "Project DIVA",
          genero: "Musical",
          rating: 4.6,
          precio: 299,
          plataforma: "PS4 / Switch",
          descripcion: "Juego rítmico protagonizado por Hatsune Miku.",
          imagen: "img/proyectdiva.jpg"
        },
        {
          id: 5,
          nombre: "Street Fighter",
          genero: "Peleas",
          rating: 4.5,
          precio: 219,
          plataforma: "PC / PS4",
          descripcion: "Clásico juego de peleas con combates competitivos.",
          imagen: "img/Street Fighter.jpg"
        },
                {
          id: 6,
          nombre: "Celeste",
          genero: "Plataformas",
          rating: 4.9,
          precio: 159,
          plataforma: "PC / Switch",
          descripcion: "Juego de plataformas con enfoque emocional y dificultad progresiva.",
          imagen: "img/Celeste.jpg"
        },
        {
          id: 7,
          nombre: "Stardew Valley",
          genero: "Simulación",
          rating: 4.8,
          precio: 149,
          plataforma: "PC / Switch / Mobile",
          descripcion: "Simulador de granja relajante con exploración y relaciones.",
          imagen: "img/str.jpg"
        },
        {
          id: 8,
          nombre: "Dead Cells",
          genero: "Acción",
          rating: 4.7,
          precio: 229,
          plataforma: "PC / Switch",
          descripcion: "Roguelike de acción rápida con mapas generados.",
          imagen: "img/dead.jpg"
        },
        {
          id: 9,
          nombre: "Cuphead",
          genero: "Plataformas",
          rating: 4.8,
          precio: 199,
          plataforma: "PC / Switch / PS4",
          descripcion: "Plataformas con estilo animado y alta dificultad.",
          imagen: "img/cuphead.jpg"
        }
      ]
    }
  },

  computed: {
    generos() {
      return [...new Set(this.juegos.map(j => j.genero))];
    },

    juegosFiltrados() {
      let resultado = [...this.juegos];

      if (this.filtroGenero) {
        resultado = resultado.filter(j =>
          j.genero.includes(this.filtroGenero)
        );
      }

      if (this.orden === "rating") {
        resultado.sort((a, b) => b.rating - a.rating);
      } else if (this.orden === "precio") {
        resultado.sort((a, b) => a.precio - b.precio);
      }

      return resultado;
    }
  },

  methods: {
    agregarAlCarrito(game) {
      this.seleccionados.push(game);
    },

    paraImprimir() {
      localStorage.setItem(
        'juegosSeleccionados',
        JSON.stringify(this.seleccionados)
      );
      window.location.href = 'imprimir.html';
    }
  }

}).mount("#app");
