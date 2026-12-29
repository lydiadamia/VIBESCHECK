const STORAGE_KEY = "ruangrasa-moods-v1";
const weekdays = ["Isn", "Sel", "Rab", "Kha", "Jum", "Sab", "Aha"];
const monthFormatter = new Intl.DateTimeFormat("ms-MY", { month: "long", year: "numeric" });
const dateFormatter = new Intl.DateTimeFormat("ms-MY", { weekday: "long", day: "numeric", month: "long" });

const moods = [
  {
    id: "gembira",
    label: "Gembira",
    emoji: "😊",
    color: "#efb458",
    comment: "Ada sesuatu yang membawa keceriaan hari ini. Hargai detik kecil yang membuat anda tersenyum.",
    activity: "Kongsi kegembiraan dengan seseorang—hantar mesej yang baik, raikan satu perkara kecil, atau keluar menikmati udara segar.",
    quote: "“Somewhere, something incredible is waiting to be known.”",
    attribution: "— Carl Sagan, ahli astronomi (terjemahan: Sesuatu yang menakjubkan sedang menanti untuk ditemui.)"
  },
  {
    id: "tenang",
    label: "Tenang",
    emoji: "😌",
    color: "#82b8a0",
    comment: "Ketenangan memberi ruang untuk anda mendengar diri sendiri. Nikmati rentak yang terasa selesa.",
    activity: "Luangkan 10 minit untuk membaca, menyiram pokok, atau berjalan perlahan tanpa tergesa-gesa.",
    quote: "“Nothing in life is to be feared; it is only to be understood.”",
    attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
  },
  {
    id: "biasa",
    label: "Biasa",
    emoji: "🙂",
    color: "#97a5c1",
    comment: "Hari yang biasa juga sebahagian daripada kehidupan. Anda tidak perlu rasa luar biasa setiap masa.",
    activity: "Pilih satu perkara mudah yang anda suka—buat minuman kegemaran, kemas satu ruang kecil, atau dengar lagu.",
    quote: "“The important thing is not to stop questioning.”",
    attribution: "— Albert Einstein, ahli fizik (terjemahan: Yang penting, jangan berhenti bertanya.)"
  },
  {
    id: "sedih",
    label: "Sedih",
    emoji: "😔",
    color: "#8299c8",
    comment: "Rasa sedih itu sebahagian daripada pengalaman manusia. Beri diri anda masa dan layanan yang lembut.",
    activity: "Cuba tulis apa yang bermain di fikiran, berehat seketika, atau hubungi seseorang yang anda percayai.",
    quote: "“Nothing in life is to be feared; it is only to be understood.”",
    attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
  },
  {
    id: "tertekan",
    label: "Tertekan",
    emoji: "😣",
    color: "#d98679",
    comment: "Banyak perkara mungkin terasa berat sekarang. Anda boleh bergerak satu langkah kecil pada satu masa.",
    activity: "Berhenti sebentar, tarik nafas perlahan beberapa kali, kemudian pilih satu tugas kecil untuk diberi perhatian.",
    quote: "“Nothing in life is to be feared; it is only to be understood.”",
    attribution: "— Marie Curie, ahli fizik dan kimia (terjemahan: Hidup bukan untuk ditakuti, tetapi difahami.)"
  },
  {
    id: "bersemangat",
    label: "Bersemangat",
    emoji: "🤩",
    color: "#bc91c6",
    comment: "Tenaga dan rasa ingin tahu sedang bersama anda. Gunakan momentum ini dengan cara yang bermakna.",
    activity: "Mulakan projek yang anda nantikan, belajar sesuatu yang baharu, atau kongsi idea anda dengan rakan.",
    quote: "“Imagination is more important than knowledge.”",
    attribution: "— Albert Einstein, ahli fizik (terjemahan: Imaginasi lebih penting daripada pengetahuan.)"
  }
];

const today = startOfDay(new Date());
let selectedDate = new Date(today);
let visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
let entries = loadEntries();

const calendarGrid = document.querySelector("#calendar-grid");
const monthTitle = document.querySelector("#month-title");
const moodOptions = document.querySelector("#mood-options");
const summary = document.querySelector("#monthly-summary");
const statusMessage = document.querySelector("#save-status");

