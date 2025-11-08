// Настройка тестового окружения
import '@testing-library/jest-dom'
import { expect, afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// Автоматическая очистка после каждого теста
afterEach(() => {
  cleanup()
})

