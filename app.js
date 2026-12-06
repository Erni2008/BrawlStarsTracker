const BSINFO_BASE = "https://api.bsinfox.com";
const ROTATION_URL = "./data/rotation.json";
const STORAGE_KEY = "brawl_tracker_pwa_state_v1";

const i18n = {
  ru: {
    eyebrow: "Brawl Stars companion",
    appTitle: "Трекер кубков",
    appSubtitle: "Без токена: снимки профиля, бравлеры, карты и дневная динамика прямо на iPhone.",
    install: "Установить",
    playerTag: "Player tag",
    syncInterval: "Интервал, мин",
    syncNow: "Обновить",
    statusReady: "Введи тег и сделай первый снимок.",
    tabDashboard: "Главная",
    tabBrawlers: "Бравлеры",
    tabMaps: "Карты",
    tabHistory: "История",
    tabSettings: "Настройки",
    today: "Сегодня",
    todayHint: "по снимкам профиля",
    currentTrophies: "Кубки",
    wins: "Победы",
    losses: "Поражения",
    lossesHint: "оценка по минусу кубков",
    quickCoach: "Быстрый коуч",
    quickCoachHint: "Что стоит сделать дальше по последним данным.",
    recentChanges: "Последние изменения",
    recentChangesHint: "Сравнение двух последних снимков.",
    brawlersTitle: "Бравлеры",
    brawlersHint: "Кубки, сила, ранг и прогресс каждого персонажа.",
    sortTrophies: "Кубки",
    sortPower: "Сила",
    sortRank: "Ранг",
    sortName: "Имя",
    liveTitle: "Катки в реальном времени",
    liveHint: "Включи Live и играй — каждая катка появится здесь.",
    liveSession: "За сессию",
    liveMatches: "Каток",
    liveWL: "Победы / поражения",
    liveOn: "Live включён · проверка каждые 20 сек",
    liveOff: "Live выключен",
    liveNeedTag: "Сначала введи тег игрока.",
    liveEmpty: "Пока каток нет. Сыграй бой — результат появится через ~20 сек после конца боя.",
    liveError: "Нет связи с сервером, пробую снова…",
    liveStreak: "серия",
    liveAccounts: "аккаунтов",
    addAccount: "Аккаунт",
    addAccountHint: "Тег нового аккаунта и ↻",
    removeAccount: "Удалить аккаунт",
    removeAccountConfirm: "Удалить аккаунт и всю его историю:",
    accountSwitched: "Аккаунт",
    currentMaps: "Сейчас в игре",
    currentMapsHint: "Живая ротация из официального API Supercell.",
    mapsUpdated: "Обновлено",
    endsIn: "Закончится через",
    startsIn: "Начнётся через",
    noUpcoming: "Следующие карты пока не объявлены.",
    mapsUnavailable: "Ротация карт сейчас недоступна. Попробуй позже.",
    upcomingMaps: "Следующие карты",
    upcomingMapsHint: "Отдельный список будущей ротации.",
    historyTitle: "История кубков",
    historyHint: "Каждый столбец показывает дельту за день.",
    snapshotsTitle: "Снимки",
    snapshotsHint: "Данные хранятся локально в браузере.",
    clear: "Очистить",
    noSnapshots: "Пока нет снимков. Нажми «Обновить».",
    noChanges: "Изменения появятся после второго снимка.",
    noMaps: "Карты пока не загрузились.",
    syncing: "Запрашиваю публичный профиль...",
    synced: "Снимок сохранен.",
    syncError: "Не удалось обновить данные",
    mapsError: "Карты временно недоступны",
    installHint: "На iPhone: Safari -> Поделиться -> На экран «Домой».",
    brawlerGoal: "Цель бравлеров",
    pushGoal: "Ближайшая цель",
    goodDay: "Хороший день",
    recovery: "Восстановление",
    stable: "Стабильно",
    trophies: "кубков",
    power: "сила",
    rank: "ранг",
    best: "пик",
    openMap: "Открыть карту",
    now: "сейчас",
    soon: "скоро",
    total: "всего",
    profile: "Профиль",
    clearConfirm: "Очистить локальную историю снимков?",
    settingsTitle: "Настройки",
    settingsHint: "PWA-версия хранит историю локально на этом устройстве.",
    goalTitle: "Цель",
    goalDetail: "личный план",
    goalHint: "Поставь цель по кубкам. Приложение покажет прогресс, остаток и примерный темп.",
    calendarTitle: "Календарь",
    calendarDetail: "последние дни",
    calendarHint: "Каждая клетка - день. Зелёный день в плюс, красный день в минус.",
    remaining: "осталось",
    progress: "прогресс",
    pace: "темп",
    open: "Открыть",
    collapse: "Свернуть",
    level: "уровень",
    ranked: "ranked",
    club: "клуб",
    winStreak: "лучший streak"
  },
  en: {
    eyebrow: "Brawl Stars companion",
    appTitle: "Trophy tracker",
    appSubtitle: "Tokenless profile snapshots, brawlers, maps, and daily progress on iPhone.",
    install: "Install",
    playerTag: "Player tag",
    syncInterval: "Interval, min",
    syncNow: "Sync",
    statusReady: "Enter a tag and take the first snapshot.",
    tabDashboard: "Home",
    tabBrawlers: "Brawlers",
    tabMaps: "Maps",
    tabHistory: "History",
    tabSettings: "Settings",
    today: "Today",
    todayHint: "from profile snapshots",
    currentTrophies: "Trophies",
    wins: "Wins",
    losses: "Losses",
    lossesHint: "estimated from trophy drops",
    quickCoach: "Quick coach",
    quickCoachHint: "What to do next based on recent data.",
    recentChanges: "Recent changes",
    recentChangesHint: "Comparison of the two latest snapshots.",
    brawlersTitle: "Brawlers",
    brawlersHint: "Trophies, power, rank, and progress for each character.",
    sortTrophies: "Trophies",
    sortPower: "Power",
    sortRank: "Rank",
    sortName: "Name",
    liveTitle: "Live matches",
    liveHint: "Turn on Live and play — every match shows up here.",
    liveSession: "Session",
    liveMatches: "Matches",
    liveWL: "Wins / losses",
    liveOn: "Live on · checking every 20 s",
    liveOff: "Live off",
    liveNeedTag: "Enter a player tag first.",
    liveEmpty: "No matches yet. Play a game — it appears ~20 s after the battle ends.",
    liveError: "Connection problem, retrying…",
    liveStreak: "streak",
    liveAccounts: "accounts",
    addAccount: "Account",
    addAccountHint: "New account tag, then ↻",
    removeAccount: "Remove account",
    removeAccountConfirm: "Remove the account and all its history:",
    accountSwitched: "Account",
    currentMaps: "Live maps",
    currentMapsHint: "Live rotation from the official Supercell API.",
    mapsUpdated: "Updated",
    endsIn: "Ends in",
    startsIn: "Starts in",
    noUpcoming: "Upcoming maps are not announced yet.",
    mapsUnavailable: "Map rotation is unavailable right now. Try again later.",
    upcomingMaps: "Upcoming maps",
    upcomingMapsHint: "Future rotation separated from live maps.",
    historyTitle: "Trophy history",
    historyHint: "Each bar shows the daily delta.",
    snapshotsTitle: "Snapshots",
    snapshotsHint: "Data is stored locally in this browser.",
    clear: "Clear",
    noSnapshots: "No snapshots yet. Tap Sync.",
    noChanges: "Changes appear after the second snapshot.",
    noMaps: "Maps have not loaded yet.",
    syncing: "Fetching public profile...",
    synced: "Snapshot saved.",
    syncError: "Could not sync data",
    mapsError: "Maps are temporarily unavailable",
    installHint: "On iPhone: Safari -> Share -> Add to Home Screen.",
    brawlerGoal: "Brawler goal",
    pushGoal: "Closest goal",
    goodDay: "Good day",
    recovery: "Recovery",
    stable: "Stable",
    trophies: "trophies",
    power: "power",
    rank: "rank",
    best: "best",
    openMap: "Open map",
    now: "now",
    soon: "soon",
    total: "total",
    profile: "Profile",
    clearConfirm: "Clear local snapshot history?",
    settingsTitle: "Settings",
    settingsHint: "The PWA stores history locally on this device.",
    goalTitle: "Goal",
    goalDetail: "personal plan",
    goalHint: "Set a trophy goal. The app shows progress, remaining trophies, and estimated pace.",
    calendarTitle: "Calendar",
    calendarDetail: "recent days",
    calendarHint: "Each cell is a day. Green is positive, red is negative.",
    remaining: "remaining",
    progress: "progress",
    pace: "pace",
    open: "Open",
    collapse: "Collapse",
    level: "level",
    ranked: "ranked",
    club: "club",
    winStreak: "best streak"
  }
};

