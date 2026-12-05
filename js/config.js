/* ─────────────────────────────────────────
   config · 마을 설정 — 건물·빈터 목록 (가장 자주 고치는 파일)

   좌표는 배경 지도 그림(1618 x 1821) 위의 픽셀 위치예요.
   지도는 두 동네가 옆으로 이어져 있어요: 첫 동네 x 0~864 / 새 동네 x 864~1618
     x, y : 건물 '바닥 중앙' 위치  (왼쪽 위가 0,0)
     w    : 건물 폭 (클수록 크게 보여요. 집이 270이에요 — 한 화면 폭이 864)

   건물 그림 : assets/buildings/<id>.webp   (투명 배경)
   선택 테두리: assets/rings/<id>.webp      (없으면 임시 윤곽이 보여요)
               → python tools/make_ring.py assets/buildings/<id>.webp --map-w <w>

   ★ 새 건물 추가 순서
     1) 건물 그림을 assets/buildings/ 에 넣기
     2) 아래 buildings 에 한 줄 추가
     3) 빈터에 지었다면 lots 에서 그 자리 한 줄 지우기
     4) 테두리 만들기(위 명령어)
   ───────────────────────────────────────── */
window.VILLAGE = {
  map: { width: 1618, height: 1821, screen: 864 },  // screen = 한 화면(첫 동네) 폭

  buildings: [
    { id: "bank",    label: "나의 자산 관리",         href: "https://claude.ai/artifact/NhwWdSEhFkMRyLG87PGkzn", x: 690, y: 752,  w: 280 },
    { id: "sign",    label: "이사 준비 대시보드",     href: "https://claude.ai/artifact/8ezKX3vRFPJjKpmcS5KNDU", x: 781, y: 852,  w: 62 },
    { id: "house",   label: "우리집 미니어처",        href: "https://claude.ai/code/artifact/1f9a5842-bc01-4ca4-a23a-3982c6be3059", x: 715, y: 1135, w: 270 },
    { id: "stadium", label: "문학야구장",             href: "https://my-redi-coder.github.io/munhak/",           x: 272, y: 1300, w: 350 },
    { id: "trophy",  label: "26 후반기 승리 감상평",  href: "https://my-redi-coder.github.io/baseball/",         x: 660, y: 1455, w: 165 },
    { id: "turtle",  label: "사주 · 오늘의 운세",     href: "https://claude.ai/artifact/9sdT6HysSyGjHABLCP6CAf", x: 105, y: 598,  w: 88 },
    { id: "gym",     label: "운동 일기",              href: "https://claude.ai/artifact/NaJzjS3yASt7vgNjVri9Jk", x: 260, y: 772,  w: 200 },
    { id: "hospital", label: "엠제이 해부도",         href: "https://claude.ai/artifact/GSPWRu4pjDK9cjoi3R7tEH", x: 987, y: 862, w: 340 },
    { id: "beauty",  label: "꾸밈 하우스",            href: "https://claude.ai/artifact/N9BWDWXKbinKXukwyxm1tQ", x: 1444, y: 775, w: 240 }
  ],

  // 아직 건물이 없는 빈터 ("공사 예정" 표지판이 서요) — 지금은 없어요
  // 새 동네(오른쪽)의 빈터 5곳 대략 위치 (건물 바닥 중앙 기준):
  //   위 { x: 1139, y: 660 } · 오른쪽 위 = 꾸밈 하우스 · 왼쪽 가운데 = 병원
  //   오른쪽 가운데 { x: 1434, y: 1045 } · 왼쪽 아래 { x: 1012, y: 1205 }   · 전망대 언덕은 오른쪽 아래
  // 새 빈터가 필요하면 { x: 265, y: 760 } 처럼 한 줄 추가하세요
  lots: []
};
