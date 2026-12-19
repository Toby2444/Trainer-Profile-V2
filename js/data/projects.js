/* 每案一個物件，media 陣列的先後就是瀏覽順序，封面不額外計數。
 * 請用匿名標題、檔名和替代文字。僅放已授權公開的素材。
 * 複製以下結構至下方陣列，換成實際檔案後，將 published 改為 true。
 * {
 *   id: "project-001", title: "匿名專案名稱", description: "案例簡介",
 *   cover: "assets/projects/project-001/cover.webp", coverAlt: "封面文字說明",
 *   published: false,
 *   media: [
 *     { type: "image", src: "assets/projects/project-001/01.webp", alt: "圖片說明", caption: "補充說明" },
 *     { type: "video", src: "assets/projects/project-001/02.mp4", poster: "assets/projects/project-001/poster.webp", caption: "影片說明", subtitles: "assets/projects/project-001/02.vtt" }
 *   ]
 * },
 * 影片沒有語音時可以省略 subtitles（字幕）欄位，poster 為影片預覽圖。
 */
window.COACH.projects = [
  {
    "id": "student01",
    "title": "腳踝活動度改善",
    "description": "記錄腳踝活動度訓練過程，比較訓練前後的變化。",
    "cover": "assets/projects/student01/Ms.wang ankle before.jpg",
    "coverAlt": "訓練前的腳踝活動度",
    "published": true,
    "media": [
      {
        "type": "image",
        "src": "assets/projects/student01/Ms.wang ankle before.jpg",
        "alt": "腳踝活動度紀錄｜訓練前",
        "caption": "訓練前"
      },
      {
        "type": "image",
        "src": "assets/projects/student01/Ms.wang anklle train.png",
        "alt": "腳踝活動度紀錄｜腳踝活動度訓練（一）",
        "caption": "腳踝活動度訓練（一）"
      },
      {
        "type": "image",
        "src": "assets/projects/student01/Ms.wang ankle train 2.jpg",
        "alt": "腳踝活動度紀錄｜腳踝活動度訓練（二）",
        "caption": "腳踝活動度訓練（二）"
      },
      {
        "type": "image",
        "src": "assets/projects/student01/Ms.wang ankle after.jpg",
        "alt": "腳踝活動度紀錄｜訓練後",
        "caption": "訓練後"
      }
    ]
  },
];
