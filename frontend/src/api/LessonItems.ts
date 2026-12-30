
                    import type {LessonItem} from "@/types/LessonItem.ts";
                    import apiClient from "@/api/Client.ts";
                    export async function getLessonItems(): Promise<LessonItem[]> {
                    const response=await apiClient.get<LessonItem[]>('lesson-items')
                    return response.data;
                    }
                