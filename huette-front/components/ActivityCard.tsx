"use client"
import { useState } from "react"
import { SquarePen, ChevronDown, Clock, Users } from "lucide-react"
import { WorkActivity } from "@/types/activities"

interface ActivityCardProps {
    activity: WorkActivity;
    onEdit: () => void;
}

const ActivityCard: React.FC<ActivityCardProps> = ({ activity, onEdit }) => {
    const { date, duration, helper, description } = activity
    const [isExpanded, setIsExpanded] = useState(false)

    const iconBtn = `
    flex items-center justify-center size-7 rounded-full
    bg-transparent transition-colors
    border border-[var(--activity-accent-border-btn)]
    text-[var(--activity-text-muted)]
    hover:bg-[var(--activity-accent-subtle)]
    hover:text-[var(--activity-text-label)]
  `

    return (
        <div className="relative p-4 rounded-2xl
      bg-[var(--activity-bg)]
      border border-[var(--activity-border)]
      shadow-[0_2px_12px_rgba(139,100,60,0.08)]
      hover:shadow-[0_4px_20px_rgba(139,100,60,0.14)]
      transition-shadow"
            style={{ fontFamily: "Georgia, serif" }}
        >
            {/* Accent line */}
            <div className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full opacity-70"
                style={{ background: `linear-gradient(to right, var(--activity-accent), var(--activity-accent-mid), var(--activity-accent))` }}
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-2 mt-1">
                <div className="flex flex-col">
                    <span className="font-sans text-[11px] uppercase tracking-widest text-[var(--activity-text-muted)]">
                        Arbeitseinsatz
                    </span>
                    <span className="text-[22px] font-normal leading-tight text-[var(--activity-text-primary)]">
                        {date}
                    </span>
                </div>

                <div className="flex items-center gap-2 mt-1">
                    {/* Duration pill */}
                    <div className="flex items-center gap-1 px-2.5 py-1 rounded-full
            bg-[var(--activity-accent-subtle)]
            border border-[var(--activity-accent-border)]"
                    >
                        <Clock className="size-3 text-[var(--activity-accent)]" />
                        <span className="font-sans text-[13px] font-medium text-[var(--activity-text-label)]">
                            {duration}h
                        </span>
                    </div>

                    <button onClick={onEdit} className={iconBtn}><SquarePen className="size-3.5" /></button>
                    <button onClick={() => setIsExpanded(!isExpanded)} className={iconBtn}>
                        <ChevronDown className={`size-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
                    </button>
                </div>
            </div>

            {/* Helpers */}
            <div className="flex items-center gap-1.5 mt-3 flex-wrap">
                <Users className="size-3.5 shrink-0 text-[var(--activity-accent)]" />
                <span className="font-sans text-[12px] uppercase tracking-wider text-[var(--activity-text-muted)] mr-0.5">
                    Helfer
                </span>
                {helper.map((h, i) => (
                    <span key={i} className="font-sans text-[12px] px-2 py-0.5 rounded-full
            bg-[var(--activity-accent-subtle)]
            text-[var(--activity-text-label)]"
                    >
                        {h}
                    </span>
                ))}
            </div>

            {/* Divider */}
            <div className="my-3 border-t border-dashed border-[var(--activity-accent-border)]" />

            {/* Description */}
            <p className={`font-sans text-[14px] leading-relaxed text-[var(--activity-text-secondary)] transition-all duration-300 ${isExpanded ? "" : "line-clamp-2"}`}>
                {description}
            </p>
        </div>
    )
}

export default ActivityCard