const modeTranslations = {
  "super hockey": ["Супер-хоккей", "Super Hockey"],
  "air hockey": ["Аэрохоккей", "Air Hockey"],
  "trio showdown": ["Тройное столкновение", "Trio Showdown"],
  "brawl arena": ["Арена", "Brawl Arena"],
  "basket brawl": ["Баскетбол", "Basket Brawl"],
  "deathmatch5v5": ["Схватка 5 на 5", "Deathmatch 5v5"],
  "knockout5 v5": ["Нокаут 5 на 5", "Knockout 5v5"],
  "knockout5v5": ["Нокаут 5 на 5", "Knockout 5v5"],
  "brawl ball5v5": ["Броулбол 5 на 5", "Brawl Ball 5v5"],
  "gem grab5v5": ["Захват кристаллов 5 на 5", "Gem Grab 5v5"],
  "gem grab": ["Захват кристаллов", "Gem Grab"],
  showdown: ["Столкновение", "Showdown"],
  "solo showdown": ["Одиночное столкновение", "Solo Showdown"],
  "duo showdown": ["Парное столкновение", "Duo Showdown"],
  brawlball: ["Броулбол", "Brawl Ball"],
  "brawl ball": ["Броулбол", "Brawl Ball"],
  heist: ["Ограбление", "Heist"],
  bounty: ["Награда за поимку", "Bounty"],
  knockout: ["Нокаут", "Knockout"],
  hotzone: ["Горячая зона", "Hot Zone"],
  "hot zone": ["Горячая зона", "Hot Zone"],
  wipeout: ["Зачистка", "Wipeout"],
  basketbrawl: ["Баскетбой", "Basket Brawl"],
  duels: ["Дуэли", "Duels"]
};

const els = {
  setupForm: document.querySelector("#setupForm"),
  playerTagInput: document.querySelector("#playerTagInput"),
  intervalInput: document.querySelector("#intervalInput"),
  syncButton: document.querySelector("#syncButton"),
  languageButton: document.querySelector("#languageButton"),
  installButton: document.querySelector("#installButton"),
  statusDot: document.querySelector("#statusDot"),
  statusText: document.querySelector("#statusText"),
  tabs: document.querySelectorAll(".tab"),
  panels: document.querySelectorAll(".tab-panel"),
  todayDelta: document.querySelector("#todayDelta"),
  goalInput: document.querySelector("#goalInput"),
  suggestGoalButton: document.querySelector("#suggestGoalButton"),
  goalPanel: document.querySelector("#goalPanel"),
  calendarGrid: document.querySelector("#calendarGrid"),
  profileStats: document.querySelector("#profileStats"),
  currentTrophies: document.querySelector("#currentTrophies"),
  playerName: document.querySelector("#playerName"),
  accountMark: document.querySelector("#accountMark"),
  heroPlayerName: document.querySelector("#heroPlayerName"),
  heroPlayerTag: document.querySelector("#heroPlayerTag"),
  heroTrophies: document.querySelector("#heroTrophies"),
  winsTotal: document.querySelector("#winsTotal"),
  winsSplit: document.querySelector("#winsSplit"),
  lossEstimate: document.querySelector("#lossEstimate"),
  lastSync: document.querySelector("#lastSync"),
  coachList: document.querySelector("#coachList"),
  recentChanges: document.querySelector("#recentChanges"),
  brawlerSort: document.querySelector("#brawlerSort"),
  brawlerList: document.querySelector("#brawlerList"),
  currentMaps: document.querySelector("#currentMaps"),
  upcomingMaps: document.querySelector("#upcomingMaps"),
  historyChart: document.querySelector("#historyChart"),
  homeHistoryChart: document.querySelector("#homeHistoryChart"),
  snapshotList: document.querySelector("#snapshotList"),
  clearButton: document.querySelector("#clearButton"),
  settingsClearButton: document.querySelector("#settingsClearButton"),
  manualInstallButton: document.querySelector("#manualInstallButton"),
  mapDialog: document.querySelector("#mapDialog"),
  closeMapDialog: document.querySelector("#closeMapDialog"),
  mapPreview: document.querySelector("#mapPreview"),
  mapDialogTitle: document.querySelector("#mapDialogTitle"),
  mapDialogMode: document.querySelector("#mapDialogMode")
};

