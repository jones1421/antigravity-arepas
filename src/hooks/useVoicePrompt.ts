import { useCallback, useEffect, useState } from 'react'

export function useVoicePrompt() {
    const [supported, setSupported] = useState(false)
    const [audioElement, setAudioElement] = useState<HTMLAudioElement | null>(null)

    useEffect(() => {
        // We now support it if either ElevenLabs API key is present OR native speechSynthesis is available
        setSupported(true)

        // Cleanup audio on unmount
        return () => {
            if (audioElement) {
                audioElement.pause()
            }
        }
    }, [audioElement])

    const speak = useCallback(async (text: string, lang: 'en' | 'es') => {
        if (!supported) return

        // Stop any currently playing audio
        if (audioElement) {
            audioElement.pause()
            audioElement.currentTime = 0
        }
        window.speechSynthesis.cancel()

        const apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY
        if (apiKey) {
            try {
                // Using a generic voice ID (e.g., Rachel or similar) from ElevenLabs
                // This ID can be changed to any specific voice ID preferred
                const voiceId = '21m00Tcm4TlvDq8ikWAM' // Rachel voice

                const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
                    method: 'POST',
                    headers: {
                        'Accept': 'audio/mpeg',
                        'Content-Type': 'application/json',
                        'xi-api-key': apiKey
                    },
                    body: JSON.stringify({
                        text,
                        model_id: 'eleven_multilingual_v2',
                        voice_settings: {
                            stability: 0.5,
                            similarity_boost: 0.75
                        }
                    })
                })

                if (!response.ok) {
                    throw new Error('ElevenLabs API request failed')
                }

                const blob = await response.blob()
                const url = URL.createObjectURL(blob)
                const audio = new Audio(url)

                setAudioElement(audio)
                audio.play()

                // Cleanup URL after playing
                audio.onended = () => {
                    URL.revokeObjectURL(url)
                }
                return
            } catch (error) {
                console.error('ElevenLabs Error, falling back to browser TTS:', error)
                // Fallback to native speech synthesis
            }
        }

        // Native Browser Voice Synthesis (Fallback)
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = lang === 'en' ? 'en-US' : 'es-ES'

        const voices = window.speechSynthesis.getVoices()
        const voice = voices.find(v => v.lang.startsWith(lang))
        if (voice) {
            utterance.voice = voice
        }

        utterance.rate = 0.9
        utterance.pitch = 1.1

        window.speechSynthesis.speak(utterance)
    }, [supported, audioElement])

    return { speak, supported }
}
