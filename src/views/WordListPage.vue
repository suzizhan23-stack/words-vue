<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { words } from '../data/words'

const route = useRoute()
const router = useRouter()

const partOfSpeech = computed(() => route.params.partOfSpeech as string)
const letter = computed(() => route.params.letter as string)

const filteredWords = computed(() => {
  return words.filter(
    (w) => w.partOfSpeech === partOfSpeech.value && w.firstLetter === letter.value,
  )
})

function goToDetail(wordId: string) {
  router.push(`/words/${partOfSpeech.value}/${letter.value}/${wordId}`)
}

function goBack() {
  router.push('/')
}

const posLabel = computed(() => (partOfSpeech.value === 'verb' ? '动词' : '名词'))
const posIcon = computed(() => (partOfSpeech.value === 'verb' ? '🏃' : '📦'))

const accents = ['#6366f1', '#f59e0b', '#10b981', '#ec4899', '#06b6d4', '#f97316', '#8b5cf6', '#14b8a6']
function cardAccent(index: number) {
  return accents[index % accents.length]
}
</script>

<template>
  <div class="page">
    <header class="header">
      <button class="back-btn" @click="goBack">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
        返回
      </button>
      <div class="header-info">
        <span class="header-badge">{{ posIcon }} {{ posLabel }}</span>
        <span class="header-divider">·</span>
        <span class="header-letter">{{ letter.toUpperCase() }}</span>
        <span class="header-count">{{ filteredWords.length }} 个单词</span>
      </div>
    </header>

    <div v-if="filteredWords.length === 0" class="empty">
      <div class="empty-icon">📭</div>
      <p class="empty-text">暂无单词数据</p>
      <p class="empty-hint">试试选择其他字母</p>
    </div>

    <div class="grid">
      <div
        v-for="(word, idx) in filteredWords"
        :key="word.id"
        class="card"
        @click="goToDetail(word.id)"
      >
        <div class="card-accent" :style="{ background: cardAccent(idx) }"></div>
        <div class="card-body">
          <div class="card-header">
            <div class="word-wrap">
              <span class="word-index">{{ idx + 1 }}</span>
              <div class="word-col">
                <h3 class="word">{{ word.word }}</h3>
                <span class="word-phonetic">{{ word.phonetic }}</span>
              </div>
            </div>
            <svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </div>

          <div v-if="word.collocations.length" class="card-section">
            <span class="section-label">搭配</span>
            <div class="tags">
              <span
                v-for="(c, i) in word.collocations.slice(0, 4)"
                :key="i"
                class="tag"
              >{{ c.phrase }}</span>
              <span v-if="word.collocations.length > 4" class="tag more">+{{ word.collocations.length - 4 }}</span>
            </div>
          </div>

          <div v-if="word.prepositionalPhrases.length" class="card-section">
            <span class="section-label">介词短语</span>
            <div class="tags">
              <span
                v-for="(p, i) in word.prepositionalPhrases.slice(0, 3)"
                :key="i"
                class="tag"
              >{{ p.phrase }}</span>
              <span v-if="word.prepositionalPhrases.length > 3" class="tag more">+{{ word.prepositionalPhrases.length - 3 }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px;
}

.header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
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
  flex-shrink: 0;
}

.back-btn:hover {
  border-color: #c7d2fe;
  color: #6366f1;
  background: #f8faff;
}

.header-info {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.header-badge {
  background: #eef2ff;
  color: #4338ca;
  font-size: 12px;
  font-weight: 700;
  padding: 4px 10px;
  border-radius: 8px;
}

.header-divider {
  color: #cbd5e1;
  font-size: 14px;
  font-weight: 300;
}

.header-letter {
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
}

.header-count {
  font-size: 12px;
  color: #94a3b8;
  font-weight: 500;
}

.empty {
  text-align: center;
  padding: 40px 20px;
}

.empty-icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.empty-text {
  font-size: 15px;
  font-weight: 600;
  color: #64748b;
  margin-bottom: 4px;
}

.empty-hint {
  font-size: 13px;
  color: #94a3b8;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 8px;
}

.card {
  display: flex;
  background: #fff;
  border: 1px solid #f1f5f9;
  border-radius: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
  overflow: hidden;
}

.card:hover {
  border-color: #e0e7ff;
  box-shadow: 0 4px 16px rgba(99, 102, 241, 0.08);
  transform: translateY(-1px);
}

.card-accent {
  width: 4px;
  flex-shrink: 0;
}

.card-body {
  flex: 1;
  padding: 12px 14px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.word-wrap {
  display: flex;
  align-items: center;
  gap: 8px;
}

.word-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  background: #f1f5f9;
  color: #94a3b8;
  font-size: 11px;
  font-weight: 700;
  border-radius: 6px;
  flex-shrink: 0;
}

.word-col {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.word {
  font-size: 17px;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.2;
}

.word-phonetic {
  font-size: 11px;
  color: #94a3b8;
  font-weight: 400;
}

.arrow {
  color: #cbd5e1;
  transition: all 0.2s ease;
  flex-shrink: 0;
}

.card:hover .arrow {
  color: #6366f1;
  transform: translateX(3px);
}

.card-section {
  margin-bottom: 6px;
}

.card-section:last-child {
  margin-bottom: 0;
}

.section-label {
  display: inline-block;
  font-size: 10px;
  font-weight: 600;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 4px;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}

.tag {
  display: inline-block;
  background: #f8fafc;
  color: #475569;
  font-size: 11px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid #f1f5f9;
  line-height: 1.3;
}

.tag.more {
  background: #eef2ff;
  color: #6366f1;
  border-color: #e0e7ff;
  font-weight: 600;
}
</style>
