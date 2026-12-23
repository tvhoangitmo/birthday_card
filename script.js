/* ===== CÀI ĐẶT THỜI GIAN ===== */
const BIRTHDAY_YEAR = 2026;
const VN_ZONE = "Asia/Ho_Chi_Minh";
const RU_ZONE = "Europe/Moscow"; // Saint Petersburg dùng chung múi giờ này
const VOICE_UNLOCK_HOUR = 20;    // 20:00 ngày 27/12 giờ Nga

// Để test: thay null bằng ví dụ "2026-12-23T21:00:00+03:00". Gửi cho em ấy thì để null.
const TEST_TIME = "2026-12-27T20:00:00+03:00";

const PHOTO_START = "2026-12-23T20:00:00+03:00"; // giờ mở ảnh đầu tiên
const PHOTO_ALL = "2026-12-24T00:00:00+03:00";   // giờ mở hết ảnh
const PHOTO_EVERY_MIN = 16;                      // số phút giữa 2 ảnh

/* ===== LỜI CHÚC ===== */
const BIRTHDAY_WISHES = {
  [VN_ZONE]: {
    main: "Ngày này 21 năm trước, có một thiên thần đã tới trái đất này. Và 21 năm sau, thật là zui khi anh được đón sinh nhật thứ 21 cùng thiên thần đó. Chúc em tuổi mới luôn luôn mạnh khỏe, luôn luôn vui vẻ, ngày càng xinh đẹp hơn (trước đây và bây giờ đã xinh vượt mức chịu đựng của trái tim này roài) ♡",
    extra: "Anh mong tuổi mới sẽ mang đến cho em thật nhiều niềm vui, thật nhiều hạnh phúc và mong rằng anh cũng sẽ là một phần trong đó."
  },
  [RU_ZONE]: {
    main: "С днём рожденияяя. Vậy là thêm một sinh nhật nữa của em ở Nga rùi nhỉ, chúc em một ngày sinh nhật thiệt là nhiều niềm vui, tuổi mới luôn vui vẻ nè, học tập tốt nè, khỏe mạnh nữa nè, xinh đẹp nữa nè. Mặc dù đã là sinh nhật thứ hai của em ở Nga, nhưng đây mới là sinh nhật đầu tiên anh được đón cùng em, mong là sẽ được cùng em đón thêm nhiều sinh nhật hơn nữa, ở cả Nga và Việt Nam nhaaaa ♡",
    extra: "С днём рождения! Пусть в твоей жизни будет больше поводов для улыбки, а я с радостью буду рядом!"
  }
};

/* ===== GHI ÂM ===== */
const VOICE_FILE = "assets/audio/voice-message.mp3";

