"use client"

import { useActivities } from "@/hooks/useActivities";
import { WorkActivity } from "@/types/activities"
import AddActivityButton from "./AddActivityButton";
import ActivityCard from "./ActivityCard"
import Leaderboard from "./Leaderboard";
import { useState } from "react";
import ActivityModal from "./ActivityModal";
import { validateAndFormatActivity } from "@/utils/validateActivity";
import { useConfetti } from "@/hooks/useConfetti";

const ActivitiesList: React.FC = () => {
    const { activities, isLoading, createActivity, updateActivity, deleteActivity } = useActivities();
    const fireConfetti = useConfetti();

    // 1. State for modal visibility and form data
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalValues, setModalValues] = useState<WorkActivity>({ date: "", duration: "", helper: [], description: "" });
    const [helperInput, setHelperInput] = useState("");
    const [errors, setErrors] = useState<string[]>([]);

    // 2. Handlers for modal actions
    const handleOpenModal = () => {
        setModalValues({ date: "", duration: "", helper: [], description: "" });
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setModalValues({ date: "", duration: "", helper: [], description: "" });
        setHelperInput("");
    };

    const handleFieldChange = (field: keyof WorkActivity, value: any) => {
        setModalValues((prev) => ({ ...prev, [field]: value }));
    };

    const handleEditClick = (activity: WorkActivity) => {
        setModalValues(activity);
        setErrors([]);
        setIsModalOpen(true);
    };

    const handleHelperAdd = () => {
        if (!helperInput.trim()) return;
        setModalValues((prev) => ({
            ...prev,
            helper: [...(prev.helper || []), helperInput.trim()],
        }));
        setHelperInput("");
    };

    const handleHelperRemove = (index: number) => {
        setModalValues((prev) => ({
            ...prev,
            helper: (prev.helper || []).filter((_, i) => i !== index),
        }));
    };

    const handleSave = async () => {
        const result = validateAndFormatActivity(modalValues);

        if (!result.success) {
            setErrors(result.errors.map(e => e.field as string));
            return;
        }

        const validData = result.data;

        try {
            if (validData.id) {
                await updateActivity(validData);
            } else {
                await createActivity(validData);
                fireConfetti(); // 🎉 only on new entries, not edits
            }

            setErrors([]);
            handleCloseModal();
        } catch (error) {
            console.error("Failed to save:", error);
        }
    };

    const handleDelete = async () => {
        const idToDelete = modalValues.id;
        if (!idToDelete) return;

        handleCloseModal();

        try {
            await deleteActivity(idToDelete);
        } catch (error) {
            console.error("Delete failed:", error);
        }
    };

    if (isLoading) return <div>Lade Aktivitäten...</div>;

    return (
        <>
            <Leaderboard activities={activities} />

            <AddActivityButton onClick={handleOpenModal} />

            <div className="flex flex-col gap-4 mt-4">
                {activities.map((item) => (
                    <ActivityCard
                        key={item.id}
                        activity={item}
                        onEdit={() => handleEditClick(item)}
                    />
                ))}
            </div>

            {isModalOpen && (
                <ActivityModal
                    values={modalValues}
                    helperInput={helperInput}
                    onFieldChange={handleFieldChange}
                    onHelperInputChange={setHelperInput}
                    onHelperAdd={handleHelperAdd}
                    onHelperRemove={handleHelperRemove}
                    onSave={handleSave}
                    onClose={handleCloseModal}
                    errors={errors}
                    onDelete={handleDelete}
                />
            )}
        </>
    )
}

export default ActivitiesList