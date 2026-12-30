export interface LessonListItem {
    id: number;
    title: string;
    video_link:string | null;
    subtitle: string | null;
    image: string | null;
    sort_order: number;
    is_active: boolean;
}