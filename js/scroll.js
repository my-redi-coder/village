/* ─────────────────────────────────────────
   scroll · 마을 좌우 이동
   - 폰: 손가락으로 좌우로 밀면 다음 동네가 보여요 (브라우저 기본 스크롤).
   - 컴퓨터: 마우스로 지도를 잡고 끌거나, 휠/트랙패드로 옆으로 이동할 수 있어요.
   - 오른쪽 "›" 안내는 처음 한 번 옆으로 밀면 사라져요.
   ───────────────────────────────────────── */
(function () {
  "use strict";
  var sc = document.getElementById("scroller");
  var hint = document.getElementById("swipe-hint");
  if (!sc) return;

  // 안내 동그라미: 오른쪽 끝에 닿으면 숨기고, 왼쪽으로 돌아오면 다시 보여요
  function updateHint() {
    if (!hint) return;
    var atEnd = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 30;
    hint.classList.toggle("gone", sc.scrollLeft > 40 || atEnd);
  }
  sc.addEventListener("scroll", updateHint, { passive: true });
  window.addEventListener("resize", updateHint);
  updateHint();

  // 마우스로 끌어서 이동 (터치는 브라우저가 알아서 해요)
  var down = false, moved = false, startX = 0, startLeft = 0;
  sc.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false;
    startX = e.clientX; startLeft = sc.scrollLeft;
  });
  window.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; sc.classList.add("dragging"); }
    if (moved) sc.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    sc.classList.remove("dragging");
  });
  // 끌고 난 직후의 클릭은 건물 선택으로 치지 않아요
  sc.addEventListener("click", function (e) {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);

  // 세로 휠만 있는 마우스: 지도 위에서 Shift+휠로 옆 이동 (기본 동작), 그냥 휠은 페이지 위아래 그대로
})();
