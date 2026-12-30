import type { Lesson } from "@/types/Lesson";
import type { PaginatedResponse } from "@/types/PaginatedResponse";
import type { LessonListItem } from "@/types/LessonListItem.ts";

import apiClient from "@/api/Client";


export async function getHomeLessons(page: number = 1): Promise<PaginatedResponse<LessonListItem>> {
    const response = await apiClient.get<PaginatedResponse<LessonListItem>>('home-lessons', {
        params: { page }
    });
    return response.data;
}

export async function getLessons(page: number = 1): Promise<PaginatedResponse<Lesson>> {
    const response = await apiClient.get<PaginatedResponse<Lesson>>('lessons', {
        params: { page }
    });

    return response.data;
}

export async function getLessonDetail(id: number): Promise<Lesson> {
    const response = await apiClient.get<Lesson>(`lesson/${id}`);
    return response.data;
}