let deferredInstallPrompt = null;
let state = loadState();

function loadState() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {}; } catch {}
  const next = {
    language: saved.language || "ru",
    playerTag: saved.playerTag || "",
    syncIntervalMinutes: saved.syncIntervalMinutes || 10,
    trophyGoal: saved.trophyGoal || null,
    maps: saved.maps && Array.isArray(saved.maps.events) ? saved.maps : { events: [], fetchedAt: null },
    live: { on: Boolean(saved.live?.on), manualOff: Boolean(saved.live?.manualOff), sessionStart: saved.live?.sessionStart || null },
    accounts: saved.accounts && typeof saved.accounts === "object" ? saved.accounts : {}
  };
  // Migrate the old single-account layout.
  if (next.playerTag && !next.accounts[next.playerTag]) {
    next.accounts[next.playerTag] = {
      tag: next.playerTag,
      name: saved.snapshots?.at?.(-1)?.name || "",
      snapshots: Array.isArray(saved.snapshots) ? saved.snapshots : [],
      matches: Array.isArray(saved.live?.matches) ? saved.live.matches : []
    };
  }
  for (const acc of Object.values(next.accounts)) {
    acc.snapshots = Array.isArray(acc.snapshots) ? acc.snapshots : [];
    acc.matches = Array.isArray(acc.matches) ? acc.matches : [];
    compactAccount(acc);
  }
  // Views onto the active account (non-enumerable, so they are not saved twice).
  const empty = () => ({ snapshots: [], matches: [] });
  Object.defineProperty(next, "snapshots", {
    get: () => next.accounts[next.playerTag]?.snapshots || empty().snapshots,
    set: (value) => { if (next.accounts[next.playerTag]) next.accounts[next.playerTag].snapshots = value; }
  });
  Object.defineProperty(next.live, "matches", {
    get: () => next.accounts[next.playerTag]?.matches || empty().matches,
    set: (value) => { if (next.accounts[next.playerTag]) next.accounts[next.playerTag].matches = value; }
  });
  return next;
}

function ensureAccount(tag) {
  tag = normalizeTag(tag);
  if (!state.accounts[tag]) state.accounts[tag] = { tag, name: "", snapshots: [], matches: [] };
  return state.accounts[tag];
}

function accountTags() {
  return Object.keys(state.accounts);
}

// Older snapshots only need per-brawler trophies (for deltas); full details live in the latest one.
function compactSnapshot(snapshot) {
  if (!snapshot?.brawlers?.length || snapshot.compact) return snapshot;
  return { ...snapshot, compact: true, brawlers: snapshot.brawlers.map((b) => ({ id: b.id, trophies: b.trophies })) };
}

function compactAccount(acc) {
  acc.snapshots = acc.snapshots.map((snap, i, all) => (i === all.length - 1 ? snap : compactSnapshot(snap)));
  acc.matches = acc.matches.slice(0, 300);
}

function saveState() {
  for (let attempt = 0; attempt < 6; attempt++) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return;
    } catch (error) {
      // Storage full: shrink the oldest history of every account and retry instead of failing.
      for (const acc of Object.values(state.accounts)) {
        compactAccount(acc);
        const keep = Math.max(20, Math.floor(acc.snapshots.length * 0.6));
        acc.snapshots = acc.snapshots.slice(-keep);
        acc.matches = acc.matches.slice(0, Math.max(50, Math.floor(acc.matches.length * 0.6)));
      }
    }
  }
}

function t(key) {
  return i18n[state.language][key] || i18n.ru[key] || key;
}

function localizeMode(mode) {
  const pair = modeTranslations[String(mode || "").toLowerCase()];
  if (!pair) return mode || "-";
  return state.language === "ru" ? pair[0] : pair[1];
}

function normalizeTag(tag) {
  const clean = String(tag || "").trim().toUpperCase().replaceAll("O", "0");
  return clean.startsWith("#") ? clean : `#${clean}`;
}

function encodeTag(tag) {
  return encodeURIComponent(normalizeTag(tag).replace("#", ""));
}

function setStatus(kind, text) {
  els.statusDot.className = `status-dot ${kind || ""}`;
  els.statusText.textContent = text;
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString(state.language === "ru" ? "ru-RU" : "en-US");
}

function formatDelta(value) {
  const number = Number(value || 0);
  return number > 0 ? `+${number}` : `${number}`;
}

function deltaClass(value) {
  const number = Number(value || 0);
  if (number > 0) return "positive";
  if (number < 0) return "negative";
  return "neutral";
}

function snapshotDate(snapshot) {
  return new Date(snapshot.capturedAt);
}

function dayKey(date) {
  return date.toISOString().slice(0, 10);
}

function sameLocalDay(a, b = new Date()) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function latestSnapshot() {
  return state.snapshots.at(-1) || null;
}

function previousSnapshot() {
  return state.snapshots.at(-2) || null;
}

function todayBaseline() {
  const todaySnapshots = state.snapshots.filter((snapshot) => sameLocalDay(snapshotDate(snapshot)));
  return todaySnapshots[0] || state.snapshots.findLast((snapshot) => !sameLocalDay(snapshotDate(snapshot))) || state.snapshots[0] || null;
}

function computeBrawlerChanges(current, baseline) {
  if (!current || !baseline) return [];
  const previousById = new Map((baseline.brawlers || []).map((item) => [item.id || item.name, item]));
  return (current.brawlers || [])
    .map((item) => {
      const old = previousById.get(item.id || item.name);
      if (!old) return null;
      const delta = Number(item.trophies || 0) - Number(old.trophies || 0);
      if (!delta) return null;
      return { ...item, previousTrophies: old.trophies || 0, delta };
    })
    .filter(Boolean)
    .sort((a, b) => Math.abs(b.delta) - Math.abs(a.delta));
}

function estimateLosses(changes) {
  const visibleLostTrophies = changes.filter((item) => item.delta < 0).reduce((sum, item) => sum + Math.abs(item.delta), 0);
  return {
    count: Math.max(0, Math.round(visibleLostTrophies / 8)),
    visibleLostTrophies
  };
}