/* ===== ẢNH KỶ NIỆM ===== */
const memorySections = [
  {
    title: "Our little memories",
    intro: "Heluuu, đây là một chút điều thú vị, anh muốn dành cho em nèeee",
    pages: [
      { images: ["assets/photos/1-Saint-lan-dau.jpg"], note: "Ngày đầu tiên em tới Nga nè, mặc dù bay đường dài rất là mệt mỏi, cơ mà vẫn rất là xinh ghê áaa", notePosition: "top" },
      { images: ["assets/photos/2-Phong-ngoai-quoc.jpg"], note: "Dẫn em lên phòng ngoại quốc nèeee", notePosition: "bottom" },
      { images: ["assets/photos/3-Anh-dai-dien.jpg"], note: "Xinh ghê íiiii", notePosition: "top" },
      { images: ["assets/photos/4-Giai-ba-bong-ban.png"], note: "Giải ba bóng bàn nèee", notePosition: "top" },
      { images: ["assets/photos/5-Lib-open.png"], note: "Hôm nay rất là bất ngờ vì em đá bóng rất là hay lun á. Và này là lúc sút trúng tim lun nè", notePosition: "top" },
      { images: ["assets/photos/6-Tet.jpg"], note: "Tết nèee, em mặc áo dài, đi giày cao gót rất là xinh lunnn, cơ mà đừng ghét cái ông hơi hơi say ngồi bên cạnh nha, ông ý chỉ mún giúp đỡ em thui á ♡", notePosition: "top" },
      { images: ["assets/photos/7-8-3.jpg"], note: "Ai mà xinh thế taaaa. Nổi bật nhất hum 8/3 đó lun á", notePosition: "top" },
      { images: ["assets/photos/8-30-4-1.jpg", "assets/photos/9-30-4-2.jpg"], note: "Huy chương vàng bóng đá nữ 30/4 nè. Xinh thiệt í ♡", notePosition: "bottom" },
      { images: ["assets/photos/10-Phao-hoa.jpg"], note: "Đi xem pháo hoa 9/5 với em nè hehe. Cơ mà tối hôm đó lại khót huhu mất chứ", notePosition: "top" },
      { images: ["assets/photos/11-Doi-cong-vien.jpg"], note: "Em ngồi xích đu công viên đợi anh nèee. Hôm đó đi ra thấy em đang ngồi đó zui quá trời zui. Cơ mà em lại chạy lun chứ", notePosition: "top" },
      { images: ["assets/photos/12-Tot-nghiep.jpg"], note: "Ảnh đầu tiên được chụp chính thức cùng với em. Đúng hôm tốt nghiệp luôn. Ảnh anh thấy đẹp với thít nhất lun á", notePosition: "top" },
      { images: ["assets/photos/13-Di-choi.jpg"], note: "Mấy hôm mình đi dạo với nhau trước khi anh về hè nè. Chỉ chụp được mỗi ảnh này thui á. Mấy hôm đó rất là vui luôn á", notePosition: "top" },
      { images: ["assets/photos/14-Ve-VN.jpg"], note: "Ảnh chụp hôm anh về hè nè, lúc đó chả muốn về tí rì, muốn ở lại với em cơ", notePosition: "top" },
      { images: ["assets/photos/15-20-10.jpg"], note: "Sau khi quay lại từ Việt Nam thì đã được chụp ảnh với em rùiiii. Phải nói là xinh xuất sắc lun áaa, xinh nhất hội trường 20/10 lunn í ♡ (anh trông hơi xí nên cắt phần đó đi nhaaa)", notePosition: "top" }
    ]
  },
  {
    title: "More little moments",
    intro: "Phần này là dành cho những bức ảnh tiếp theo nèee",
    pages: [
      { images: ["assets/photos/memory-04.jpg", "assets/photos/memory-05.jpg"], note: "Khum có rì đúng khum á. Chỗ này là sẽ dành cho những bức ảnh mình sẽ chụp tiếp theo á. Hy vọng ra anh với em sẽ có thêm những bức ảnh nữa được chụp với nhau nhaaaa. ♡", notePosition: "bottom" }
    ]
  }
];

/* ===== PHẦN XỬ LÝ ===== */
const $ = id => document.getElementById(id);
const pageContent = $("page-content");
const pageEl = $("page");
const pageCount = $("page-count");
const dots = $("dots");
const prevBtn = $("prev");
const nextBtn = $("next");
const envelopeScreen = $("envelope-screen");
const mainStage = $("main-stage");
const envelope = $("envelope");
const openEnvelope = $("open-envelope");
const music = $("background-music");
const musicToggle = $("music-toggle");
const musicLabel = $("music-label");
let current = 0;
let musicOn = false;
let showWishes = false;

const LOADED = Date.now();
const now = () => TEST_TIME ? new Date(Date.parse(TEST_TIME) + Date.now() - LOADED) : new Date();
const pad = n => String(n).padStart(2, "0");

