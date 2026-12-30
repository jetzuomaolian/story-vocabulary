import React, {useEffect,useState } from "react";
import { useNavigate } from 'react-router-dom';


import type { LessonListItem } from "@/types/LessonListItem.ts";

import {getHomeLessons} from "@/api/Lessons.ts";

export default function CourseIndexHome(): React.JSX.Element{

    const navigate = useNavigate();
    const [lastPage, setLastPage] = useState(1);

    const [currentPage, setCurrentPage] = useState(() => {
        const params = new URLSearchParams(window.location.search);
        return Number(params.get("page")) || 1;
    });
    const [lessons, setLessons] = useState<LessonListItem[]>([]);
    const [perPage, setPerPage] = useState<number>(20);
    const [total, setTotal] = useState<number>(0);

    /*const loadLesson = async (page: number) => {
        return  await getHomeLessons(page);
    };*/

    const loadLesson = (page: number) => getHomeLessons(page);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);

        const params = new URLSearchParams(window.location.search);
        params.set("page", String(page));

        window.history.pushState(
            {},
            "",
            `${window.location.pathname}?${params.toString()}`
        );
    };

    useEffect(() => {
        loadLesson(currentPage).then((result) => {
            setLessons(result.data);
            setLastPage(result.last_page);
            setPerPage(result.per_page);
            setTotal(result.total);
        });
    }, [currentPage]);

    /*useEffect(() => {
        loadLesson(currentPage).then((result) => {
            setLessons(result.data);
            setCurrentPage(result.current_page);
            setLastPage(result.last_page);
            setPerPage(result.per_page);
            setTotal(result.total);
        });
    }, [currentPage]);*/




 return (
        <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
            {/* 主体内容 */}
            <main className="flex-1 w-full max-w-7xl mx-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
                {/* 顶部标题栏 */}
                <header className="bg-light-primary text-light-on-primary rounded-md px-gutter-lg py-gutter-md flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-gutter-xs">
                        <h1 className="font-headline text-headline-lg text-light-on-primary text-balance">
                            StoryVocab · 英文故事视频课程索引
                        </h1>
                        <p className="font-body text-body-md text-light-on-primary opacity-90 text-pretty">
                            每页展示 {perPage} 个英文故事视频课程，点击任意课程卡片进入详情页学习生词与语句
                        </p>
                    </div>

                    <div className="flex items-center gap-gutter-sm shrink-0">
            <span
                role="status"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                video_library
              </span>
              <span>
                共 {total} 个课程 · 每页 {perPage} 个
              </span>
            </span>
                    </div>
                </header>

                {/* 课程索引网格 */}
                <section aria-label="英文故事课程列表" className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                        <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                grid_view
              </span>
                            <h2 className="font-title text-title-md text-light-on-surface">
                                全部视频课程（第 {currentPage} 页）
                            </h2>
                        </div>
                        <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
              显示 #{/*{padNum(firstNum)} – #{padNum(lastNum)}*/}
            </span>
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
                        {lessons.map((course) => {
                            return (
                                <li key={course.id} className="h-full">
                                    <button
                                        type="button"
                                        onClick={() => navigate(`/lesson/${course.id}`)}
                                        className="w-full h-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col justify-between hover:border-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change ease-state-change group"
                                    >
                                        <div className="flex flex-col w-full">
                                            <div className="aspect-video w-full bg-light-surface-container overflow-hidden border-b border-light-outline-variant">
                                                {/*<img
                                                    src={course.image}
                                                    alt={`${course.title} 视频缩略图`}
                                                    className="w-full h-full object-cover"
                                                />*/}
                                                {/*<img
                                                    src={course.image ?? "/images/default-course.jpg"}
                                                    alt={`${course.title} 视频缩略图`}
                                                    className="w-full h-full object-cover"
                                                />*/}
                                                {course.video_link ? (
                                                    <iframe
                                                        src={course.video_link}
                                                        title={course.title}
                                                        className="w-full h-full"
                                                        allowFullScreen
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center text-gray-500">
                                                        暂无视频
                                                    </div>
                                                )}
                                            </div>

                                            <div className="p-gutter-md flex flex-col gap-gutter-sm">
                                                <div className="flex items-center gap-gutter-xs">
                          {/*<span className="font-mono text-mono-sm text-light-primary tabular-nums">
                            #{padNum(course.id)}
                          </span>*/}

                                                </div>

                                                <div className="flex flex-col gap-gutter-xs">
                                                    <h3 className="font-title text-title-md text-light-on-surface text-pretty group-hover:text-light-primary transition-colors duration-state-change">
                                                        {course.title}
                                                    </h3>
                                                    <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                                                        {course.subtitle}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="w-full px-gutter-md pb-gutter-md pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                      {/*<span className="font-label text-label-md text-light-on-surface-variant tabular-nums">
                        {course.items} 条词句
                      </span>*/}
                                            <span className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary">
                        <span>进入学习</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </span>
                                        </div>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </section>
            </main>

            {/* 底部：课程索引分页区 */}
            <footer className="w-full bg-light-surface-container-lowest border-t border-light-outline-variant">
                <nav
                    aria-label="课程索引分页导航"
                    className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
                >
          <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
            第 {currentPage} / {lastPage} 页 · 共 {total} 个课程
          </span>

                    <div className="flex items-center gap-gutter-xs">
                        {/* 上一页 */}
                        <button
                            type="button"
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container hover:text-light-on-secondary-container disabled:opacity-40 disabled:pointer-events-none"
                        >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_left
              </span>
                            <span>上一页</span>
                        </button>

                        {/*{pageNumbers.map((page) => {
                            const isActive = page === currentPage;
                            return (
                                <button
                                    key={page}
                                    type="button"
                                    onClick={() => setCurrentPage(page)}
                                    className={
                                        isActive
                                            ? "inline-flex items-center justify-center min-w-[40px] px-gutter-sm py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change"
                                            : "inline-flex items-center justify-center min-w-[40px] px-gutter-sm py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"
                                    }
                                >
                                    {page}
                                </button>
                            );
                        })}*/}


                        {/* 动态页码 */}
                        {Array.from({ length: lastPage }, (_, index) => index + 1).map((p) => (
                            <button
                                key={p}
                                type="button"
                                onClick={() => handlePageChange(p)}
                                className={
                                    p === currentPage
                                        ? "inline-flex items-center justify-center min-w-[40px] px-gutter-sm py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change"
                                        : "inline-flex items-center justify-center min-w-[40px] px-gutter-sm py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container"
                                }
                            >
                                {p}
                            </button>
                        ))}


                        <button
                            type="button"
                            disabled={currentPage === lastPage}
                            onClick={() => handlePageChange(currentPage + 1)}
                            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change ease-state-change hover:bg-light-secondary-container hover:text-light-on-secondary-container disabled:opacity-40 disabled:pointer-events-none"
                        >
                            <span>下一页</span>
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                chevron_right
              </span>
                        </button>
                    </div>
                </nav>
            </footer>
        </div>
    );
};

