import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Checklist } from './components/Checklist'
import { SuccessScreen } from './components/SuccessScreen'
import { useStore } from './store/useStore'
import { IngredientsPage } from './components/IngredientsPage'

function App() {
  const [appState, setAppState] = useState<'hero' | 'ingredients' | 'cooking'>('hero')
  const { isCompleted } = useStore()

  return (
    <div className="min-h-screen flex justify-center bg-maize-50">
      <div className="w-full max-w-md bg-white min-h-screen relative shadow-2xl overflow-x-hidden flex flex-col">
        <Header />

        <main className="flex-1 pb-10">
          <AnimatePresence mode="wait">
            {appState === 'hero' && (
              <Hero key="hero" onStart={() => setAppState('ingredients')} />
            )}

            {appState === 'ingredients' && (
              <IngredientsPage key="ingredients" onReady={() => setAppState('cooking')} />
            )}

            {appState === 'cooking' && (
              <motion.div
                key="checklist"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="pt-6"
              >
                <Checklist />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Success Overlay triggers automatically based on global state */}
        <AnimatePresence>
          {isCompleted && <SuccessScreen key="success" />}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default App
