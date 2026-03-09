import { LanguageToggle } from './LanguageToggle'

export function Header() {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b border-maize-200 bg-maize-50">
            <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-terracotta-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg leading-none mt-[-1px]">A</span>
                </div>
                <h1 className="text-xl font-bold text-terracotta-600 tracking-tight">Antigravity Arepas</h1>
            </div>
            <LanguageToggle />
        </header>
    )
}
