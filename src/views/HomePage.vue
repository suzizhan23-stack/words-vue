<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedPartOfSpeech = ref<'verb' | 'noun'>('verb')
const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('')

onMounted(() => {
  const saved = localStorage.getItem('selectedPartOfSpeech')
  if (saved === 'verb' || saved === 'noun') {
    selectedPartOfSpeech.value = saved
  }
})

function selectPartOfSpeech(type: 'verb' | 'noun') {
  selectedPartOfSpeech.value = type
  localStorage.setItem('selectedPartOfSpeech', type)
}

function selectLetter(letter: string) {
  router.push(`/words/${selectedPartOfSpeech.value}/${letter.toLowerCase()}`)
}
</script>

<template>
  <div class="page">
    <div class="hero">
      <div class="hero-icon">📖</div>
      <h1 class="title">单词复习</h1>
      <p class="subtitle">选择词性和首字母，开始你的单词之旅</p>
    </div>

    <div class="card">
      <div class="card-section">
        <div class="card-label">
          <span class="label-icon">🎯</span>
          词性
        </div>
        <div class="pos-group">
          <button
            class="pos-btn"
            :class="{ active: selectedPartOfSpeech === 'verb' }"
            @click="selectPartOfSpeech('verb')"
          >
            <span class="pos-icon">🏃</span>
            <span class="pos-text">动词</span>
            <span class="pos-en">Verb</span>
          </button>
          <button
            class="pos-btn"
            :class="{ active: selectedPartOfSpeech === 'noun' }"
            @click="selectPartOfSpeech('noun')"
          >
            <span class="pos-icon">📦</span>
            <span class="pos-text">名词</span>
            <span class="pos-en">Noun</span>
          </button>
        </div>
      </div>

      <div class="card-section">
        <div class="card-label">
          <span class="label-icon">🔤</span>
          首字母
        </div>
        <div class="letter-grid">
          <button
            v-for="letter in letters"
            :key="letter"
            class="letter-btn"
            @click="selectLetter(letter)"
          >
            {{ letter }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 520px;
  margin: 0 auto;
  padding: 28px 16px;
}

.hero {
  text-align: center;
  margin-bottom: 24px;
}

.hero-icon {
  font-size: 36px;
  margin-bottom: 6px;
}

.title {
  font-size: 26px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.5px;
  margin-bottom: 4px;
}

.subtitle {
  font-size: 13px;
  color: #64748b;
}

.card {
  background: #fff;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04), 0 8px 32px rgba(0, 0, 0, 0.06);
}

.card-section {
  margin-bottom: 20px;
}

.card-section:last-child {
  margin-bottom: 0;
}

.card-label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 5px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.label-icon {
  font-size: 14px;
}

.pos-group {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
}

.pos-btn {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 14px 12px;
  border: 2px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.pos-btn:hover {
  border-color: #c7d2fe;
  background: #f8faff;
}

.pos-btn.active {
  border-color: #6366f1;
  background: #eef2ff;
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.12);
}

.pos-icon {
  font-size: 20px;
}

.pos-text {
  font-size: 14px;
  font-weight: 700;
  color: #1e293b;
}

.pos-btn.active .pos-text {
  color: #4338ca;
}

.pos-en {
  font-size: 11px;
  color: #94a3b8;
  font-weight: 500;
}

.pos-btn.active .pos-en {
  color: #6366f1;
}

.letter-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 6px;
}

.letter-btn {
  aspect-ratio: 1;
  border: 1.5px solid #e2e8f0;
  border-radius: 10px;
  background: #fff;
  font-size: 14px;
  font-weight: 700;
  color: #334155;
  cursor: pointer;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.letter-btn:hover {
  border-color: #6366f1;
  color: #6366f1;
  background: #f8faff;
}

.letter-btn:active {
  transform: translateY(0);
  box-shadow: none;
}
</style>
