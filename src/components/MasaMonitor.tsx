import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Plus, Minus, CheckCircle2 } from 'lucide-react'
import { useStore } from '../store/useStore'

export function MasaMonitor({ onComplete }: { onComplete: () => void }) {
    const { language, masaRatio, setMasaRatio } = useStore()

    const sweetSpot = { water: 2.5, masa: 2.0 }
    const isPerfect = masaRatio.water === sweetSpot.water && masaRatio.masa === sweetSpot.masa

    const handleUpdate = (type: 'water' | 'masa', inc: number) => {
        if (isPerfect) return; // lock when perfect

        setMasaRatio({
            ...masaRatio,
            [type]: Math.max(0, parseFloat((masaRatio[type] + inc).toFixed(1)))
        })
    }

    // Trigger completion when perfect
    useEffect(() => {
        if (isPerfect) {
            const timer = setTimeout(onComplete, 1500)
            return () => clearTimeout(timer)
        }
    }, [isPerfect, onComplete])

    const content = {
        en: {
            water: "Warm Water",
            masa: "Cornmeal (Masa)",
            cups: "cups",
            perfect: "Perfect Ratio!",
            hint: "Target: 2.5 cups water, 2.0 cups masa"
        },
        es: {
            water: "Agua Tibia",
            masa: "Harina de Maíz",
            cups: "tazas",
            perfect: "¡Proporción Perfecta!",
            hint: "Objetivo: 2.5 tazas agua, 2.0 tazas masa"
        }
    }

    const text = content[language]

    return (
        <div className={`p-4 rounded-xl border-2 transition-colors duration-500 ${isPerfect ? 'bg-green-50 border-green-400' : 'bg-white border-maize-200'}`}>
            <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-gray-800">Live Masa Monitor</h4>
                {isPerfect && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="flex items-center text-green-600 font-bold"
                    >
                        <CheckCircle2 className="w-5 h-5 mr-1" />
                        <span className="text-sm">{text.perfect}</span>
                    </motion.div>
                )}
            </div>

            <div className="space-y-4">
                {/* Water Control */}
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <span className="text-sm font-medium text-blue-600">{text.water}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => handleUpdate('water', -0.5)}
                            className="p-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                            disabled={isPerfect}
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-16 text-center font-bold text-lg">{masaRatio.water}</span>
                        <button
                            onClick={() => handleUpdate('water', 0.5)}
                            className="p-1 rounded-full bg-blue-100 text-blue-600 hover:bg-blue-200"
                            disabled={isPerfect}
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Masa Control */}
                <div className="flex items-center justify-between">
                    <div className="flex-1">
                        <span className="text-sm font-medium text-maize-600">{text.masa}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                        <button
                            onClick={() => handleUpdate('masa', -0.5)}
                            className="p-1 rounded-full bg-maize-100 text-maize-600 hover:bg-maize-200"
                            disabled={isPerfect}
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-16 text-center font-bold text-lg">{masaRatio.masa}</span>
                        <button
                            onClick={() => handleUpdate('masa', 0.5)}
                            className="p-1 rounded-full bg-maize-100 text-maize-600 hover:bg-maize-200"
                            disabled={isPerfect}
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {!isPerfect && (
                <p className="text-xs text-center text-gray-500 mt-4 font-medium italic">
                    {text.hint}
                </p>
            )}
        </div>
    )
}
