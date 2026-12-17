/* 只放已取得、已確認能公開的資料。每張複製一組物件到下方陣列。
 * 只有 earned、published 都為 true 才會顯示。請先在圖檔遮蔽敏感資訊。
 * {
 *   title: "證照名稱", issuer: "核發單位", date: "YYYY-MM-DD",
 *   description: "補充說明", image: "assets/certificates/full.webp",
 *   thumb: "assets/certificates/thumb.webp", alt: "證照影像說明",
 *   earned: true, published: true
 * },
 */
window.COACH.certificates = [
  {
    title: "體適能健身 C 級指導員證書",
    issuer: "社團法人中華民國健身運動協會",
    date: "2026-10-05",
    description: "完成 16 小時研習，通過學科與術科考核。",
    image: "assets/certificates/LvC.jpg",
    thumb: "assets/certificates/LvC.jpg",
    alt: "體適能健身 C 級指導員證書",
    earned: true,
    published: true
  },
];
