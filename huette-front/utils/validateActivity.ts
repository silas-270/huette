import { WorkActivity } from "@/types/activities"

// Define the shape of our validation response
export type ValidationResult =
    | { success: true; data: WorkActivity }
    | { success: false; errors: { field: keyof WorkActivity; message: string }[] };

export const validateAndFormatActivity = (values: Partial<WorkActivity>): ValidationResult => {
    const errors: { field: keyof WorkActivity; message: string }[] = [];
    let formattedDate = values.date;
    let formattedDuration = values.duration;

    // --- 1. DATE VALIDATION ---
    if (!values.date?.trim()) {
        errors.push({ field: "date", message: "Bitte gib ein Datum ein." });
    } else {
        const dateRegex = /^(\d{1,2})\.(\d{1,2})\.(\d{2}|\d{4})$/;
        const match = values.date.trim().match(dateRegex);

        if (!match) {
            errors.push({ field: "date", message: "Datum muss im Format DD.MM.YYYY sein." });
        } else {
            let [_, day, month, year] = match;

            if (parseInt(day) < 1 || parseInt(day) > 31) {
                errors.push({ field: "date", message: "Ungültiger Tag im Datum." });
            } else if (parseInt(month) < 1 || parseInt(month) > 12) {
                errors.push({ field: "date", message: "Ungültiger Monat im Datum." });
            } else {
                day = day.padStart(2, '0');
                month = month.padStart(2, '0');
                year = year.length === 2 ? `20${year}` : year;
                formattedDate = `${day}.${month}.${year}`;
            }
        }
    }

    // --- 2. DURATION VALIDATION ---
    if (!values.duration?.trim()) {
        errors.push({ field: "duration", message: "Bitte gib eine Dauer ein." });
    } else {
        const timeRegex = /^(\d{1,2}):(\d{2})$/;
        const match = String(values.duration).trim().match(timeRegex);

        if (!match) {
            errors.push({ field: "duration", message: "Dauer muss im Format HH:MM sein." });
        } else {
            let [_, hours, minutes] = match;

            if (parseInt(minutes) >= 60) {
                errors.push({ field: "duration", message: "Minuten dürfen nicht größer als 59 sein." });
            } else {
                hours = hours.padStart(2, '0');
                formattedDuration = `${hours}:${minutes}`;
            }
        }
    }

    // --- 3. RETURN RESULT ---
    if (errors.length > 0) {
        return { success: false, errors };
    }

    return {
        success: true,
        data: {
            description: values.description || "",
            helper: values.helper || [],
            date: formattedDate || "",
            duration: formattedDuration || "",
            id: values.id
        }
    };
};