document.querySelector("#previous-month").addEventListener("click", () => changeMonth(-1));
document.querySelector("#next-month").addEventListener("click", () => changeMonth(1));
document.querySelector("#go-today").addEventListener("click", () => {
  selectedDate = new Date(today);
  visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  render();
});
document.querySelector("#clear-mood").addEventListener("click", clearMood);

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function dateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function loadEntries() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return {};
    const parsed = JSON.parse(stored);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Format catatan mood tidak sah.");
    }
    return Object.fromEntries(
      Object.entries(parsed).filter(([, moodId]) => moods.some((mood) => mood.id === moodId))
    );
  } catch (error) {
    console.error("Catatan mood tidak dapat dibaca daripada storan pelayar.", error);
    window.setTimeout(() => showStatus("Catatan terdahulu tidak dapat dibaca. Catatan baharu mungkin tidak disimpan.", true), 0);
    return {};
  }
}

function saveEntries() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    showStatus("Mood anda hanya disimpan pada peranti ini.");
    return true;
  } catch (error) {
    console.error("Catatan mood tidak dapat disimpan dalam storan pelayar.", error);
    showStatus("Mood tidak dapat disimpan pada peranti ini. Semak ruang storan pelayar.", true);
    return false;
  }
}

function showStatus(message, isError) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", Boolean(isError));
}

function changeMonth(offset) {
  visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1);
  selectedDate = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  render();
}

function render() {
  renderCalendar();
  renderMoodPicker();
  renderSummary();
  renderInspiration();
  updateMonthControls();
}

function renderCalendar() {
  monthTitle.textContent = monthFormatter.format(visibleMonth);
  calendarGrid.replaceChildren();

  weekdays.forEach((weekday) => {
    const heading = document.createElement("span");
    heading.className = "weekday";
    heading.textContent = weekday;
    calendarGrid.append(heading);
  });

  const firstDay = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1);
  const offset = (firstDay.getDay() + 6) % 7;
  const daysInMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 0).getDate();

  for (let blank = 0; blank < offset; blank += 1) {
    const spacer = document.createElement("span");
    spacer.className = "day-cell day-spacer";
    spacer.setAttribute("aria-hidden", "true");
    calendarGrid.append(spacer);
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const date = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), day);
    const key = dateKey(date);
    const mood = moods.find((item) => item.id === entries[key]);
    const isFuture = date > today;
    const button = document.createElement("button");
    button.className = "day-cell";
    button.type = "button";
    button.setAttribute("aria-label", `${dateFormatter.format(date)}${mood ? `, mood ${mood.label}` : ", belum direkodkan"}`);
    button.setAttribute("aria-pressed", String(key === dateKey(selectedDate)));
    if (key === dateKey(selectedDate)) button.classList.add("selected");
    if (key === dateKey(today)) button.classList.add("today");
    button.disabled = isFuture;

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = String(day);
    const emoji = document.createElement("span");
    emoji.className = "day-emoji";
    emoji.textContent = mood ? mood.emoji : "";
    button.append(dayNumber, emoji);
    button.addEventListener("click", () => {
      selectedDate = date;
      render();
    });
    calendarGrid.append(button);
  }
}

function renderMoodPicker() {
  const selectedKey = dateKey(selectedDate);
  const selectedMood = moods.find((mood) => mood.id === entries[selectedKey]);
  document.querySelector("#selected-date-title").textContent =
    selectedKey === dateKey(today) ? "Mood hari ini" : dateFormatter.format(selectedDate);
  moodOptions.replaceChildren();

  moods.forEach((mood) => {
    const button = document.createElement("button");
    button.className = "mood-option";
    button.type = "button";
    button.setAttribute("aria-pressed", String(selectedMood?.id === mood.id));
    button.setAttribute("aria-label", `Pilih mood ${mood.label}`);
    button.disabled = selectedDate > today;
    if (selectedMood?.id === mood.id) button.classList.add("active");

    const emoji = document.createElement("span");
    emoji.className = "mood-emoji";
    emoji.textContent = mood.emoji;
    const label = document.createElement("span");
    label.className = "mood-label";
    label.textContent = mood.label;
    button.append(emoji, label);
    button.addEventListener("click", () => {
      entries[selectedKey] = mood.id;
      saveEntries();
      render();
    });
    moodOptions.append(button);
  });

  const clearButton = document.querySelector("#clear-mood");
  clearButton.hidden = !selectedMood || selectedDate > today;
  clearButton.textContent = selectedKey === dateKey(today) ? "Padam mood hari ini" : "Padam mood ini";
}

