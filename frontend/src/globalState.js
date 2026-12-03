import { ref, watch } from 'vue';

import { defaultBackgrounds } from './utils/backgrounds';

export const globalBgType = ref(localStorage.getItem('app-background') || 'bliss');
export const globalCustomBgUrl = ref(localStorage.getItem('app-background-custom') || '');

export function applyGlobalBackground(bgType, customUrl = '') {
  let url = '';
  if (defaultBackgrounds[bgType]) {
    url = defaultBackgrounds[bgType];
  } else if (bgType === 'custom' && customUrl) {
    url = customUrl;
  }
  
  const targets = [document.documentElement, document.body];
  if (bgType === 'stripes' || !url) {
    targets.forEach((el) => {
      el.style.backgroundImage = "repeating-linear-gradient(-45deg, #f0f4f8, #f0f4f8 10px, #e2e8f0 10px, #e2e8f0 20px)";
      el.style.backgroundRepeat = 'repeat';
      el.style.backgroundPosition = 'center center';
      el.style.backgroundSize = 'auto';
      el.style.backgroundAttachment = 'scroll';
    });
  } else {
    targets.forEach((el) => {
      el.style.backgroundImage = `url('${url}')`;
      el.style.backgroundRepeat = 'no-repeat';
      el.style.backgroundPosition = 'center center';
      el.style.backgroundSize = 'cover';
      el.style.backgroundAttachment = 'fixed';
    });
  }

  localStorage.setItem('app-background', bgType);
  localStorage.setItem('app-background-custom', customUrl);
  globalBgType.value = bgType;
  globalCustomBgUrl.value = customUrl;
}

// Initial application
applyGlobalBackground(globalBgType.value, globalCustomBgUrl.value);
