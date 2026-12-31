import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useParams } from "react-router-dom";

import type {Lesson} from "@/types/Lesson.ts";
import type {LessonItem} from "@/types/LessonItem.ts";
import {getLessonDetail} from "@/api/Lessons.ts";
import { marked } from 'marked';

export default function VideoVocabHome(): React.JSX.Element {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [speakingText, setSpeakingText] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<LessonItem | null>(null);
  const [lessons, setLessons] = useState<Lesson | null>(null);
 // const [lastPage, setLastPage] = useState(1);

  /*const [currentPage, setCurrentPage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return Number(params.get("page")) || 1;
  });*/

  const loadLesson = async (id: string) => {
    return await getLessonDetail(Number(id));
  };

  /*const handlePageChange = async (page: number) => {
    const result = await loadLesson(page);

    setLessons(result.data[0] ?? null);
    setCurrentPage(result.current_page);
    setLastPage(result.last_page);

    const params = new URLSearchParams(window.location.search);
    params.set("page", String(page));

    window.history.pushState(
        {},
        "",
        `${window.location.pathname}?${params.toString()}`
    );
  };*/

  useEffect(() => {
    if (!id) return;
    loadLesson(id).then((result) => {
      setLessons(result);
    });
  }, [id]);




  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      }
    };
    if (selectedItem) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedItem]);

  const speakText = (
    text: string,
    e?: React.MouseEvent<HTMLButtonElement>
  ): void => {
    if (e) e.stopPropagation();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = "en-US";
        utter.rate = 0.9;
        window.speechSynthesis.speak(utter);
      } catch {
        // Ignore speech synthesis errors in restricted environments
      }
    }
    setSpeakingText(text);
    window.setTimeout(() => {
      setSpeakingText((prev) => (prev === text ? null : prev));
    }, 600);
  };


  if(!lessons) return (<div>Loading</div>)

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      {/* 主体内容 */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
        {/* 顶部标题栏 */}
        <header className="bg-light-primary text-light-on-primary rounded-md px-gutter-lg py-gutter-md flex flex-col md:flex-row md:items-center md:justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg text-light-on-primary text-balance">
              {lessons.title}
            </h1>
            <p className="font-body text-body-md text-light-on-primary opacity-90 text-pretty">
              {lessons.subtitle}
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              role="status"
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                menu_book
              </span>
              <span>共 {lessons.items.length} 条内容</span>
              <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md hover:opacity-80 transition-opacity"
                        >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                home
              </span>
              <span>返回首页</span>
            </button>
            </span>
          </div>
        </header>

        {/* 左右分栏：左 30% 视频窗口，右 70% 内容区 */}
        <section className="grid grid-cols-1 lg:grid-cols-10 gap-gutter-lg items-start">
          {/* 左面（约 30%）：视频窗口 */}
          <aside className="lg:col-span-3 lg:sticky lg:top-gutter-lg flex flex-col gap-gutter-md">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">
              {/* 16:9 视频画面区 */}
              <div className="relative aspect-video bg-light-inverse-surface overflow-hidden">
                {lessons?.video_link && (
                    <div className="w-full aspect-video">
                      <iframe
                          src={lessons.video_link}
                          title={lessons.title}
                          className="w-full h-full"
                          allowFullScreen
                      />
                    </div>
                )}
                {/*<img
                  src={lesson.poster}
                  alt={lesson.title}
                  className="w-full h-full object-cover"
                />*/}
                {/*<div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-inverse-surface via-light-inverse-surface/80 to-transparent pt-gutter-lg pb-gutter-sm px-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center justify-between gap-gutter-xs">
                    <span className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-light-inverse-surface text-light-inverse-on-surface border border-light-outline font-mono text-mono-sm tabular-nums">
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        schedule
                      </span>
                      <span>{lesson.time}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowCaptions((prev) => !prev)}
                      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-inverse-surface text-light-inverse-on-surface border border-light-outline font-label text-label-md transition-colors duration-state-change ease-state-change hover:bg-light-primary"
                    >
                      <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                        closed_caption
                      </span>
                      <span>{showCaptions ? "字幕：开" : "字幕：关"}</span>
                    </button>
                  </div>
                  {showCaptions && (
                    <div className="flex flex-col gap-gutter-xs">
                      <p className="font-title text-body-md text-light-inverse-on-surface text-pretty">
                        {lesson.caption}
                      </p>
                    </div>
                  )}
                </div>
              */}
              </div>


            </div>
          </aside>

          {/* 右面（约 70%）：无分页内容区，每个 item 占 100% 宽度 */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md flex flex-col overflow-hidden">
            <div className="px-gutter-md py-gutter-sm bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-light-primary" aria-hidden="true">
                  article
                </span>
                <h2 className="font-title text-title-md text-light-on-surface">课程内容与生词解析</h2>
              </div>
              <span className="font-label text-label-md text-light-on-surface-variant">
                点击任意条目查看详细解释
              </span>
            </div>

            <ul aria-label="课程内容列表" className="p-gutter-md flex flex-col gap-gutter-sm">
              {lessons.items.map((item, idx) => {
                const isWord = item.type === "word";
                const isSpeaking = speakingText === item.text;
                const badgeClass = isWord
                  ? "bg-light-secondary-container text-light-on-secondary-container"
                  : "bg-light-surface-container-high text-light-on-surface";

                return (
                  <li key={`${item.type}-${idx}`} className="w-full">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedItem(item)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedItem(item);
                        }
                      }}
                      className="w-full px-gutter-md py-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md cursor-pointer hover:bg-light-secondary-container hover:border-light-primary transition-colors duration-state-change ease-state-change"
                    >
                      <div className="flex items-start gap-gutter-sm min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={(e) => speakText(item.text, e)}
                          aria-label="播放发音"
                          className={`inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors duration-state-change ease-state-change shrink-0 mt-0.5 ${
  isSpeaking
      ? "bg-light-primary text-light-on-primary border-light-primary"
      : "bg-light-surface-container-lowest text-light-primary border-light-outline-variant hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary"
}`}
                        >
                          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                            volume_up
                          </span>
                        </button>
                        <div className="flex flex-col gap-gutter-xs min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-gutter-sm">
                            <span
                              className={`inline-flex items-center px-gutter-sm py-gutter-xs rounded-full font-label text-label-md shrink-0 ${badgeClass}`}
                            >
                              {isWord ? "词语" : "语句"}
                            </span>
                            <span className="font-title text-title-md text-light-on-surface text-pretty">
                              {item.text}
                            </span>
                            {isWord && (
                              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                                {item.ipa}
                              </span>
                            )}
                          </div>
                          <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                            {item.summary}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-gutter-xs text-light-primary shrink-0">
                        <span className="font-label text-label-md hidden sm:inline">查看解释</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          chevron_right
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </main>

      {/*底部：视频课程分页区 */}
      {/*底部：视频课程分页区 */}
     {/* <footer className="w-full bg-light-surface-container-lowest border-t border-light-outline-variant">
        <nav
            aria-label="视频课程分页导航"
            className="max-w-7xl mx-auto px-gutter-lg py-gutter-md flex flex-wrap items-center justify-between gap-gutter-md"
        >
    <span className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
      第 {currentPage} 个视频课程 · 共 {lastPage} 个课程
    </span>

          <div className="flex items-center gap-gutter-xs">
             上一页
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

             动态页码
            {Array.from({ length: lastPage }, (_, index) => index + 1).map((p) => (
                <button
                    key={p}
                    type="button"
                    onClick={() => handlePageChange(p)}
                    className={`inline-flex items-center justify-center min-w-[40px] px-gutter-sm py-gutter-sm rounded font-label text-label-lg tabular-nums transition-colors duration-state-change ease-state-change ${
                        p === currentPage
                            ? "bg-light-primary text-light-on-primary"
                            : "bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container"
                    }`}
                >
                  {p}
                </button>
            ))}

             下一页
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
      </footer>*/}


      {/* 条目详情弹窗（宽度 80%） */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedItem(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg bg-light-inverse-surface/60"
        >
          <div className="w-4/5 max-h-[90vh] bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden flex flex-col">            {/* 弹窗头部 */}
            <div className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span
                  role="status"
                  className="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md"
                >
                  {selectedItem.type === "word" ? "词语" : "语句"}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {selectedItem.type === "word"
                    ? `${selectedItem.ipa} · ${selectedItem.pos}`
                    : selectedItem.pos}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="关闭弹窗"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            {/* 弹窗主体 */}
            <div className="px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md overflow-y-auto min-h-0">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <button
                  type="button"
                  onClick={() => speakText(selectedItem.text)}
                  aria-label="播放发音"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change shrink-0"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    volume_up
                  </span>
                </button>
                <h3
                  id="modal-title"
                  className="font-headline text-headline-md text-light-on-surface text-pretty"
                >
                  {selectedItem.text}
                </h3>
              </div>

              <div className="p-gutter-md rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-primary">
                  {selectedItem.type === "word" ? "词语释义" : "中文翻译"}
                </span>
                <p className="font-body text-body-lg text-light-on-surface text-pretty">
                  {selectedItem.summary}
                </p>
              </div>

              <div className="p-gutter-md rounded bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md text-light-on-surface-variant">
                  {selectedItem.type === "word" ? "详细解释与例句" : "语句解析"}
                </span>


                <div
                    className="prose prose-slate max-w-none
        prose-headings:font-bold
        prose-strong:text-light-on-surface
        prose-p:leading-5
        prose-li:leading-5
        prose-code:bg-slate-100
        prose-code:text-slate-800
        prose-code:px-1
        prose-code:py-0.5
        prose-code:rounded
        prose-code:font-normal
        prose-code:before:content-none
        prose-code:after:content-none"
                    dangerouslySetInnerHTML={{
                      __html: marked.parse(selectedItem.detail ?? '')
                    }}
                />
              </div>
            </div>

            {/* 弹窗底部 */}
            <div className="px-gutter-lg py-gutter-sm bg-light-surface-container-low border-t border-light-outline-variant flex justify-end">
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}