function clearMood() {
  const key = dateKey(selectedDate);
  if (!entries[key]) return;
  delete entries[key];
  saveEntries();
  render();
}

function renderSummary() {
  const monthKey = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, "0")}-`;
  const counts = new Map(moods.map((mood) => [mood.id, 0]));
  Object.entries(entries).forEach(([key, moodId]) => {
    if (key.startsWith(monthKey) && counts.has(moodId)) counts.set(moodId, counts.get(moodId) + 1);
  });

  const total = [...counts.values()].reduce((sum, count) => sum + count, 0);
  if (total === 0) {
    summary.innerHTML = `<div class="empty-summary"><span class="empty-emoji" aria-hidden="true">🌱</span><strong>Ruang ini masih kosong</strong><p>Catat mood harian untuk melihat corak perasaan anda sepanjang bulan.</p></div>`;
    return;
  }

  const highestCount = Math.max(...counts.values());
  const leaders = moods.filter((mood) => counts.get(mood.id) === highestCount);
  const top = leaders[0];
  const topLabel = leaders.map((mood) => mood.label).join(" & ");
  const entriesMarkup = moods
    .filter((mood) => counts.get(mood.id) > 0)
    .sort((a, b) => counts.get(b.id) - counts.get(a.id) || moods.indexOf(a) - moods.indexOf(b))
    .map((mood) => {
      const count = counts.get(mood.id);
      const percentage = Math.round((count / total) * 100);
      return `<div class="breakdown-item">
        <div class="breakdown-top"><span aria-hidden="true">${mood.emoji}</span><strong>${mood.label}</strong><span class="breakdown-count">${count} hari · ${percentage}%</span></div>
        <div class="progress-track" aria-hidden="true"><div class="progress-fill" style="width:${percentage}%;--mood-color:${mood.color}"></div></div>
        <p class="breakdown-comment">${mood.comment}</p>
      </div>`;
    }).join("");
  summary.innerHTML = `
    <p class="monthly-total"><strong>${total} catatan</strong> bulan ini</p>
    <div class="top-mood">
      <span class="top-mood-emoji" aria-hidden="true">${top.emoji}</span>
      <span><span class="top-mood-label">Paling kerap dirasa</span><span class="top-mood-name">${topLabel}</span></span>
      <span class="top-mood-count">${highestCount}<span class="sr-only"> hari</span></span>
    </div>
    <div class="mood-breakdown">${entriesMarkup}</div>`;
}

function renderInspiration() {
  const selectedMood = moods.find((mood) => mood.id === entries[dateKey(selectedDate)]);
  const topMood = getTopMoodForMonth();
  const mood = selectedMood || topMood;
  document.querySelector("#quote-text").textContent = mood ? mood.quote : "Perasaan anda layak diberi ruang, satu hari pada satu masa.";
  document.querySelector("#quote-attribution").textContent = mood ? mood.attribution : "— Nota untuk diri sendiri";
  document.querySelector("#activity-copy").textContent = mood
    ? mood.activity
    : "Pilih mood anda untuk menerima cadangan aktiviti kecil yang sesuai.";
}

function getTopMoodForMonth() {
  const monthKey = `${visibleMonth.getFullYear()}-${String(visibleMonth.getMonth() + 1).padStart(2, "0")}-`;
  const counts = moods.map((mood) => ({
    mood,
    count: Object.entries(entries).filter(([key, value]) => key.startsWith(monthKey) && value === mood.id).length
  }));
  const top = counts.reduce((best, item) => item.count > best.count ? item : best, { mood: null, count: 0 });
  return top.count ? top.mood : null;
}

function updateMonthControls() {
  const nextMonth = document.querySelector("#next-month");
  const visibleIsCurrent = visibleMonth.getFullYear() === today.getFullYear() && visibleMonth.getMonth() === today.getMonth();
  nextMonth.disabled = visibleMonth > today || visibleIsCurrent;
}

render();
