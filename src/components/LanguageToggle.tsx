import { useStore } from '../store/useStore'

export function LanguageToggle() {
    const { language, setLanguage } = useStore()

    return (
        <button
            onClick={() => setLanguage(language === 'en' ? 'es' : 'en')}
            className="flex items-center space-x-1 px-3 py-1.5 rounded-full bg-maize-200 hover:bg-maize-300 transition-colors text-sm font-medium text-maize-600 focus:outline-none focus:ring-2 focus:ring-maize-400 focus:ring-offset-2"
            aria-label="Toggle language"
        >
            <span className={language === 'en' ? 'font-bold' : 'opacity-70'}>EN</span>
            <span className="opacity-50">/</span>
            <span className={language === 'es' ? 'font-bold' : 'opacity-70'}>ES</span>
        </button>
    )
}
