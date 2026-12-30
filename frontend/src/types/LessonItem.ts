type ContentItemType = "word" | "sentence";

export interface  LessonItem{
id:number;
lesson_id:number;
text:string;
type:ContentItemType;
ipa:string | null;
pos:string | null;
summary:string | null;
detail:string | null;
image:string | null;
sort_order:string;
is_active:boolean;
}
                