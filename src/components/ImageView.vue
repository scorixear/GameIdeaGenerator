<template>
    <slot>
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
    </slot>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import type { ApiSettings } from '../model/ApiSettings';
import { generateImage } from '../api/imageGenerator';


const props = defineProps<{
    idea: string;
    apiSettings: ApiSettings;
}>();

const sizeClass = computed(() => {
    switch (props.apiSettings.size) {
        case '256x256': return 'img-256';
        case '512x512': return 'img-512';
        case '1024x1024': return 'img-1024';
        case '1792x1024': return 'img-1792x1024';
        case '1024x1792': return 'img-1024x1792';
        default: return 'img-1024';
    }
});

const errorMsg = ref('');
const isLoading = ref(false);
const imageUrl = ref<string | null>(null);

watch(() => props.idea, async (newIdea) => {
    imageUrl.value = null;
    errorMsg.value = '';
    isLoading.value = true;

    try {
        imageUrl.value = await generateImage(newIdea, props.apiSettings.apiKey, props.apiSettings.model, props.apiSettings.size);
    } catch (e: any) {
        errorMsg.value = e.message;
    } finally {
        isLoading.value = false;
    }
});
</script>

<style scoped>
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
    animation: spin 2s linear infinite;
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
</style>