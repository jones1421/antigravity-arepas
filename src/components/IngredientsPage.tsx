import { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, ArrowRight } from 'lucide-react'
import { useStore } from '../store/useStore'

interface Ingredient {
    id: string
    en: string
    es: string
    image: string
    amount_en: string
    amount_es: string
}

const ingredients: Ingredient[] = [
    {
        id: 'masa',
        en: 'Precooked Cornmeal',
        es: 'Harina de Maíz Precocida',
        amount_en: '2 Cups',
        amount_es: '2 Tazas',
        image: '/masa.png'
    },
    {
        id: 'water',
        en: 'Warm Water',
        es: 'Agua Tibia',
        amount_en: '2 ½ Cups',
        amount_es: '2 ½ Tazas',
        image: '/water.png'
    },
    {
        id: 'salt',
        en: 'Salt',
        es: 'Sal',
        amount_en: '1 Teaspoon',
        amount_es: '1 Cucharadita',
        image: '/salt.png'
    },
    {
        id: 'oil',
        en: 'Oil or Butter',
        es: 'Aceite o Mantequilla',
        amount_en: 'For cooking',
        amount_es: 'Para cocinar',
        image: '/oil.png'
    }
]

const optionalIngredients: Ingredient[] = [
    {
        id: 'chicken',
        en: 'Shredded Chicken',
        es: 'Pollo Desmechado',
        amount_en: '1 Cup',
        amount_es: '1 Taza',
        image: '/chicken.png'
    },
    {
        id: 'avocado',
        en: 'Avocado',
        es: 'Aguacate',
        amount_en: '1 Ripe',
        amount_es: '1 Maduro',
        image: '/avocado.png'
    },
    {
        id: 'mayo',
        en: 'Mayonnaise',
        es: 'Mayonesa',
        amount_en: '2 Tbsp',
        amount_es: '2 Cucharadas',
        image: '/mayo.png'
    },
    {
        id: 'cilantro',
        en: 'Fresh Cilantro',
        es: 'Cilantro Fresco',
        amount_en: 'A handful',
        amount_es: 'Un puñado',
        image: '/cilantro.png'
    }
]

export function IngredientsPage({ onReady }: { onReady: () => void }) {
    const { language } = useStore()
    const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())

    const toggleItem = (id: string) => {
        const newChecked = new Set(checkedItems)
        if (newChecked.has(id)) {
            newChecked.delete(id)
        } else {
            newChecked.add(id)
        }
        setCheckedItems(newChecked)
    }

    // Only essential ingredients block the "Let's Cook" button
    const allEssentialChecked = ingredients.every(item => checkedItems.has(item.id))

    const text = {
        en: {
            title: "What You'll Need",
            subtitle: "Check off the ingredients as you gather them.",
            optionalTitle: "Optional: Reina Pepiada Filling",
            optionalSubtitle: "For the classic Venezuelan avocado-chicken salad.",
            start: "Let's Cook!"
        },
        es: {
            title: "Lo Que Necesitarás",
            subtitle: "Marca los ingredientes a medida que los reúnas.",
            optionalTitle: "Opcional: Relleno Reina Pepiada",
            optionalSubtitle: "Para la clásica ensalada venezolana de pollo y aguacate.",
            start: "¡A Cocinar!"
        }
    }[language]

    const renderIngredient = (item: Ingredient) => {
        const isChecked = checkedItems.has(item.id)

        return (
            <motion.div
                key={item.id}
                whileTap={{ scale: 0.98 }}
                onClick={() => toggleItem(item.id)}
                className={`
                    flex items-center p-3 rounded-2xl border-2 cursor-pointer transition-all duration-300
                    ${isChecked ? 'bg-green-50 border-green-500 shadow-sm' : 'bg-white border-maize-200 hover:border-terracotta-300'}
                `}
            >
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 shadow-sm">
                    <img src={item.image} alt={item[language]} className="w-full h-full object-cover" />
                </div>

                <div className="ml-4 flex-1">
                    <h3 className={`font-bold text-lg ${isChecked ? 'text-gray-900' : 'text-gray-800'}`}>
                        {item[language]}
                    </h3>
                    <p className="text-gray-500 text-sm font-medium">
                        {language === 'en' ? item.amount_en : item.amount_es}
                    </p>
                </div>

                <div className={`
                    w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors
                    ${isChecked ? 'bg-green-500 border-green-500' : 'border-gray-300'}
                `}>
                    {isChecked && <Check className="w-5 h-5 text-white" />}
                </div>
            </motion.div>
        )
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-4 max-w-md mx-auto space-y-6"
        >
            <div className="text-center space-y-2 mb-6">
                <h2 className="text-2xl font-black text-gray-900">{text.title}</h2>
                <p className="text-gray-600 font-medium">{text.subtitle}</p>
            </div>

            <div className="space-y-3">
                {ingredients.map(renderIngredient)}
            </div>

            <div className="pt-6 border-t border-maize-200">
                <div className="text-center space-y-2 mb-4">
                    <h3 className="text-xl font-bold text-gray-800">{text.optionalTitle}</h3>
                    <p className="text-sm text-gray-500 font-medium">{text.optionalSubtitle}</p>
                </div>
                <div className="space-y-3">
                    {optionalIngredients.map(renderIngredient)}
                </div>
            </div>

            <motion.div
                className="pt-4"
                initial={false}
                animate={{ opacity: allEssentialChecked ? 1 : 0.5 }}
            >
                <button
                    disabled={!allEssentialChecked}
                    onClick={onReady}
                    className={`
            w-full flex items-center justify-center space-x-2 py-4 rounded-xl font-bold text-lg transition-all
            ${allEssentialChecked
                            ? 'bg-terracotta-500 text-white shadow-[0_8px_16px_rgba(221,94,74,0.3)] hover:bg-terracotta-600 hover:shadow-[0_12px_20px_rgba(221,94,74,0.4)] cursor-pointer'
                            : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
          `}
                >
                    <span>{text.start}</span>
                    <ArrowRight className="w-5 h-5" />
                </button>
            </motion.div>
        </motion.div>
    )
}
