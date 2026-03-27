"use client"

import { WorkActivity } from "@/types/activities"
import { Trophy } from "lucide-react"

interface LeaderboardProps {
    activities: WorkActivity[]
}

interface HelperStat {
    name: string
    hours: number
}

const medals = ["🥇", "🥈", "🥉"]

const Leaderboard: React.FC<LeaderboardProps> = ({ activities }) => {
    // Tally hours per helper across all activities
    const tally: Record<string, number> = {}

    for (const activity of activities) {
        const hours = parseFloat(String(activity.duration)) || 0
        for (const helper of activity.helper || []) {
            const name = helper.trim()
            if (!name) continue
            tally[name] = (tally[name] || 0) + hours
        }
    }

    const ranked: HelperStat[] = Object.entries(tally)
        .map(([name, hours]) => ({ name, hours }))
        .sort((a, b) => b.hours - a.hours)
        .slice(0, 3)

    if (ranked.length === 0) return null

    const maxHours = ranked[0].hours

    return (
        <div
            className="rounded-2xl p-5 mb-6
                bg-[var(--activity-bg)]
                border border-[var(--activity-border)]
                shadow-[0_2px_12px_rgba(139,100,60,0.08)]"
            style={{ fontFamily: "Georgia, serif" }}
        >
            {/* Header */}
            <div className="flex items-center gap-2 mb-4">
                <Trophy className="size-4 text-[var(--activity-accent)]" />
                <span className="font-sans text-[11px] uppercase tracking-widest text-[var(--activity-text-muted)]">
                    Rangliste
                </span>
            </div>

            <div className="flex flex-col gap-3">
                {ranked.map((entry, i) => {
                    const pct = Math.round((entry.hours / maxHours) * 100)
                    return (
                        <div key={entry.name}>
                            {/* Name row */}
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-[15px]">{medals[i] ?? `#${i + 1}`}</span>
                                    <span className="font-sans text-[14px] text-[var(--activity-text-secondary)]">
                                        {entry.name}
                                    </span>
                                </div>
                                <span className="font-sans text-[13px] font-medium text-[var(--activity-text-label)]">
                                    {entry.hours % 1 === 0 ? entry.hours : entry.hours.toFixed(1)}h
                                </span>
                            </div>

                            {/* Progress bar */}
                            <div className="h-1.5 rounded-full bg-[var(--activity-accent-subtle)] overflow-hidden">
                                <div
                                    className="h-full rounded-full transition-all duration-700"
                                    style={{
                                        width: `${pct}%`,
                                        background: i === 0
                                            ? "linear-gradient(to right, var(--activity-accent), var(--activity-accent-mid))"
                                            : "var(--activity-accent-border)"
                                    }}
                                />
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default Leaderboard