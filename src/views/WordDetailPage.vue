<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { words } from '../data/words'

const route = useRoute()
const router = useRouter()

const wordId = computed(() => route.params.id as string)
const partOfSpeech = computed(() => route.params.partOfSpeech as string)
const letter = computed(() => route.params.letter as string)

const word = computed(() => words.find((w) => w.id === wordId.value))

const posLabel = computed(() => (word.value?.partOfSpeech === 'verb' ? '动词' : '名词'))
const posIcon = computed(() => (word.value?.partOfSpeech === 'verb' ? '🏃' : '📦'))

function goBack() {
  router.push(`/words/${partOfSpeech.value}/${letter.value}`)
}
</script>

<template>
  <div class="page" v-if="word">
    <header class="header">
      <button class="back-btn" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        返回
      </button>
    </header>

    <div class="hero-card">
      <div class="hero-top">
        <div class="hero-badges">
          <span class="badge">{{ posIcon }} {{ posLabel }}</span>
          <span class="badge letter-badge">{{ word.firstLetter.toUpperCase() }}</span>
        </div>
      </div>
      <h1 class="word">{{ word.word }}</h1>
      <div class="word-phonetic">{{ word.phonetic }}</div>

      <div class="hero-def">
        <span class="def-label">中文释义</span>
        <span class="def-text">{{ word.chineseMeaning }}</span>
      </div>

      <div class="hero-etym">
        <span class="etym-label">词源</span>
        <span class="etym-text">{{ word.etymology }}</span>
      </div>
    </div>

    <div class="section-card">
      <div class="section-header">
        <span class="section-icon">🔗</span>
        <span class="section-title">常用搭配</span>
        <span class="section-count">{{ word.collocations.length }}</span>
      </div>
      <div class="chips-en">
        <div v-for="(c, i) in word.collocations" :key="i" class="chip-en">{{ c.phrase }}</div>
      </div>
      <details class="cn-block">
        <summary class="cn-toggle">中文释义</summary>
        <div class="items-cn">
          <div v-for="(c, i) in word.collocations" :key="i" class="item-cn">{{ c.chinese }}</div>
        </div>
      </details>
    </div>

    <div class="section-card">
      <div class="section-header">
        <span class="section-icon">📍</span>
        <span class="section-title">介词短语</span>
        <span class="section-count">{{ word.prepositionalPhrases.length }}</span>
      </div>
      <div class="chips-en">
        <div v-for="(p, i) in word.prepositionalPhrases" :key="i" class="chip-en">{{ p.phrase }}</div>
      </div>
      <details class="cn-block">
        <summary class="cn-toggle">中文释义</summary>
        <div class="items-cn">
          <div v-for="(p, i) in word.prepositionalPhrases" :key="i" class="item-cn">{{ p.chinese }}</div>
        </div>
      </details>
    </div>

    <div class="section-card">
      <div class="section-header">
        <span class="section-icon">💬</span>
        <span class="section-title">例句</span>
        <span class="section-count">{{ word.examples.length }}</span>
      </div>
      <div class="examples-en">
        <div v-for="(e, i) in word.examples" :key="i" class="example-en">
          <span class="example-text">{{ e.english }}</span>
          <span class="example-source">{{ e.source || '例句' }}</span>
        </div>
      </div>
      <details class="cn-block">
        <summary class="cn-toggle">中文翻译</summary>
        <div class="examples-cn">
          <p v-for="(e, i) in word.examples" :key="i" class="example-cn">{{ e.chinese }}</p>
        </div>
      </details>
    </div>
  </div>

  <div v-else class="not-found">
    <div class="nf-icon">🔍</div>
    <p class="nf-text">单词未找到</p>
    <button class="back-btn nf-btn" @click="goBack">返回列表</button>
  </div>
</template>

<style scoped>
.page {
  max-width: 680px;
  margin: 0 auto;
  padding: 10px 10px 20px;
}

.header {
  margin-bottom: 10px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 7px 11px;
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  border-color: #c7d2fe;
  color: #6366f1;
  background: #f8faff;
}

.hero-card {
  background: linear-gradient(135deg, #eef2ff 0%, #f8faff 100%);
  border: 1px solid #e0e7ff;
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 6px;
}

.hero-top {
  margin-bottom: 6px;
}

.hero-badges {
  display: flex;
  gap: 5px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  background: #fff;
  border: 1px solid #e0e7ff;
  color: #4338ca;
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 6px;
}

.badge.letter-badge {
  background: #6366f1;
  border-color: #6366f1;
  color: #fff;
  font-weight: 700;
}

.word {
  font-size: 26px;
  font-weight: 800;
  color: #0f172a;
  letter-spacing: -0.5px;
  margin-bottom: 2px;
}

.word-phonetic {
  font-size: 13px;
  color: #94a3b8;
  font-weight: 400;
  margin-bottom: 10px;
}

.hero-def {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-bottom: 6px;
}

.def-label {
  font-size: 10px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.def-text {
  font-size: 14px;
  font-weight: 600;
  color: #1e293b;
  line-height: 1.4;
}

.hero-etym {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.etym-label {
  font-size: 10px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.etym-text {
  font-size: 12px;
  color: #64748b;
  line-height: 1.4;
}

.section-card {
  background: #fff;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  padding: 12px;
  margin-bottom: 6px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 8px;
}

.section-icon {
  font-size: 14px;
}

.section-title {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
}

.section-count {
  margin-left: auto;
  background: #f8fafc;
  color: #94a3b8;
  font-size: 10px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 20px;
  border: 1px solid #f1f5f9;
}

.chips-en {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 6px;
}

.chip-en {
  display: inline-block;
  font-size: 12px;
  font-weight: 500;
  color: #1e293b;
  padding: 5px 10px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #f1f5f9;
  line-height: 1.3;
}

.cn-block {
  border: none;
  margin-top: 0;
}

.cn-toggle {
  font-size: 11px;
  font-weight: 600;
  color: #94a3b8;
  cursor: pointer;
  user-select: none;
  padding: 3px 0;
  list-style: none;
  display: flex;
  align-items: center;
  gap: 4px;
  transition: color 0.2s ease;
}

.cn-toggle::before {
  content: '▶';
  font-size: 9px;
  transition: transform 0.25s ease;
}

.cn-block[open] .cn-toggle::before {
  transform: rotate(90deg);
}

.cn-toggle:hover {
  color: #6366f1;
}

.items-cn {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 5px;
}

.item-cn {
  font-size: 12px;
  color: #64748b;
  padding: 4px 10px;
  background: #fafafa;
  border-radius: 6px;
  line-height: 1.3;
  border: 1px solid #f1f5f9;
}

.examples-en {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 6px;
}

.example-en {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: #1e293b;
  line-height: 1.6;
  padding: 7px 10px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px solid #f1f5f9;
}

.example-text {
  flex: 1;
}

.example-source {
  flex-shrink: 0;
  font-size: 10px;
  color: #94a3b8;
  background: #f1f5f9;
  padding: 1px 7px;
  border-radius: 4px;
  font-weight: 500;
  margin-top: 2px;
  white-space: nowrap;
}

.examples-cn {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 5px;
}

.example-cn {
  font-size: 12px;
  color: #64748b;
  line-height: 1.6;
  padding: 5px 8px;
  background: #fafafa;
  border-radius: 6px;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.nf-icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.nf-text {
  font-size: 15px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 12px;
}

.nf-btn {
  display: inline-flex;
}
</style>
