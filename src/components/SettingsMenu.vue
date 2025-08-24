<template>
    <div class="settings-icon" @click="toggleSettings">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"
            stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
        <div v-if="showSettings" class="settings-menu" @click.stop>
            <label for="apiKeyInput">OpenAI API Key:</label>
            <input id="apiKeyInput" v-model="apiKeyInput" type="password" placeholder="Enter API Key" />

            <label for="modelSelect">Model:</label>
            <select id="modelSelect" v-model="selectedModel" @change="updateSizes">
                <option value="dall-e-2">DALL-E 2</option>
                <option value="dall-e-3">DALL-E 3</option>
            </select>

            <label for="sizeSelect">Image Size:</label>
            <select id="sizeSelect" v-model="selectedSize">
                <option v-for="size in availableSizes" :key="size" :value="size">{{ size }}</option>
            </select>

            <button @click="saveSettings">Save</button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const apiKeyInput = ref('');
const showSettings = ref(false);
const selectedModel = ref('dall-e-3');
const selectedSize = ref('1024x1024');
const emit = defineEmits(['save']);

const sizesByModel: Record<string, string[]> = {
    'dall-e-2': ['256x256', '512x512', '1024x1024'],
    'dall-e-3': ['1024x1024', '1792x1024', '1024x1792']
};

const availableSizes = ref(sizesByModel[selectedModel.value]);

function toggleSettings() {
    showSettings.value = !showSettings.value;
}

function updateSizes() {
    availableSizes.value = sizesByModel[selectedModel.value];
    if (!availableSizes.value.includes(selectedSize.value)) {
        selectedSize.value = availableSizes.value[0];
    }
}

function saveSettings() {
    emit('save', {
        apiKey: apiKeyInput.value,
        model: selectedModel.value,
        size: selectedSize.value
    });
    showSettings.value = false;
}
</script>

<style scoped>
.settings-icon {
    position: fixed;
    top: 1.5rem;
    right: 2rem;
    z-index: 100;
    cursor: pointer;
}

.settings-menu {
    position: absolute;
    top: 2.5rem;
    right: 0;
    background: #23232a;
    border: 1px solid #6366f1;
    border-radius: 12px;
    padding: 1rem 1.5rem;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.settings-menu label {
    color: #f3f3f3;
    font-size: 1rem;
}

.settings-menu input {
    padding: 0.5rem;
    border-radius: 8px;
    border: 1px solid #6366f1;
    background: #18181b;
    color: #f3f3f3;
}

.settings-menu button {
    background: linear-gradient(90deg, #6366f1 0%, #3b82f6 100%);
    color: #fff;
    border: none;
    border-radius: 8px;
    padding: 0.5rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    margin-top: 0.5rem;
}
</style>
