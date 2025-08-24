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
      <ImageView :idea="gameIdea" :api-settings="apiSettings" />
    </div>
    <button class="generate-btn" @click="generateIdea">Generate New Idea</button>
  </div>
</template>

<script setup lang="ts">
import { onBeforeMount, ref } from 'vue';
import generator from './model/generator';

import SettingsMenu from './components/SettingsMenu.vue';
import InfoButton from './components/InfoButton.vue';
import ImageView from './components/ImageView.vue';
import type { ApiSettings } from './model/ApiSettings';

const gameIdea = ref('Click the button to generate a game idea!');

let apiSettings = {
  apiKey: '',
  model: 'dall-e-3',
  size: '1024x1024'
} as ApiSettings;

function onSaveApiKey(settings: ApiSettings) {
  apiSettings = settings;
}

async function generateIdea() {
  gameIdea.value = generator.generate();
}

onBeforeMount(() => {
  generator.loadGameData();
});
</script>

<style scoped>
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
  padding-top: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  background: transparent;
  color: #f3f3f3;
}

h1 {
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: 2px;
  margin-top: 0.2rem;
  margin-bottom: 0.2rem;
}

.idea-box {
  max-width: 90vw;
  border-radius: 16px;
  padding: 1rem 3rem;
  margin-bottom: 1rem;
  background: #23232a;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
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
  padding: 1rem 2.5rem;
  border: none;
  border-radius: 12px;
  font-size: 1.25rem;
  font-weight: 600;
  cursor: pointer;
  color: #fff;
  background: linear-gradient(90deg, #6366f1 0%, #3b82f6 100%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  transition: background 0.2s, transform 0.2s;
}

.generate-btn:hover {
  background: linear-gradient(90deg, #3b82f6 0%, #6366f1 100%);
  transform: scale(1.05);
}

.info-button {
  position: fixed;
  top: 1.5rem;
  right: 2rem;
  z-index: 100;
}
</style>