function translate() {
  document.documentElement.lang = state.language;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  els.languageButton.textContent = state.language === "ru" ? "EN" : "RU";
}

function render() {
  translate();
  els.playerTagInput.value = state.playerTag;
  els.intervalInput.value = state.syncIntervalMinutes;
  els.goalInput.value = state.trophyGoal || "";

  const latest = latestSnapshot();
  const baseline = todayBaseline();
  const recentBaseline = previousSnapshot();
  const todayDelta = latest && baseline ? Number(latest.trophies || 0) - Number(baseline.trophies || 0) : 0;
  const recentChanges = computeBrawlerChanges(latest, recentBaseline);
  const todayChanges = computeBrawlerChanges(latest, baseline);
  const losses = estimateLosses(recentChanges);

  els.todayDelta.textContent = formatDelta(todayDelta);
  els.todayDelta.className = deltaClass(todayDelta);
  els.currentTrophies.textContent = latest ? formatNumber(latest.trophies) : "-";
  els.playerName.textContent = latest ? `${latest.name} · ${latest.tag}` : t("noSnapshots");
  els.accountMark.textContent = latest?.name ? latest.name.slice(0, 2).toUpperCase() : "BS";
  els.heroPlayerName.textContent = latest?.name || "Player";
  els.heroPlayerTag.textContent = latest?.tag || state.playerTag || "#R2UCLQVRU";
  els.heroTrophies.textContent = latest ? formatNumber(latest.trophies) : "-";

  const wins = latest ? Number(latest.threeVsThreeVictories || 0) + Number(latest.soloVictories || 0) + Number(latest.duoVictories || 0) : 0;
  els.winsTotal.textContent = formatNumber(wins);
  els.winsSplit.textContent = latest ? `3v3 ${formatNumber(latest.threeVsThreeVictories)} · solo ${formatNumber(latest.soloVictories)} · duo ${formatNumber(latest.duoVictories)}` : "3v3 0 · solo 0 · duo 0";
  els.lossEstimate.textContent = `~${losses.count}`;
  els.lastSync.textContent = latest ? new Date(latest.capturedAt).toLocaleString(state.language === "ru" ? "ru-RU" : "en-US", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "-";

  renderCoach(latest, todayDelta, todayChanges, losses);
  renderGoal(latest, todayDelta);
  renderCalendar();
  renderProfileStats(latest);
  renderChanges(recentChanges);
  renderBrawlers(latest);
  renderMaps();
  renderHistory();
  renderSnapshots();
}

function suggestedGoal(latest) {
  if (!latest) return 1000;
  return Math.ceil((Number(latest.trophies || 0) + 1) / 1000) * 1000;
}

function renderGoal(latest, todayDelta) {
  if (!latest) {
    els.goalPanel.innerHTML = `<div class="empty">${t("noSnapshots")}</div>`;
    return;
  }
  const target = Number(state.trophyGoal || suggestedGoal(latest));
  const current = Number(latest.trophies || 0);
  const remaining = Math.max(0, target - current);
  const progress = Math.max(0, Math.min(100, Math.round((current / Math.max(target, 1)) * 100)));
  const days = todayDelta > 0 && remaining > 0 ? Math.ceil(remaining / todayDelta) : null;
  els.goalPanel.innerHTML = `
    <div class="goal-topline">
      <strong>${formatNumber(current)} / ${formatNumber(target)}</strong>
      <span>${progress}% ${t("progress")}</span>
    </div>
    <div class="goal-bar"><i style="width:${progress}%"></i></div>
    <div class="goal-stats">
      <span>${t("remaining")}: <b>${formatNumber(remaining)}</b></span>
      <span>${t("pace")}: <b>${todayDelta > 0 ? `+${todayDelta}` : "0"}</b></span>
      <span>${days ? `${days}d` : "-"}</span>
    </div>
  `;
}

function historyRows() {
  const byDay = new Map();
  state.snapshots.forEach((snapshot) => {
    const key = dayKey(snapshotDate(snapshot));
    if (!byDay.has(key)) byDay.set(key, []);
    byDay.get(key).push(snapshot);
  });
  return Array.from(byDay.entries()).slice(-30).map(([day, snapshots]) => ({
    day,
    delta: Number(snapshots.at(-1)?.trophies || 0) - Number(snapshots[0]?.trophies || 0)
  }));
}

function renderCalendar() {
  const rows = historyRows().slice(-30);
  if (!rows.length) {
    els.calendarGrid.innerHTML = `<div class="empty">${t("noSnapshots")}</div>`;
    return;
  }
  els.calendarGrid.innerHTML = rows.map((row) => `
    <div class="calendar-cell ${deltaClass(row.delta)}" title="${row.day}: ${formatDelta(row.delta)}">
      <span>${row.day.slice(8)}</span>
      <b>${formatDelta(row.delta)}</b>
    </div>
  `).join("");
}

function renderProfileStats(latest) {
  if (!latest) {
    els.profileStats.innerHTML = `<div class="empty">${t("noSnapshots")}</div>`;
    return;
  }
  const rows = [
    [t("currentTrophies"), formatNumber(latest.trophies)],
    [t("best"), formatNumber(latest.highestTrophies)],
    [t("level"), formatNumber(latest.expLevel)],
    [t("ranked"), latest.rankedPoints ? formatNumber(latest.rankedPoints) : latest.ranked || "-"],
    ["3v3", formatNumber(latest.threeVsThreeVictories)],
    ["Solo", formatNumber(latest.soloVictories)],
    ["Duo", formatNumber(latest.duoVictories)],
    [t("winStreak"), latest.highestWinStreak || "-"]
  ];
  els.profileStats.innerHTML = rows.map(([title, value]) => `
    <div class="profile-stat">
      <span>${title}</span>
      <strong>${value}</strong>
    </div>
  `).join("");
}

function renderCoach(latest, todayDelta, changes, losses) {
  const rows = [];
  if (!latest) {
    rows.push([t("profile"), t("installHint"), "sparkles"]);
  } else if (todayDelta > 0) {
    rows.push([t("goodDay"), `${formatDelta(todayDelta)} ${t("trophies")} ${t("today").toLowerCase()}.`, "chart-line"]);
  } else if (todayDelta < 0) {
    rows.push([t("recovery"), `${Math.abs(todayDelta)} ${t("trophies")} ${state.language === "ru" ? "нужно вернуть до нуля дня." : "to recover today's balance."}`, "rotate-ccw"]);
  } else {
    rows.push([t("stable"), state.language === "ru" ? "Сделай еще один снимок после пуша." : "Take another snapshot after a push session.", "gauge"]);
  }

  const target = (latest?.brawlers || []).slice().sort((a, b) => (b.trophies || 0) - (a.trophies || 0)).find((brawler) => (brawler.trophies || 0) % 50 >= 35);
  if (target) {
    const nextGoal = Math.ceil((target.trophies + 1) / 50) * 50;
    rows.push([t("pushGoal"), `${target.name}: ${target.trophies} -> ${nextGoal}`, "target"]);
  }

  if (changes.length) {
    const best = changes[0];
    rows.push([t("brawlerGoal"), `${best.name}: ${formatDelta(best.delta)} ${t("trophies")}`, "zap"]);
  }

  if (losses.visibleLostTrophies > 0) {
    rows.push([t("losses"), `${state.language === "ru" ? "Потеряно видно" : "Visible lost"}: ${losses.visibleLostTrophies} ${t("trophies")}.`, "shield-alert"]);
  }

  els.coachList.innerHTML = rows.map(([title, detail]) => `
    <div class="coach-card">
      <strong>${title}</strong>
      <span>${detail}</span>
    </div>
  `).join("");
}

function renderChanges(changes) {
  if (!changes.length) {
    els.recentChanges.innerHTML = `<div class="empty">${t("noChanges")}</div>`;
    return;
  }
  els.recentChanges.innerHTML = changes.slice(0, 8).map((item) => `
    <div class="row">
      <div>
        <strong>${item.name}</strong>
        <span>${item.previousTrophies} -> ${item.trophies} · ${t("power")} ${item.power || "-"}</span>
      </div>
      <b class="${deltaClass(item.delta)}">${formatDelta(item.delta)}</b>
    </div>
  `).join("");
}

function renderBrawlers(latest) {
  if (!latest?.brawlers?.length) {
    els.brawlerList.innerHTML = `<div class="empty">${t("noSnapshots")}</div>`;
    return;
  }
  const sortKey = els.brawlerSort.value;
  const items = latest.brawlers.slice().sort((a, b) => {
    if (sortKey === "name") return String(a.name).localeCompare(String(b.name));
    return Number(b[sortKey] || 0) - Number(a[sortKey] || 0);
  });
  const maxTrophies = Math.max(1, ...items.map((item) => Number(item.trophies || 0)));
  els.brawlerList.innerHTML = items.map((item) => {
    const progress = Math.max(4, Math.round((Number(item.trophies || 0) / maxTrophies) * 100));
    const image = item.id ? `https://cdn.brawlify.com/brawlers/borderless/${item.id}.png` : "";
    return `
      <article class="brawler-card">
        <div class="brawler-avatar">${image ? `<img src="${image}" alt="${item.name}" loading="lazy">` : `<span>${String(item.name || "?").slice(0, 1)}</span>`}</div>
        <div class="brawler-body">
          <div class="brawler-title">
            <strong>${item.name}</strong>
            <b>${formatNumber(item.trophies)}</b>
          </div>
          <div class="chip-row">
            <span>${t("power")} ${item.power || "-"}</span>
            <span>${t("rank")} ${item.rank || "-"}</span>
            <span>${t("best")} ${formatNumber(item.highestTrophies || 0)}</span>
            <span>SP ${item.starPowers || 0}</span>
            <span>G ${item.gadgets || 0}</span>
            <span>Gear ${item.gears || 0}</span>
            <span>H ${item.hyperCharges || 0}</span>
          </div>
          <div class="progress"><i style="width:${progress}%"></i></div>
        </div>
      </article>
    `;
  }).join("");
}

function splitRotation(now = Date.now()) {
  const events = (state.maps.events || []).filter((e) => e && e.endTime && Date.parse(e.endTime) > now);
  const current = events.filter((e) => !e.startTime || Date.parse(e.startTime) <= now);
  const upcoming = events.filter((e) => e.startTime && Date.parse(e.startTime) > now)
    .sort((a, b) => Date.parse(a.startTime) - Date.parse(b.startTime));
  const bySlot = (a, b) => (a.slotId ?? 99) - (b.slotId ?? 99);
  return { current: current.sort(bySlot), upcoming };
}

function formatLeft(ms) {
  const min = Math.max(0, Math.round(ms / 60000));
  const h = Math.floor(min / 60), m = min % 60;
  const ru = state.language === "ru";
  if (h >= 24) return `${Math.floor(h / 24)}${ru ? "д" : "d"} ${h % 24}${ru ? "ч" : "h"}`;
  return h ? `${h}${ru ? "ч" : "h"} ${m}${ru ? "м" : "m"}` : `${m}${ru ? "м" : "m"}`;
}

function mapImage(event) {
  return event.mapId ? `https://cdn.brawlify.com/maps/regular/${event.mapId}.png` : "";
}

function modeName(mode) {
  if (!mode) return "";
  const spaced = String(mode).replace(/([a-z])([A-Z])/g, "$1 $2");
  return localizeMode(spaced.charAt(0).toUpperCase() + spaced.slice(1));
}

function renderMaps() {
  const { current, upcoming } = splitRotation();
  state.mapsView = { now: current, soon: upcoming };
  renderMapList(els.currentMaps, current, "now");
  renderMapList(els.upcomingMaps, upcoming, "soon");
  const info = document.querySelector("#mapsUpdated");
  if (info) {
    info.textContent = state.maps.fetchedAt
      ? `${t("mapsUpdated")}: ${new Date(state.maps.fetchedAt).toLocaleString(state.language === "ru" ? "ru-RU" : "en-US")}`
      : "";
  }
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderMapList(container, maps, kind) {
  if (!maps.length) {
    const key = state.maps.reason === "no-token" || state.maps.reason === "fetch-failed" ? "mapsUnavailable" : "noMaps";
    container.innerHTML = `<div class="empty">${t(kind === "soon" && state.maps.ok ? "noUpcoming" : key)}</div>`;
    return;
  }
  const now = Date.now();
  container.innerHTML = maps.map((event, index) => {
    const image = mapImage(event);
    const left = kind === "now"
      ? `${t("endsIn")} ${formatLeft(Date.parse(event.endTime) - now)}`
      : `${t("startsIn")} ${formatLeft(Date.parse(event.startTime) - now)}`;
    return `
      <button class="map-card" type="button" data-map-kind="${kind}" data-map-index="${index}">
        ${image ? `<img src="${image}" alt="${escapeHtml(event.map)}" loading="lazy" onerror="this.remove()">` : ""}
        <span>${escapeHtml(modeName(event.mode))}</span>
        <strong>${escapeHtml(event.map || "-")}</strong>
        <small>${left}</small>
      </button>
    `;
  }).join("");
}

function renderHistory() {
  const rows = historyRows().slice(-14);
  if (!rows.length) {
    const empty = `<div class="empty">${t("noSnapshots")}</div>`;
    els.historyChart.innerHTML = empty;
    els.homeHistoryChart.innerHTML = empty;
    return;
  }
  const maxAbs = Math.max(1, ...rows.map((row) => Math.abs(row.delta)));
  const html = rows.map((row) => {
    const height = Math.max(8, Math.round(Math.abs(row.delta) / maxAbs * 150));
    const label = row.day.slice(5).replace("-", ".");
    return `
      <div class="bar-wrap">
        <div class="bar ${row.delta < 0 ? "negative-bar" : ""}" style="height:${height}px"></div>
        <span>${label}</span>
        <b class="${deltaClass(row.delta)}">${formatDelta(row.delta)}</b>
      </div>
    `;
  }).join("");
  els.historyChart.innerHTML = html;
  els.homeHistoryChart.innerHTML = html;
}

function renderSnapshots() {
  if (!state.snapshots.length) {
    els.snapshotList.innerHTML = `<div class="empty">${t("noSnapshots")}</div>`;
    return;
  }
  els.snapshotList.innerHTML = state.snapshots.slice(-12).reverse().map((snapshot) => `
    <div class="row">
      <div>
        <strong>${snapshot.name}</strong>
        <span>${new Date(snapshot.capturedAt).toLocaleString(state.language === "ru" ? "ru-RU" : "en-US")}</span>
      </div>
      <b>${formatNumber(snapshot.trophies)}</b>
    </div>
  `).join("");
}

async function fetchProfile(tag) {
  const response = await fetch(`${BSINFO_BASE}/players/${encodeTag(tag)}`, {
    headers: { Accept: "application/json" }
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.detail || payload.message || `${t("syncError")}: ${response.status}`);
  }
  const player = payload.data && typeof payload.data === "object" ? payload.data : payload;
  return {
    capturedAt: new Date().toISOString(),
    tag: normalizeTag(player.tag || tag),
    name: player.name || "Unknown",
    trophies: Number(player.trophies || 0),
    highestTrophies: Number(player.highestTrophies || 0),
    expLevel: Number(player.expLevel || 0),
    threeVsThreeVictories: Number(player["3vs3Victories"] || 0),
    soloVictories: Number(player.soloVictories || 0),
    duoVictories: Number(player.duoVictories || 0),
    ranked: player.ranked,
    rankedPoints: player.rankedPoints,
      highestWinStreak: player.highestWinStreak,
      clubName: player.club?.name || "",
    brawlers: (player.brawlers || []).map((brawler) => ({
      id: brawler.id,
      name: brawler.name || "Brawler",
      trophies: Number(brawler.trophies || 0),
      highestTrophies: Number(brawler.highestTrophies || 0),
      power: Number(brawler.power || 0),
      rank: Number(brawler.rank || 0),
      starPowers: (brawler.starPowers || []).length,
      gadgets: (brawler.gadgets || []).length,
      gears: (brawler.gears || []).length,
      hyperCharges: (brawler.hyperCharges || []).length,
      buffies: brawler.buffies || null
    }))
  };
}

async function syncAccount(tag) {
  const profile = await fetchProfile(tag);
  const acc = ensureAccount(tag);
  acc.name = profile.name;
  acc.trophies = profile.trophies;
  const last = acc.snapshots.at(-1);
  const sameDay = last && sameLocalDay(new Date(last.capturedAt), new Date(profile.capturedAt));
  const lastIsDayStart = sameDay && acc.snapshots.filter((x) => sameLocalDay(new Date(x.capturedAt), new Date(profile.capturedAt))).length === 1;
  // Nothing changed since the previous snapshot today: refresh it instead of piling up copies.
  if (sameDay && !lastIsDayStart && last.trophies === profile.trophies) acc.snapshots[acc.snapshots.length - 1] = profile;
  else acc.snapshots = [...acc.snapshots, profile].slice(-240);
  compactAccount(acc);
  saveState();
  return profile;
}

async function syncNow() {
  const tag = normalizeTag(els.playerTagInput.value || state.playerTag);
  if (tag.length < 3) {
    setStatus("bad", t("statusReady"));
    return;
  }
  const isNew = !state.accounts[tag];
  ensureAccount(tag);
  state.playerTag = tag; // a new tag is added as another account and becomes active
  state.syncIntervalMinutes = Number(els.intervalInput.value || 10);
  saveState();
  if (isNew) { delete liveBaselines[tag]; renderAccounts(); }

  els.syncButton.disabled = true;
  setStatus("", t("syncing"));
  try {
    const profile = await syncAccount(tag);
    setStatus("good", `${t("synced")} ${profile.name}: ${formatNumber(profile.trophies)} ${t("trophies")}.`);
    render();
    renderAccounts();
    if (!liveState().on) autoStartLive();
  } catch (error) {
    if (isNew && !state.accounts[tag].snapshots.length) removeAccount(tag, true);
    setStatus("bad", `${t("syncError")}: ${error.message}`);
  } finally {
    els.syncButton.disabled = false;
  }
}

// Background accounts are recorded too: snapshot every saved account, not only the active one.
async function syncAllAccounts() {
  for (const tag of accountTags()) {
    if (tag === state.playerTag) { await syncNow(); continue; }
    try { await syncAccount(tag); } catch {}
  }
  renderAccounts();
}

async function loadMaps() {
  try {
    const response = await fetch(`${ROTATION_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(response.status);
    const payload = await response.json();
    state.maps = {
      ok: Boolean(payload.ok),
      reason: payload.reason || null,
      events: Array.isArray(payload.events) ? payload.events : [],
      fetchedAt: payload.fetchedAt || null
    };
    saveState();
  } catch {
    if (!state.maps.events?.length) setStatus("bad", t("mapsError"));
  }
  renderMaps();
}

function openMap(kind, index) {
  const item = state.mapsView?.[kind]?.[Number(index)];
  if (!item) return;
  els.mapPreview.src = mapImage(item);
  els.mapPreview.alt = item.map || "Map";
  els.mapDialogTitle.textContent = item.map || "-";
  els.mapDialogMode.textContent = modeName(item.mode);
  els.mapDialog.showModal();
}

function bindEvents() {
  els.setupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    syncNow();
  });

  els.languageButton.addEventListener("click", () => {
    state.language = state.language === "ru" ? "en" : "ru";
    saveState();
    render();
  });

  els.tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      els.tabs.forEach((item) => item.classList.toggle("active", item === tab));
      els.panels.forEach((panel) => panel.classList.toggle("active", panel.id === `${tab.dataset.tab}Tab`));
    });
  });

  els.brawlerSort.addEventListener("change", render);
  els.goalInput.addEventListener("change", () => {
    const value = Number(els.goalInput.value || 0);
    state.trophyGoal = value > 0 ? value : null;
    saveState();
    render();
  });

  els.suggestGoalButton.addEventListener("click", () => {
    state.trophyGoal = suggestedGoal(latestSnapshot());
    saveState();
    render();
  });
  els.clearButton.addEventListener("click", () => {
    clearSnapshots();
  });

  els.settingsClearButton.addEventListener("click", () => {
    clearSnapshots();
  });

  els.manualInstallButton.addEventListener("click", () => {
    setStatus("", t("installHint"));
  });

  function clearSnapshots() {
    if (!confirm(t("clearConfirm"))) return;
    state.snapshots = [];
    saveState();
    render();
  }

  document.addEventListener("click", (event) => {
    const card = event.target.closest(".map-card");
    if (card) openMap(card.dataset.mapKind, card.dataset.mapIndex);
  });

  els.closeMapDialog.addEventListener("click", () => els.mapDialog.close());

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    els.installButton.classList.remove("hidden");
  });

  els.installButton.addEventListener("click", async () => {
    if (!deferredInstallPrompt) {
      setStatus("", t("installHint"));
      return;
    }
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    els.installButton.classList.add("hidden");
  });
}

function scheduleAutoSync() {
  window.setInterval(() => {
    if (!accountTags().length) return;
    syncAllAccounts();
  }, Math.max(2, Number(state.syncIntervalMinutes || 10)) * 60_000);
}

// ---------- Live match tracking ----------
// bsinfox has no battle log, but its player endpoint is uncached and live.
// Polling it and diffing per-brawler trophies gives one entry per finished match.
const LIVE_POLL_MS = 20_000;
let liveTimer = null;
const liveBaselines = {}; // tag -> { trophies, brawlers: {id: {trophies, streak}} }

function liveState() {
  return state.live;
}

async function fetchLivePlayer(tag) {
  const res = await fetch(`${BSINFO_BASE}/player/${encodeTag(tag)}?t=${Date.now()}`, { cache: "no-store" });
  if (!res.ok) throw new Error(res.status);
  const data = (await res.json()).data;
  if (!data?.brawlers) throw new Error("bad payload");
  const brawlers = {};
  for (const b of data.brawlers) brawlers[b.id] = { name: b.name, trophies: Number(b.trophies || 0), streak: Number(b.currentWinStreak || 0) };
  return { name: data.name, trophies: Number(data.stats?.trophies || 0), brawlers };
}

function titleCase(name) {
  return String(name || "").toLowerCase().replace(/(^|[\s-])\S/g, (c) => c.toUpperCase());
}

let livePolling = false;

async function pollAccount(tag) {
  const acc = ensureAccount(tag);
  const now = await fetchLivePlayer(tag);
  const base = liveBaselines[tag];
  let found = [];
  if (base) {
    for (const [id, b] of Object.entries(now.brawlers)) {
      const prev = base.brawlers[id];
      if (prev && prev.trophies !== b.trophies) {
        found.push({ at: new Date().toISOString(), brawlerId: Number(id), brawler: titleCase(b.name), delta: b.trophies - prev.trophies, trophies: b.trophies, streak: b.streak, total: now.trophies });
      }
    }
  }
  liveBaselines[tag] = now;
  acc.name = now.name || acc.name;
  acc.trophies = now.trophies;
  if (found.length) acc.matches = [...found, ...acc.matches].slice(0, 300);
  return found;
}

async function livePoll() {
  const live = liveState();
  if (!live.on || document.hidden || livePolling) return;
  livePolling = true;
  let ok = false, newOnActive = [];
  for (const tag of accountTags()) {
    try {
      const found = await pollAccount(tag);
      ok = true;
      if (tag === state.playerTag) newOnActive = found;
    } catch {}
  }
  livePolling = false;
  saveState();
  if (newOnActive.length && navigator.vibrate) navigator.vibrate(newOnActive.some((m) => m.delta > 0) ? 60 : [40, 60, 40]);
  const active = state.accounts[state.playerTag];
  if (active?.trophies) els.heroTrophies.textContent = formatNumber(active.trophies);
  setLiveStatus(ok ? `${t("liveOn")}${accountTags().length > 1 ? ` · ${t("liveAccounts")}: ${accountTags().length}` : ""}` : t("liveError"), ok ? "on" : "bad");
  renderLive();
  renderAccounts();
}

// ---------- Accounts ----------
// A session = the latest run of matches with no pause longer than 30 minutes (and not older than 30 min).
function sessionMatches(acc) {
  const out = [];
  let prev = Date.now();
  for (const m of acc?.matches || []) {
    const at = Date.parse(m.at);
    if (prev - at > 30 * 60_000) break;
    out.push(m);
    prev = at;
  }
  return out;
}

function sessionDelta(acc) {
  return sessionMatches(acc).reduce((a, m) => a + m.delta, 0);
}

function renderAccounts() {
  const bar = document.querySelector("#accountBar");
  if (!bar) return;
  const chips = accountTags().map((tag) => {
    const acc = state.accounts[tag];
    const d = sessionDelta(acc);
    const trophies = acc.trophies ?? acc.snapshots.at(-1)?.trophies;
    return `
      <button type="button" class="account-chip ${tag === state.playerTag ? "active" : ""}" data-account="${escapeHtml(tag)}">
        <strong>${escapeHtml(acc.name || tag)}</strong>
        <span>${trophies != null ? `${formatNumber(trophies)} 🏆` : escapeHtml(tag)}${d ? ` <b class="${deltaClass(d)}">${formatDelta(d)}</b>` : ""}</span>
      </button>`;
  }).join("");
  bar.innerHTML = chips + `<button type="button" class="account-chip add" id="addAccountButton">＋ ${t("addAccount")}</button>`
    + (state.playerTag && state.accounts[state.playerTag] ? `<button type="button" class="account-chip remove" id="removeAccountButton" title="${t("removeAccount")}">✕</button>` : "");
}

function switchAccount(tag) {
  if (!state.accounts[tag] || tag === state.playerTag) return;
  state.playerTag = tag;
  saveState();
  render();
  renderLive();
  renderAccounts();
  const acc = state.accounts[tag];
  setStatus("good", `${t("accountSwitched")}: ${acc.name || tag}`);
}

function removeAccount(tag, silent = false) {
  if (!state.accounts[tag]) return;
  if (!silent && !confirm(`${t("removeAccountConfirm")} ${state.accounts[tag].name || tag}?`)) return;
  delete state.accounts[tag];
  delete liveBaselines[tag];
  if (state.playerTag === tag) state.playerTag = accountTags()[0] || "";
  saveState();
  render();
  renderLive();
  renderAccounts();
}

function bindAccounts() {
  document.querySelector("#accountBar").addEventListener("click", (event) => {
    const chip = event.target.closest(".account-chip");
    if (!chip) return;
    if (chip.id === "addAccountButton") {
      els.playerTagInput.value = "";
      els.playerTagInput.placeholder = t("addAccountHint");
      els.playerTagInput.focus();
      return;
    }
    if (chip.id === "removeAccountButton") { removeAccount(state.playerTag); return; }
    switchAccount(chip.dataset.account);
  });
  renderAccounts();
}

function setLiveStatus(text, kind) {
  const el = document.querySelector("#liveStatus");
  const dot = document.querySelector("#liveDot");
  if (el) el.textContent = text;
  if (dot) dot.className = `live-dot ${kind || ""}`;
}

function renderLive() {
  const live = liveState();
  const feed = document.querySelector("#liveFeed");
  if (!feed) return;
  const toggle = document.querySelector("#liveToggle");
  toggle.classList.toggle("on", live.on);
  toggle.textContent = live.on ? "■ Live" : "▶ Live";
  const session = sessionMatches({ matches: live.matches });
  const sum = session.reduce((a, m) => a + m.delta, 0);
  const sessionEl = document.querySelector("#liveSessionDelta");
  sessionEl.textContent = formatDelta(sum);
  sessionEl.className = deltaClass(sum);
  document.querySelector("#liveMatchCount").textContent = session.length;
  document.querySelector("#liveWL").textContent = `${session.filter((m) => m.delta > 0).length} / ${session.filter((m) => m.delta < 0).length}`;
  if (!live.matches.length) {
    feed.innerHTML = `<div class="empty">${t(live.on ? "liveEmpty" : "liveHint")}</div>`;
    return;
  }
  const locale = state.language === "ru" ? "ru-RU" : "en-US";
  feed.innerHTML = live.matches.slice(0, 30).map((m, i) => `
    <div class="live-row ${m.delta > 0 ? "win" : "loss"} ${i === 0 && Date.now() - Date.parse(m.at) < 60_000 ? "fresh" : ""}">
      <img src="https://cdn.brawlify.com/brawlers/borderless/${m.brawlerId}.png" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <div>
        <strong>${escapeHtml(m.brawler)}</strong>
        <span>${new Date(m.at).toLocaleTimeString(locale, { hour: "2-digit", minute: "2-digit" })} · ${formatNumber(m.trophies)} 🏆${m.streak > 1 ? ` · ${t("liveStreak")} ${m.streak}🔥` : ""}</span>
      </div>
      <b class="${deltaClass(m.delta)}">${formatDelta(m.delta)}</b>
    </div>
  `).join("");
}

function startLive() {
  const live = liveState();
  if (els.playerTagInput.value.trim()) state.playerTag = normalizeTag(els.playerTagInput.value);
  if (normalizeTag(state.playerTag).length < 3) { setLiveStatus(t("liveNeedTag"), "bad"); return; }
  ensureAccount(state.playerTag);
  live.on = true;
  for (const key of Object.keys(liveBaselines)) delete liveBaselines[key];
  saveState();
  clearInterval(liveTimer);
  liveTimer = setInterval(livePoll, LIVE_POLL_MS);
  livePoll();
}

function stopLive() {
  liveState().on = false;
  saveState();
  clearInterval(liveTimer);
  setLiveStatus(t("liveOff"), "");
  renderLive();
}

function bindLive() {
  document.querySelector("#liveToggle").addEventListener("click", () => {
    const live = liveState();
    live.manualOff = live.on; // remember only an explicit "off" from the user
    live.on ? stopLive() : startLive();
  });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && liveState().on) livePoll(); });
  setLiveStatus(t("liveHint"), "");
  renderLive();
  autoStartLive();
}

// Live turns on by itself whenever a tag is known, unless the user switched it off.
function autoStartLive() {
  const live = liveState();
  if (!live.on && !live.manualOff && normalizeTag(state.playerTag).length >= 3) startLive();
  else if (live.on) startLive();
}

async function boot() {
  bindEvents();
  bindAccounts();
  setStatus("", t("statusReady"));
  bindLive();
  render();
  await loadMaps();
  scheduleAutoSync();
  // Re-split by time every minute (maps rotate out on their own) and refetch every 10 min.
  window.setInterval(renderMaps, 60_000);
  window.setInterval(loadMaps, 10 * 60_000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) loadMaps(); });
  // Fresh profile on every open (plus the periodic auto sync).
  if (accountTags().length) syncAllAccounts();
  document.addEventListener("visibilitychange", () => {
    const last = latestSnapshot();
    if (!document.hidden && state.playerTag && (!last || Date.now() - Date.parse(last.capturedAt) > 5 * 60_000)) syncAllAccounts();
  });
  if ("serviceWorker" in navigator) {
    // Auto-update the app itself: check for a new version regularly and reload once it takes over.
    const hadController = Boolean(navigator.serviceWorker.controller);
    let reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      if (hadController && !reloaded) { reloaded = true; location.reload(); }
    });
    navigator.serviceWorker.register("./sw.js").then((reg) => {
      const check = () => reg.update().catch(() => {});
      setInterval(check, 5 * 60_000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
    }).catch(() => {});
  }
}

boot();
