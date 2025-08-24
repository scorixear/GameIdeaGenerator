<template>
  <div class="settings-icon">
    <SettingsMenu @save="onSaveApiKey" />
  </div>
  <div class="info-button">
    <InfoButton />
  </div>
  <div class="container">
    <h1>Game Idea Generator</h1>
    <div class="idea-box">
      <p class="game-idea">{{ gameIdea }}</p>
      <div v-if="isLoading" :class="['image-slot', sizeClass]">
        <img src="/icon.svg" alt="Loading" class="spin-icon" />
      </div>
      <div v-else-if="!imageUrl" :class="['image-slot', sizeClass]">
        <template v-if="errorMsg">
          <span class="error-message">{{ errorMsg }}</span>
        </template>
        <img v-if="!errorMsg" src="/icon.svg" alt="Icon" class="static-icon" />
      </div>
      <img v-else :src="imageUrl" alt="Generated game idea" :class="['generated-image', sizeClass]" />
    </div>
    <button class="generate-btn" @click="generateIdea">Generate New Idea</button>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount, ref, computed } from 'vue';
import generator from './model/generator';
import { generateImage } from './api/imageGenerator';
import SettingsMenu from './components/SettingsMenu.vue';
import InfoButton from './components/InfoButton.vue';

const gameIdea = ref('Click the button to generate a game idea!');
const imageUrl = ref<string | null>(null);
const isLoading = ref(false);
const apiKey = ref('');
const model = ref('dall-e-3');
const size = ref('1024x1024');
const errorMsg = ref('');


function onSaveApiKey(settings: { apiKey: string; model: string; size: string }) {
  apiKey.value = settings.apiKey;
  model.value = settings.model;
  size.value = settings.size;
}

const sizeClass = computed(() => {
  switch (size.value) {
    case '256x256': return 'img-256';
    case '512x512': return 'img-512';
    case '1024x1024': return 'img-1024';
    case '1792x1024': return 'img-1792x1024';
    case '1024x1792': return 'img-1024x1792';
    default: return 'img-1024';
  }
});

async function generateIdea() {
  imageUrl.value = null;
  errorMsg.value = '';
  isLoading.value = true;
  gameIdea.value = generator.generate();
  try {
    imageUrl.value = await generateImage(gameIdea.value, apiKey.value, model.value, size.value);
  } catch (e: any) {
    errorMsg.value = e.message;
  } finally {
    isLoading.value = false;
  }
}

onBeforeMount(() => {
  generator.loadGameData();
});
</script>

<style scoped>
body {
  margin: 0 !important;
  padding: 0 !important;
}

html,
body,
#app {
  min-height: 100vh;
  min-width: 100vw;
  margin: 0;
  padding: 0;
  background: #18181b;
}


.container {
  min-height: 100vh;
  width: calc(100vw - 10rem);
  margin-left: 5rem;
  margin-right: 5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: transparent;
  color: #f3f3f3;
  text-align: center;
  padding-top: 0;
}

h1 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-top: 1rem;
  margin-bottom: 1rem;
}

.idea-box {
  background: #23232a;
  border-radius: 16px;
  padding: 1rem 3rem;
  margin-bottom: 1rem;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  max-width: 90vw;
  box-sizing: border-box;
}

.image-slot {
  height: 1024px;
  width: 1024px;
  background: #18181b;
  border: 2px dashed #6366f1;
  border-radius: 12px;
  margin-top: 1rem;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #6366f1;
  font-size: 1.1rem;
  font-style: italic;
  box-sizing: border-box;
}

/* Loader icon spin */
.spin-icon {
  width: 128px;
  height: 128px;
  animation: spin 1s linear infinite;
  display: inline-block;
}

.static-icon {
  width: 128px;
  height: 128px;
  display: inline-block;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }

  100% {
    transform: rotate(360deg);
  }
}

.generated-image {
  width: 1024px;
  height: 1024px;
  border-radius: 12px;
  margin-top: 1rem;
  object-fit: cover;
  box-sizing: border-box;
}

.game-idea {
  font-size: 1.5rem;
  text-align: center;
  font-weight: 500;
  word-break: break-word;
  margin: 0;
}

.generate-btn {
  background: linear-gradient(90deg, #6366f1 0%, #3b82f6 100%);
  color: #fff;
  border: none;
  border-radius: 12px;
  padding: 1rem 2.5rem;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.generate-btn:hover {
  background: linear-gradient(90deg, #3b82f6 0%, #6366f1 100%);
  transform: scale(1.05);
}

.img-256 {
  width: 256px;
  height: 256px;
}

.img-512 {
  width: 512px;
  height: 512px;
}

.img-1024 {
  width: 1024px;
  height: 1024px;
}

.img-1792x1024 {
  width: 1792px;
  height: 1024px;
}

.img-1024x1792 {
  width: 1024px;
  height: 1792px;
}

.error-message {
  color: #ff4d4f;
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
  padding: 1rem;
  word-break: break-word;
}

.info-button {
  position: fixed;
  top: 1.5rem;
  right: 2rem;
  z-index: 100;
}
</style>
