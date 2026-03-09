import { motion } from 'framer-motion'
import { Volume2, Check } from 'lucide-react'
import { useStore } from '../store/useStore'
import { useVoicePrompt } from '../hooks/useVoicePrompt'
import { MasaMonitor } from './MasaMonitor'

const steps = [
    {
        id: 1,
        en: "Pour 2 ½ cups of warm water into a bowl. Add 1 teaspoon of salt and stir.",
        es: "Vierte 2 ½ tazas de agua tibia en un bol. Añade 1 cucharadita de sal y mezcla."
    },
    {
        id: 2,
        en: "The Sweet Spot: Gradually add 2 cups of precooked cornmeal (masa) while stirring to prevent lumps.",
        es: "El Punto Exacto: Agrega gradualmente 2 tazas de harina de maíz precocida (masa) mientras revuelves para evitar grumos."
    },
    {
        id: 3,
        en: "Knead the dough for 2 to 3 minutes until smooth. Let it rest for 5 minutes.",
        es: "Amasa la masa por 2 a 3 minutos hasta que esté suave. Déjala reposar por 5 minutos."
    },
    {
        id: 4,
        en: "Divide the dough into equal portions and shape them into smooth, thick discs.",
        es: "Divide la masa en porciones iguales y dales forma de discos lisos y gruesos."
    },
    {
        id: 5,
        en: "Cook on a hot, greased pan for 5 to 7 minutes on each side until golden and crispy.",
        es: "Cocina en un sartén caliente y engrasado por 5 a 7 minutos de cada lado hasta que estén doradas y crujientes."
    }
]

export function Checklist() {
    const { currentStep, setCurrentStep, language, setIsCompleted } = useStore()
    const { speak, supported } = useVoicePrompt()

    const handleStepComplete = (stepId: number) => {
        if (stepId === 5) {
            setIsCompleted(true)
        } else {
            setCurrentStep(stepId + 1)
        }
    }

    return (
        <div className="w-full max-w-md mx-auto p-4 space-y-4">
            {steps.map((step) => {
                const isActive = currentStep === step.id
                const isDone = currentStep > step.id
                const isLocked = currentStep < step.id

                return (
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{
                            opacity: isLocked ? 0.5 : 1,
                            y: 0,
                            scale: isActive ? 1.02 : 1
                        }}
                        className={`
              relative p-4 rounded-2xl border-2 transition-all duration-300
              ${isActive ? 'bg-white border-terracotta-500 shadow-md' : ''}
              ${isDone ? 'bg-maize-50 border-maize-200 opacity-70' : ''}
              ${isLocked ? 'bg-gray-50 border-gray-200 pointer-events-none' : ''}
            `}
                    >
                        <div className="flex gap-4">
                            <button
                                onClick={() => !isLocked && handleStepComplete(step.id)}
                                disabled={isLocked || (step.id === 2 && isActive)} // Step 2 requires MasaMonitor to complete
                                className={`
                  flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center
                  border-2 transition-colors
                  ${isDone ? 'bg-green-500 border-green-500 text-white' : ''}
                  ${isActive ? 'border-terracotta-500 text-terracotta-500 hover:bg-terracotta-50' : ''}
                  ${isLocked ? 'border-gray-300' : ''}
                `}
                            >
                                {isDone ? <Check className="w-5 h-5" /> : <span className="text-sm font-bold">{step.id}</span>}
                            </button>

                            <div className="flex-1 space-y-3">
                                <p className={`text-[15px] leading-relaxed ${isActive ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
                                    {step[language]}
                                </p>

                                {isActive && supported && (
                                    <button
                                        onClick={() => speak(step[language], language)}
                                        className="flex items-center space-x-2 text-sm text-terracotta-600 hover:text-terracotta-700 font-medium bg-terracotta-50 px-3 py-1.5 rounded-full"
                                    >
                                        <Volume2 className="w-4 h-4" />
                                        <span>{language === 'en' ? 'Listen' : 'Escuchar'}</span>
                                    </button>
                                )}

                                {isActive && step.id === 2 && (
                                    <div className="pt-2">
                                        <MasaMonitor onComplete={() => handleStepComplete(2)} />
                                    </div>
                                )}
                                {isActive && (
                                    <div className="pt-2">
                                        <button
                                            onClick={() => handleStepComplete(step.id)}
                                            className="w-full py-2.5 bg-terracotta-500 text-white font-bold rounded-xl hover:bg-terracotta-600 transition-colors shadow-sm"
                                        >
                                            {language === 'en' ? 'Complete Step' : 'Completar Paso'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )
            })}
        </div>
    )
}
