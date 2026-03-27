import { X, Check } from "lucide-react"
import { WorkActivity } from "@/types/activities"

interface ActivityModalProps {
    values: WorkActivity
    helperInput: string
    onFieldChange: (field: keyof WorkActivity, value: any) => void
    onHelperInputChange: (value: string) => void
    onHelperAdd: () => void
    onHelperRemove: (index: number) => void
    onSave: () => void
    onClose: () => void
    errors: string[]
    onDelete?: () => void
}

const inputClass = `
  w-full px-[10px] py-2 rounded-[10px] font-sans text-[13px]
  bg-[#FDF9F4] border border-[var(--activity-border)]
  text-[var(--activity-text-primary)]
  focus:outline-none focus:border-[var(--activity-accent-border)]
  transition-colors
`

const labelClass = `
  block font-sans text-[11px] uppercase tracking-[0.1em]
  text-[var(--activity-text-muted)] mb-[5px]
`

const ActivityModal: React.FC<ActivityModalProps> = ({
    values,
    helperInput,
    errors,
    onFieldChange,
    onHelperInputChange,
    onHelperAdd,
    onHelperRemove,
    onSave,
    onClose,
    onDelete
}) => {
    const isEditing = !!values.id

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[rgba(90,60,30,0.25)]">
            <div
                className="relative w-full max-w-[440px] p-6 rounded-[20px]
          bg-[var(--activity-bg)] border border-[var(--activity-border)]
          shadow-[0_8px_40px_rgba(139,100,60,0.18)]"
                style={{ fontFamily: "Georgia, serif" }}
            >
                {/* Accent line */}
                <div
                    className="absolute top-0 left-5 right-5 h-[2px] rounded-b-full opacity-70"
                    style={{ background: `linear-gradient(to right, var(--activity-accent), var(--activity-accent-mid), var(--activity-accent))` }}
                />

                {/* Header */}
                <div className="flex items-start justify-between mt-1 mb-5">
                    <div>
                        <p className="font-sans text-[10px] uppercase tracking-[0.12em] text-[var(--activity-text-muted)] mb-0.5">
                            Eintrag
                        </p>
                        <h2 className="font-serif text-[20px] font-normal text-[var(--activity-text-primary)] m-0">
                            {isEditing ? "Aktivität bearbeiten" : "Neue Aktivität"}
                        </h2>
                    </div>
                    <button onClick={onClose} className="
            flex items-center justify-center size-[30px] rounded-full mt-1
            bg-transparent border border-[var(--activity-accent-border-btn)]
            text-[var(--activity-text-muted)]
            hover:bg-[var(--activity-accent-subtle)]
            hover:text-[var(--activity-text-label)]
            transition-colors
          ">
                        <X className="size-3.5" />
                    </button>
                </div>

                {/* Date + Duration */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <div>
                        <label className={labelClass}>Datum</label>
                        <input
                            type="text"
                            placeholder="DD.MM.YYYY"
                            value={values.date ?? ""}
                            onChange={e => onFieldChange("date", e.target.value)}
                            className={`${inputClass} ${errors.includes("date") ? "!border-red-500 bg-red-50" : ""}`}
                        />
                    </div>
                    <div>
                        <label className={labelClass}>Dauer (h)</label>
                        <input
                            type="text"
                            placeholder="HH:MM"
                            value={values.duration ?? ""}
                            onChange={e => onFieldChange("duration", e.target.value)}
                            className={`${inputClass} ${errors.includes("duration") ? "!border-red-500 bg-red-50" : ""}`} />
                    </div>
                </div>

                {/* Helpers */}
                <div className="mb-3">
                    <label className={labelClass}>Helfer</label>
                    <div className="
            flex flex-wrap gap-1.5 px-[10px] py-2 min-h-[40px]
            rounded-[10px] border border-[var(--activity-border)]
            bg-[#FDF9F4]
          ">
                        {(values.helper ?? []).map((h, i) => (
                            <span key={i} className="
                flex items-center gap-1 font-sans text-[12px]
                px-2.5 py-0.5 rounded-full
                bg-[var(--activity-accent-subtle)]
                text-[var(--activity-text-label)]
              ">
                                {h}
                                <button onClick={() => onHelperRemove(i)} className="leading-none text-[var(--activity-accent)] hover:opacity-70">
                                    <X className="size-2.5" />
                                </button>
                            </span>
                        ))}
                        <input
                            type="text"
                            value={helperInput}
                            placeholder="+ Name"
                            onChange={e => onHelperInputChange(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && onHelperAdd()}
                            onBlur={() => helperInput.trim() && onHelperAdd()}
                            className="
                border-none bg-transparent font-sans text-[12px]
                text-[var(--activity-text-label)] outline-none
                placeholder:text-[var(--activity-text-muted)]
                min-w-[60px] flex-1
              "
                        />
                    </div>
                </div>

                {/* Description */}
                <div className="mb-5">
                    <label className={labelClass}>Beschreibung</label>
                    <textarea
                        rows={3}
                        value={values.description ?? ""}
                        onChange={e => onFieldChange("description", e.target.value)}
                        className={`${inputClass} resize-y leading-relaxed`}
                    />
                </div>

                {/* Divider */}
                <div className="border-t border-dashed border-[var(--activity-accent-border)] mb-5" />

                {/* Actions */}
                <div className="flex flex-nowrap overflow-x-auto justify-end gap-2">
                    {isEditing && (
                        <button onClick={onDelete} className="
            px-[18px] py-[9px] rounded-full font-sans text-[13px] font-medium
            bg-transparent border border-[var(--activity-accent-border-btn)]
            text-red-500
            hover:bg-[var(--activity-accent-subtle)]
            hover:text-red-700
            transition-colors
          ">
                            Löschen
                        </button>
                    )}
                    <button onClick={onClose} className="
            px-[18px] py-[9px] rounded-full font-sans text-[13px] font-medium
            bg-transparent border border-[var(--activity-accent-border-btn)]
            text-[var(--activity-text-muted)]
            hover:bg-[var(--activity-accent-subtle)]
            hover:text-[var(--activity-text-label)]
            transition-colors
          ">
                        Abbrechen
                    </button>
                    <button onClick={onSave} className="
            flex items-center gap-1.5 px-[18px] py-[9px] rounded-full
            font-sans text-[13px] font-medium
            bg-[var(--activity-accent-subtle)]
            border border-[var(--activity-accent-border)]
            text-[var(--activity-text-label)]
            hover:bg-[var(--activity-accent-border)]
            transition-colors
          ">
                        <Check className="size-3.5 text-[var(--activity-accent)]" strokeWidth={2.5} />
                        Speichern
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ActivityModal