import { createApp } from 'vue';
import './globalState';
import App from './App.vue';
import router from './router';
import './style.css';

const app = createApp(App);
app.use(router);
app.mount('#app');

// Bloqueia pinch-zoom no app shell do iOS Safari sem afetar o zoom do mapa Leaflet
if (typeof window !== 'undefined') {
  const isInsideMap = (target) => target instanceof Element && Boolean(target.closest('.leaflet-container'));

  const blockGesture = (e) => {
    if (!isInsideMap(e.target)) {
      e.preventDefault();
    }
  };

  document.addEventListener('gesturestart', blockGesture, { passive: false });
  document.addEventListener('gesturechange', blockGesture, { passive: false });
  document.addEventListener('gestureend', blockGesture, { passive: false });

  document.addEventListener('touchmove', (e) => {
    if (e.touches.length > 1 && !isInsideMap(e.target)) {
      e.preventDefault();
    }
  }, { passive: false });
}
