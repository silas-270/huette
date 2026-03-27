import { useCallback } from "react"

// Fires a warm-toned confetti burst.
// Usage: const fireConfetti = useConfetti(); fireConfetti();
export function useConfetti() {
    const fire = useCallback(async () => {
        // Dynamically import so it doesn't bloat the bundle unless needed
        const confetti = (await import("canvas-confetti")).default

        confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ["#C8956C", "#D4AA7D", "#EDE0CC", "#A08060", "#FAF6F0", "#DDD0BC"],
            scalar: 1.1,
        })
    }, [])

    return fire
}