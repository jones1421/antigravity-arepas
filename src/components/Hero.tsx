import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Volume2, VolumeX } from 'lucide-react'
import { useStore } from '../store/useStore'

export function Hero({ onStart }: { onStart: () => void }) {
    const { language } = useStore()
    const [isMuted, setIsMuted] = useState(true)

    const content = {
        en: {
            charityHead: "Cooking for a cause.",
            charityBody: "100% of donations go to the Del Carmen Foundation.",
            startBtn: "Start Cooking"
        },
        es: {
            charityHead: "Cocinando por una causa.",
            charityBody: "El 100% de las donaciones van a la Fundación Del Carmen.",
            startBtn: "Empezar a Cocinar"
        }
    }

    const text = content[language]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col items-center p-6 space-y-8"
        >
            <div className="relative w-full max-w-[300px] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-white group">
                <video
                    src="/hero-video.mp4"
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="object-cover w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full backdrop-blur-sm transition-colors"
                >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
            </div>

            <div className="bg-white p-5 rounded-2xl shadow-sm border border-terracotta-100 max-w-[320px] text-center space-y-2">
                <div className="flex justify-center mb-2">
                    <Heart className="w-6 h-6 text-terracotta-500 fill-terracotta-500" />
                </div>
                <h3 className="font-bold text-gray-900 leading-tight">
                    {text.charityHead}
                </h3>
                <p className="text-sm text-gray-600">
                    {text.charityBody}
                </p>
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                className="w-full max-w-[320px] bg-terracotta-500 text-white font-bold text-lg py-4 rounded-full shadow-[0_8px_16px_rgba(221,94,74,0.3)] hover:bg-terracotta-600 hover:shadow-[0_12px_20px_rgba(221,94,74,0.4)] transition-all"
            >
                {text.startBtn}
            </motion.button>
        </motion.div>
    )
}
