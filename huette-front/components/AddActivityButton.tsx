import { Plus } from "lucide-react"

interface AddActivityButtonProps {
    onClick: () => void
}

const AddActivityButton: React.FC<AddActivityButtonProps> = ({ onClick }) => {
    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 px-[18px] py-[10px] rounded-2xl font-sans
        bg-[var(--activity-bg)]
        border border-[var(--activity-border)]
        shadow-[0_2px_12px_rgba(139,100,60,0.08)]
        hover:bg-[var(--activity-accent-subtle)]
        hover:shadow-[0_4px_20px_rgba(139,100,60,0.14)]
        text-[14px] font-medium text-[var(--activity-text-label)]
        transition-all duration-200"
        >
            <Plus className="size-4 text-[var(--activity-accent)]" strokeWidth={2.5} />
            Eintrag hinzufügen
        </button>
    )
}

export default AddActivityButton