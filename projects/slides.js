// 공통 발표자료 슬라이드 — 이미지 경로와 페이지 수는 HTML에서 읽습니다.
(() => {
    const image = document.getElementById("slide-image");
    const count = document.getElementById("slide-count");
    const range = document.getElementById("slide-range");
    const prev = document.getElementById("prev-slide");
    const next = document.getElementById("next-slide");
    if (!image || !count || !range || !prev || !next) return;

    const total = Number(range.max);
    const directory = image.getAttribute("src").replace(/slide-\d+\.PNG$/, "");
    const project01 = directory.endsWith("/project01/");
    const label = project01 ? "발표자료" : directory.endsWith("/project02/")
        ? "스포츠 관심도와 소비의 관계 발표자료" : "Fresh Fit 프로젝트 발표자료";
    let current = 1;

    function updateSlide(page = current) {
        current = Math.max(1, Math.min(page, total));
        const number = String(current).padStart(2, "0");
        image.src = `${directory}slide-${number}.PNG`;
        image.alt = `${label} ${current}페이지`;
        count.textContent = `${number} / ${total}`;
        range.value = current;
        prev.disabled = current === 1;
        next.disabled = current === total;
    }

    prev.addEventListener("click", () => updateSlide(current - 1));
    next.addEventListener("click", () => updateSlide(current + 1));
    range.addEventListener("input", () => updateSlide(Number(range.value)));

    // 기존 프로젝트 02·03의 방향키 기능 유지
    if (!project01) {
        document.addEventListener("keydown", (event) => {
            if (event.target.matches("input, textarea, select, button") ||
                event.target.isContentEditable) return;
            if (event.key === "ArrowLeft") updateSlide(current - 1);
            if (event.key === "ArrowRight") updateSlide(current + 1);
        });
    }
    updateSlide();
})();
