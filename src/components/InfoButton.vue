<template>
    <div class="info-button-container">
        <button class="info-btn" @click="toggleDropdown">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#6366f1" stroke-width="2"
                stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="8" />
            </svg>
        </button>
        <div v-if="showDropdown" class="info-dropdown" @click.stop>
            <slot>
                <!-- Default info text -->
                <p>Highly inspired by and built up on the work of <br></br><a href="https://github.com/SebLague"
                        target="_blank">Sebastian Lague</a>.</p>
                <p>
                    <a href="https://www.youtube.com/watch?v=--GB9qyZJqg" target="_blank">YouTube Video</a>
                    <br></br>
                    <a href="https://seblague.github.io/ideagenerator/" target="_blank">GitHub Page</a>
                </p>

            </slot>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
const showDropdown = ref(false);
function toggleDropdown() {
    showDropdown.value = !showDropdown.value;
}
</script>

<style scoped>
.info-button-container {
    position: fixed;
    top: 1.5rem;
    left: 2rem;
    z-index: 100;
}

.info-btn {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0.5rem;
    border-radius: 50%;
    transition: background 0.2s;
}

.info-btn:hover {
    background: #23232a;
}

.info-dropdown {
    position: absolute;
    top: 2.5rem;
    left: 0;
    min-width: 220px;
    background: #23232a;
    border: 1px solid #6366f1;
    border-radius: 12px;
    padding: 1rem 1.5rem;
    box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
    color: #f3f3f3;
    font-size: 1rem;
}

.info-dropdown a {
    color: #9496ed;
    text-decoration: none;
}
</style>