function partsInZone(zone) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  }).formatToParts(now());
  return Object.fromEntries(parts.filter(p => p.type !== "literal").map(p => [p.type, p.value]));
}
// đã tới ngày "day" tháng 12 (theo múi giờ zone) chưa
function reached(zone, day, hour = 0) {
  const p = partsInZone(zone), y = Number(p.year), d = Number(p.day);
  return y > BIRTHDAY_YEAR || (y === BIRTHDAY_YEAR && Number(p.month) === 12 &&
    (d > day || (d === day && Number(p.hour) >= hour)));
}
function formatDate(p) { return `${p.day}/${p.month}/${p.year}`; }
function formatTime(p) { return `${p.hour}:${p.minute}:${p.second}`; }
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function birthdayPage(zone, country) {
  if (zone === VN_ZONE && reached(VN_ZONE, 25) && !reached(RU_ZONE, 25)) return `
    <div class="eyebrow typing">A little note across time zones</div>
    <div class="ornament typing">☾ ✧ ☽</div>
    <h2 class="typing">Ở Việt Nam đã sang ngày mới...</h2>
    <p class="subtitle typing">Mặc dù theo giờ Việt Nam đã qua ngày 24/12 rồi, nhưng ở Nga vẫn đang là ngày 24/12 nhé. Vì thế, sinh nhật của em vẫn đang diễn ra ở nơi anh muốn gửi lời chúc đến. ♡</p>
    <div class="date-pill typing">Saint Petersburg TIME · ${formatDate(partsInZone(RU_ZONE))}</div>`;

  if (reached(zone, 24)) return `
    <div class="eyebrow typing">A special day · ${country}</div>
    <div class="ornament typing">✿ ✧ ✿</div>
    <h1 class="typing">Happy<br><span class="script">Birthday!</span></h1>
    <p class="subtitle typing">${escapeHtml(BIRTHDAY_WISHES[zone].main)}</p>
    <div class="date-pill typing">24 DECEMBER · ${country.toUpperCase()}</div>
    <div class="ornament typing">♡</div>
    <p class="subtitle typing">${escapeHtml(BIRTHDAY_WISHES[zone].extra)}</p>`;

  const p = partsInZone(zone);
  return `
    <div class="eyebrow typing">A little note from anh · ${country}</div>
    <div class="ornament typing">☾ ✧ ☽</div>
    <h2 class="typing">Chưa đến lúc<br><span class="script">mở lời chúc rồi...</span></h2>
    <p class="subtitle typing">Bây giờ ở ${country} đang là:</p>
    <div class="clock-card typing"><div class="clock">${formatTime(p)}</div><div class="clock-date">${formatDate(p)}</div></div>
    <p class="subtitle typing">Hãy đợi đến ngày 24/12 nhé. Anh có một lời chúc dành riêng cho em. ♡</p>`;
}
function reunionPage() {
  return `
    <div class="eyebrow typing">A little note from anh</div>
    <div class="ornament typing">♡ ✧ ♡</div>
    <h2 class="typing">Vậy là đã qua ngày sinh nhật em rùi nhỉ</h2>
    <p class="subtitle typing">Anh hy vọng em thích món quà của anh á. Mong em lúc nào cũng luôn vui vẻ, bình an, được yêu thương thật nhiều và luôn có những điều đẹp đẽ chờ đón phía trước. Anh mong em sẽ luôn mỉm cười, không chỉ hôm nay mà cả những ngày sau nữa ♡</p>
    <div class="signature typing">With love, from anh.</div>
    <button class="open-button typing" id="replay-wishes" style="margin-top:24px">Xem lại lời chúc ở đây nhé ♡</button>
    <p class="subtitle typing">Em xem tiếp ảnh ở sau nhaaaa</p>`;
}
function memoriesIntro(section, sectionIndex) {
  return `<div class="eyebrow typing">A little trip down memory lane · ${pad(sectionIndex + 1)}</div>
    <div class="ornament typing">୨୧</div>
    <h2 class="typing">${escapeHtml(section.title)}</h2>
    <p class="subtitle typing">${escapeHtml(section.intro)}</p>
    <div class="date-pill typing">A COLLECTION OF LITTLE MOMENTS</div>`;
}
function memoryPage(item, index, sectionTitle) {
  const small = item.images.length > 1;
  const frames = item.images.map((image, i) => `
    <div class="photo-frame ${small ? "photo-frame-small" : "typing"}">
      <img src="${escapeHtml(image)}" alt="Kỷ niệm ${index + 1} - ảnh ${i + 1}"
        onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'placeholder',textContent:'Your photo goes here ♡'}))">
    </div>`).join("");
  const photos = small ? `<div class="photo-pair typing">${frames}</div>` : frames;
  const note = item.note ? `<p class="note typing">${escapeHtml(item.note)}</p>` : "";
  const top = item.notePosition === "top";
  return `<div class="eyebrow typing">${escapeHtml(sectionTitle)} · Memory no. ${pad(index + 1)}</div>
    ${top ? note : ""}
    ${photos}
    ${top ? "" : note}`;
}
function photoUnlockTime(i) {
  return Math.min(Date.parse(PHOTO_START) + i * PHOTO_EVERY_MIN * 60000, Date.parse(PHOTO_ALL));
}
const minutesLeft = at => Math.max(1, Math.ceil((at - now().getTime()) / 60000));
function lockedPhotoPage(at) {
  return `<div class="ornament typing" data-unlock="${at}">♡</div>
    <h2 class="typing">Ảnh này<br><span class="script">chưa mở đâu...</span></h2>
    <p class="subtitle typing">Trang này sẽ mở sau <b id="mins">${minutesLeft(at)}</b> phút nữa nhé ♡</p>`;
}
function endingPage() {
  return `<div class="eyebrow typing">One more thing...</div><div class="big-heart">♡</div>
    <h2 class="typing">Một lần nữa,<br><span class="script">chúc mừng sinh nhật em nhaaa</span></h2>
    <p class="subtitle typing">Chúc em luôn vui vẻ, bình an, luôn được yêu thương và can đảm theo đuổi mọi điều em mong muốn nhaaaa. Cảm ơn em vì đã đến và mang cho anh thật nhiều niềm vui. Anh sẽ luôn luôn bên cạnh hỗ trợ và đồng hành cùng em. Hy vọng là anh sẽ được cùng em đón thêm thật nhiều sinh nhật nữaaaa</p>
    <div class="signature typing">With love, from anh.</div>`;
}
function finalPage() {
  const passed = reached(RU_ZONE, 28);
  return `<div class="eyebrow typing">A little surprise</div><div class="ornament typing">✧･ﾟ: *✧･ﾟ:*</div>
    <h2 class="typing">${passed ? "Hy vọng em<br><span class='script'>thích món quà này!</span>" : "This is not<br><span class='script'>the end...</span>"}</h2>
    <p class="subtitle typing">${passed
      ? "Anh hy vọng em thích món quà nhỏ này. Mong đó sẽ là một kỷ niệm thật đẹp mà em có thể mỉm cười khi nhớ lại."
      : "Anh hy vọng em thích món quà nhỏ này nhé. Và đừng quên, anh còn có một bất ngờ dành cho em vào tối 27/12 nhaaa. Em chờ nháaaa ♡"}</p>
    <div class="ornament typing">♡</div><div class="signature typing">The best is yet to come — with love, anh.</div>`;
}
function teaserPage() {
  if (reached(RU_ZONE, 28)) return `
    <div class="eyebrow typing">One more thing...</div>
    <div class="ornament typing">୨୧</div>
    <h2 class="typing">Hy vọng là<br><span class="script">em thích nhaaa</span></h2>
    <p class="subtitle typing">Hy vọng là em thích món quà của anh, cũng như bữa tối 27/12 vừa rồi. Mặc dù tổ chức sinh nhật hơi muộn, nhưng những điều anh muốn nói với em vẫn rất là chân thành ♡</p>
    <button class="open-button typing" id="replay-last" style="margin-top:24px">Xem lại lời cuối ở đây nhé ♡</button>`;
  return `<div class="eyebrow typing">Wait... one more thing</div>
    <div class="ornament typing">୨୧</div>
    <h2 class="typing">À khoan...<br><span class="script">còn một thứ nữa nhé!</span></h2>
    <p class="subtitle typing">Anh vẫn còn một điều muốn gửi đến em. Hãy đợi đến 20 giờ tối ngày 27/12 theo giờ Nga rồi quay lại mở nhé. ♡</p>
    <div class="date-pill typing">A LITTLE SOMETHING · 27 DECEMBER · 20:00 Saint Petersburg</div>`;
}
function voiceMessagePage() {
  if (!reached(RU_ZONE, 27, VOICE_UNLOCK_HOUR)) {
    const ru = partsInZone(RU_ZONE);
    return `
    <div class="eyebrow typing">A message, just for you</div>
    <div class="ornament typing">♡</div>
    <h2 class="typing">Chưa đến lúc<br><span class="script">mở món quà cuối cùng...</span></h2>
    <p class="subtitle typing">Trang này sẽ mở vào lúc 20:00 ngày 27/12 theo giờ Saint Petersburg.</p>
    <div class="clock-card typing"><div class="clock">${formatTime(ru)}</div><div class="clock-date">${formatDate(ru)}</div></div>
    <p class="subtitle typing">Hẹn em vào đúng thời điểm nhé. ♡</p>`;
  }
  return `<div class="eyebrow typing">A voice message from anh</div>
    <div class="ornament typing">♡ ✧ ♡</div>
    <h2 class="typing">Dành riêng<br><span class="script">cho em...</span></h2>
    <p class="subtitle typing">Bấm phát để nghe nhé ♡</p>
    <audio id="voice-recording" controls preload="metadata" style="width:100%;margin:16px 0">
      <source src="${VOICE_FILE}" type="audio/mpeg">
      Trình duyệt không hỗ trợ phát audio.
    </audio>`;
}

