import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

// Her testten sonra ekranı ve sahte fetch'i temizle; testler birbirini etkilemesin.
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
