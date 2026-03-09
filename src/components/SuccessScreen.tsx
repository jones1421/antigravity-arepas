import { motion } from 'framer-motion'
import { Heart, PartyPopper } from 'lucide-react'
import { useStore } from '../store/useStore'

export function SuccessScreen() {
    const { language, isCompleted } = useStore()
    const donationUrl = import.meta.env.VITE_STRIPE_DONATION_URL || 'https://buy.stripe.com/test'

    if (!isCompleted) return null

    const content = {
        en: {
            congrats: "Perfect Arepas!",
            subtitle: "You've mastered the art of the Arepa. Now, let's share the warmth.",
            donateBtn: "Donate $5 to Del Carmen",
            secure: "Secure donation via Stripe"
        },
        es: {
            congrats: "¡Arepas Perfectas!",
            subtitle: "Has dominado el arte de la Arepa. Ahora, compartamos el calor.",
            donateBtn: "Donar $5 a Del Carmen",
            secure: "Donación segura por Stripe"
        }
    }

    const text = content[language]

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-terracotta-500/95 backdrop-blur-sm"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ delay: 0.2, type: "spring", bounce: 0.5 }}
                className="w-full max-w-sm bg-white rounded-3xl p-8 shadow-2xl space-y-8 text-center"
            >
                <motion.div
                    animate={{ rotate: [0, -10, 10, -10, 10, 0] }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="w-20 h-20 bg-maize-100 rounded-full flex items-center justify-center mx-auto"
                >
                    <PartyPopper className="w-10 h-10 text-maize-500" />
                </motion.div>

                <div className="space-y-3">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">
                        {text.congrats}
                    </h2>
                    <p className="text-gray-600 font-medium">
                        {text.subtitle}
                    </p>
                </div>

                <div className="pt-4 space-y-4">
                    <motion.a
                        href={donationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center space-x-2 w-full bg-[#635BFF] text-white font-bold py-4 rounded-xl shadow-[0_8px_16px_rgba(99,91,255,0.3)] hover:bg-[#5851df] transition-colors"
                    >
                        <Heart className="w-5 h-5 fill-white" />
                        <span>{text.donateBtn}</span>
                    </motion.a>

                    <p className="text-xs text-gray-400 font-medium">{text.secure}</p>
                </div>
            </motion.div>
        </motion.div>
    )
}
