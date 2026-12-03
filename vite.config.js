import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        profesionales: resolve(__dirname, 'profesionales.html'),
        instalaciones: resolve(__dirname, 'instalaciones.html'),
        tratamientos: resolve(__dirname, 'tratamientos.html'),
        contacto: resolve(__dirname, 'contacto.html'),
        localizacion: resolve(__dirname, 'localizacion.html'),
        avisoLegal: resolve(__dirname, 'aviso-legal-y-politica-privacidad.html'),
        politicaCookies: resolve(__dirname, 'politica-de-cookies.html'),
        odontopediatria: resolve(__dirname, 'odontopediatria-y-prevencion.html'),
        restauradora: resolve(__dirname, 'odontologia-restauradora-y-estetica.html'),
        endodoncia: resolve(__dirname, 'endodoncia.html'),
        periodoncia: resolve(__dirname, 'periodoncia.html'),
        ortodoncia: resolve(__dirname, 'ortodoncia.html'),
        rehabilitacion: resolve(__dirname, 'rehabilitacion-oral.html'),
        apnea: resolve(__dirname, 'apnea-sueno.html'),
        tac3d: resolve(__dirname, 'radiografia-TAC-3D.html'),
        cirugia: resolve(__dirname, 'cirugia-oral-implantologia.html'),
      },
    },
  },
});