function pages() {
  // Chưa tới 24/12 giờ Việt Nam: chỉ có trang chờ
  if (!reached(VN_ZONE, 24)) return [{ html: birthdayPage(VN_ZONE, "Can Lộc, Việt Nam") }];

  const bothPassed = reached(VN_ZONE, 25) && reached(RU_ZONE, 25);
  const wishPages = bothPassed && !showWishes
    ? [{ html: reunionPage() }]
    : [
        { html: birthdayPage(VN_ZONE, "Can Lộc, Việt Nam") },
        { html: birthdayPage(RU_ZONE, "Saint Petersburg, Nga") }
      ];
  let photoNo = 0;
  const memoryPages = memorySections.flatMap((section, sectionIndex) => [
    { html: memoriesIntro(section, sectionIndex) },
    ...section.pages.map((item, pageIndex) => {
      const at = photoUnlockTime(photoNo++);
      return { html: now().getTime() >= at ? memoryPage(item, pageIndex, section.title) : lockedPhotoPage(at) };
    })
  ]);
  return [
    ...wishPages,
    ...memoryPages,
    { html: endingPage() },
    { html: finalPage() },
    { html: teaserPage() },
    { html: voiceMessagePage() }
  ];
}
function render(direction = "forward") {
  const all = pages();
  pageEl.classList.remove("turn-forward", "turn-back");
  void pageEl.offsetWidth;
  pageEl.classList.add(direction === "forward" ? "turn-forward" : "turn-back");
  pageContent.innerHTML = all[current].html;
  pageCount.textContent = `${pad(current + 1)} / ${pad(all.length)}`;
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current === all.length - 1;
  dots.innerHTML = all.map((_, i) => `<span class="dot ${i === current ? "active" : ""}"></span>`).join("");
  if (all.length > 1 && current === all.length - 1) launchConfetti(65);
}
function move(step) {
  const next = current + step;
  if (next < 0 || next >= pages().length) return;
  current = next;
  render(step > 0 ? "forward" : "back");
}
function launchConfetti(amount = 45) {
  const symbols = ["✦", "♡", "✿", "·"];
  for (let i = 0; i < amount; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    bit.style.left = `${Math.random() * 100}vw`;
    bit.style.color = ["#d98e99", "#e7b9b8", "#c5a5a1", "#d9bd8b"][i % 4];
    bit.style.setProperty("--duration", `${3 + Math.random() * 3}s`);
    bit.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
    bit.style.setProperty("--rotation", `${Math.random() * 180}deg`);
    document.body.appendChild(bit);
    setTimeout(() => bit.remove(), 6500);
  }
}
function createPetals() {
  const holder = document.querySelector(".floating-petals");
  for (let i = 0; i < 13; i++) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.textContent = i % 2 ? "✿" : "✧";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${13 + Math.random() * 16}s`;
    petal.style.animationDelay = `${-Math.random() * 20}s`;
    petal.style.fontSize = `${9 + Math.random() * 12}px`;
    holder.appendChild(petal);
  }
}

/* ===== SỰ KIỆN ===== */
openEnvelope.addEventListener("click", () => {
  envelope.classList.add("open");
  openEnvelope.disabled = true;
  setTimeout(() => {
    envelopeScreen.classList.add("leaving");
    setTimeout(() => {
      envelopeScreen.classList.add("hidden");
      mainStage.classList.remove("hidden");
      render();
      launchConfetti(28);
    }, 550);
  }, 850);
});
prevBtn.addEventListener("click", () => move(-1));
nextBtn.addEventListener("click", () => move(1));
document.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") move(1);
  if (e.key === "ArrowLeft") move(-1);
});
let touchStartX = 0, touchStartY = 0;
pageEl.addEventListener("touchstart", e => {
  touchStartX = e.changedTouches[0].screenX;
  touchStartY = e.changedTouches[0].screenY;
}, {passive:true});
pageEl.addEventListener("touchend", e => {
  const dx = e.changedTouches[0].screenX - touchStartX;
  const dy = e.changedTouches[0].screenY - touchStartY;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) move(dx < 0 ? 1 : -1);
}, {passive:true});
pageContent.addEventListener("click", e => {
  if (e.target.closest("#replay-wishes")) {
    showWishes = true;
    current = 0;
    render();
  } else if (e.target.closest("#replay-last")) {
    current = pages().length - 1;
    render();
  }
});
musicToggle.addEventListener("click", async () => {
  if (!musicOn) {
    try {
      await music.play();
      musicOn = true;
      musicLabel.textContent = "Music on";
      musicToggle.setAttribute("aria-label", "Tắt nhạc");
    } catch {
      musicLabel.textContent = "Add piano.mp3";
    }
  } else {
    music.pause();
    musicOn = false;
    musicLabel.textContent = "Music off";
    musicToggle.setAttribute("aria-label", "Bật nhạc");
  }
});
// Tự tắt nhạc nền khi phát ghi âm
pageContent.addEventListener("play", e => {
  if (e.target.id === "voice-recording" && musicOn) musicToggle.click();
}, true);
// Đếm ngược và tự mở ảnh
setInterval(() => {
  const locked = pageContent.querySelector("[data-unlock]");
  if (!locked) return;
  const at = Number(locked.dataset.unlock);
  if (now().getTime() >= at) return render();
  $("mins").textContent = minutesLeft(at);
}, 1000);
createPetals();