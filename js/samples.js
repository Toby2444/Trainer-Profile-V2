/* 僅本機開啟空白資料時預覽互動，公開網址永遠不掛上樣本。
 * 本機在網址後加 ?live=1 或 ?live 可檢查真正公開的畫面。
 * 樣本沒有任何教練資格、個人經歷或真實學員資料。 */
(() => {
  const local = location.protocol === "file:" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  if (!local || new URLSearchParams(location.search).has("live")) return;

  const dir = "assets/samples/";
  const weights = { type: "image", src: dir + "weights-1200.webp", alt: "窗邊一整排黑色啞鈴", caption: "啞鈴架・橫式照片" };
  const rings = { type: "image", src: dir + "rings-1200.webp", alt: "自然光下的木質吊環", caption: "木質吊環・直式照片" };
  const bar = { type: "image", src: "assets/profile/hero-1880.webp", alt: "槓鈴和黑色槓片", caption: "槓鈴・全景照片" };
  const vertical = { type: "video", src: dir + "vertical.mp4", poster: dir + "vertical.webp", caption: "休息倒數・直式示範影片" };
  const wide = { type: "video", src: dir + "wide.mp4", poster: dir + "wide.webp", caption: "休息倒數・橫式示範影片" };
  window.COACH.preview = {
    certificate: {
      title: "證照圖片預覽", image: dir + "viewer.svg", alt: "圖片放大測試用圖，非證照",
      description: "本機版面示意。點選圖片即可放大檢視。"
    },
    projects: [
      { id: "weights", title: "自由重量", description: "示範相簿 · 啞鈴、槓鈴與訓練計時", cover: dir + "weights-700.webp",
        coverAlt: weights.alt, media: [weights, vertical, bar, wide, rings] },
      { id: "suspension", title: "懸吊訓練", description: "示範相簿 · 木質吊環與訓練計時", cover: dir + "rings-700.webp",
        coverAlt: rings.alt, media: [rings, wide, vertical] }
    ]
  };
})();
