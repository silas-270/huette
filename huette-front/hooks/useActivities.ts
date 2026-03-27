import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { WorkActivity } from '@/types/activities';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
const ENDPOINT = `${API_BASE_URL}/api/v1/entries`;

export function useActivities() {
    const queryClient = useQueryClient();

    // --- 1. GET: Fetch exactly as-is ---
    const { data: activities = [], isLoading, isError } = useQuery({
        queryKey: ['activities'],
        queryFn: async (): Promise<WorkActivity[]> => {
            const res = await fetch(ENDPOINT);
            if (!res.ok) throw new Error('Failed to fetch activities');
            return res.json(); // <-- No more mapping! The DB sends exactly what we need.
        },
    });

    // --- 2. POST: Create new entry ---
    const createActivity = useMutation({
        mutationFn: async (newActivity: WorkActivity) => {
            const res = await fetch(ENDPOINT, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newActivity), // <-- Send directly!
            });
            if (!res.ok) throw new Error('Failed to create');
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['activities'] });
        },
    });

    // --- 3. PUT: Update existing entry ---
    const updateActivity = useMutation({
        mutationFn: async (updatedActivity: WorkActivity) => {
            if (!updatedActivity.id) throw new Error("Cannot update an activity without an ID");

            const res = await fetch(`${ENDPOINT}/${updatedActivity.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedActivity), // <-- Send directly!
            });
            if (!res.ok) throw new Error('Failed to update');
            return res.json();
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['activities'] });
        },
    });

    // --- 4. DELETE: Remove entry ---
    const deleteActivity = useMutation({
        mutationFn: async (id: number) => {
            const res = await fetch(`${ENDPOINT}/${id}`, { method: 'DELETE' });
            if (!res.ok) throw new Error('Failed to delete');
            return true;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['activities'] });
        },
    });

    return {
        activities,
        isLoading,
        isError,
        createActivity: createActivity.mutateAsync,
        updateActivity: updateActivity.mutateAsync,
        deleteActivity: deleteActivity.mutateAsync,
    };
}