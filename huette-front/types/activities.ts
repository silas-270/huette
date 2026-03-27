export type WorkActivity = {
    date: string,      // DD.MM.YYYY
    duration: string,  // HH:MM
    helper: string[],  // Name1, Name2, Name3, ...
    description: string,
    id?: number
}