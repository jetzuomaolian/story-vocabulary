import type {LessonItem} from './LessonItem';

export interface  Lesson{
id:number;
title:string;
subtitle:string | null;
image:string | null;
video_url:string | null;
video_link:string | null;
sort_order:string;
is_active:boolean;
items:LessonItem[];
}