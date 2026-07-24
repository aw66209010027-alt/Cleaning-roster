const STORAGE_KEY = "cleaning-roster-state-v4";
const SESSION_KEY = "cleaning-roster-session-v1";
const STATE_VERSION = 7;
const REPORT_DB_NAME = "cleaning-roster-report-files";
const REPORT_DB_VERSION = 1;
const REPORT_STORE_NAME = "files";
const REPORT_FILE_ACCEPT =
  "image/*,video/*,application/pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.zip";
const MAX_REPORT_FILES_PER_ROW = 10;
const MAX_REPORT_FILE_SIZE = 50 * 1024 * 1024;
const FALLBACK_DATA_URL_LIMIT = 1800000;
const REPORT_REPLACE_BLOCK_MESSAGE = "ลบไฟล์ที่ส่งแล้วก่อนส่งใหม่";
const MAX_WEEKS = 18;

const demoUsers = [
  {
    email: "teacher@cleaning.test",
    password: "teacher123",
    role: "teacher",
    name: "ครูอรทัย ใจดี",
    label: "ครู",
  },
  {
    email: "teacher2@cleaning.test",
    password: "teacher456",
    role: "teacher",
    name: "ครูสมชาย ศรีสุข",
    label: "ครู",
  },
  {
    email: "student@cleaning.test",
    password: "student123",
    role: "student",
    name: "ธนกฤต แสงทอง",
    label: "นักศึกษา",
    room: "ปวช.1",
  },
  {
    email: "student2@cleaning.test",
    password: "student234",
    role: "student",
    name: "กัญญารัตน์ มั่นคง",
    label: "นักศึกษา",
    room: "ปวช.2",
  },
  {
    email: "student3@cleaning.test",
    password: "student345",
    role: "student",
    name: "ปิยวัฒน์ รุ่งเรือง",
    label: "นักศึกษา",
    room: "ปวช.3",
  },
  {
    email: "student4@cleaning.test",
    password: "student456",
    role: "student",
    name: "ศิรินภา ใจกล้า",
    label: "นักศึกษา",
    room: "ปวส.1",
  },
  {
    email: "student5@cleaning.test",
    password: "student567",
    role: "student",
    name: "ณัฐวุฒิ พรมมา",
    label: "นักศึกษา",
    room: "ปวส.2",
  },
  {
    email: "student6@cleaning.test",
    password: "student678",
    role: "student",
    name: "วรัญญา ทองดี",
    label: "นักศึกษา",
    room: "ปวส.2",
  },
];

const weekdays = [
  { value: "0", short: "อา.", long: "อาทิตย์" },
  { value: "1", short: "จ.", long: "จันทร์" },
  { value: "2", short: "อ.", long: "อังคาร" },
  { value: "3", short: "พ.", long: "พุธ" },
  { value: "4", short: "พฤ.", long: "พฤหัสบดี" },
  { value: "5", short: "ศ.", long: "ศุกร์" },
  { value: "6", short: "ส.", long: "เสาร์" },
];

const statusOptions = [
  { value: "pending", label: "รอรายงาน" },
  { value: "submitted", label: "รอตรวจ" },
  { value: "done", label: "สะอาด" },
  { value: "not-clean", label: "ไม่สะอาด" },
  { value: "review", label: "ไม่เรียบร้อย" },
];

const defaultPeople = ["ปวช.1", "ปวช.2", "ปวช.3", "ปวส.1", "ปวส.2"];
const defaultAreas = [
  "ห้องโถง",
  "ลานหน้าแผนก",
  "ห้องโถงชั้น3",
  "ห้องน้ำชาย - หญิงชั้น1",
  "ห้อง Web Design",
  "ห้องIT1",
  "ห้องIT2",
  "ห้องIT3",
  "ห้องIT4",
];

const migratedAreasV5 = ["ห้องIT1", "ห้องIT2", "ห้องIT3", "ห้องIT4"];

const elements = {
  loginScreen: document.querySelector("#loginScreen"),
  appShell: document.querySelector("#appShell"),
  loginForm: document.querySelector("#loginForm"),
  emailInput: document.querySelector("#emailInput"),
  passwordInput: document.querySelector("#passwordInput"),
  loginError: document.querySelector("#loginError"),
  forgotPasswordButton: document.querySelector("#forgotPasswordButton"),
  demoAccounts: document.querySelector("#demoAccounts"),
  demoAccountButtons: document.querySelectorAll(".demo-account"),
  roleBadge: document.querySelector("#roleBadge"),
  currentUserName: document.querySelector("#currentUserName"),
  profileButton: document.querySelector("#profileButton"),
  logoutButton: document.querySelector("#logoutButton"),
  userPanel: document.querySelector("#userPanel"),
  roleNotice: document.querySelector("#roleNotice"),
  settingsPanel: document.querySelector(".settings-panel"),
  schedulePanel: document.querySelector(".schedule-panel"),
  profileView: document.querySelector("#profileView"),
  summaryView: document.querySelector("#summaryView"),
  summaryLauncher: document.querySelector("#summaryLauncher"),
  summaryToggleButton: document.querySelector("#summaryToggleButton"),
  openSummaryButton: document.querySelector("#openSummaryButton"),
  backToScheduleButton: document.querySelector("#backToScheduleButton"),
  backFromProfileButton: document.querySelector("#backFromProfileButton"),
  profileForm: document.querySelector("#profileForm"),
  profileNameInput: document.querySelector("#profileNameInput"),
  profileTitleInput: document.querySelector("#profileTitleInput"),
  profileEmailInput: document.querySelector("#profileEmailInput"),
  profileFeedback: document.querySelector("#profileFeedback"),
  profileAvatar: document.querySelector("#profileAvatar"),
  profilePreviewName: document.querySelector("#profilePreviewName"),
  profilePreviewMeta: document.querySelector("#profilePreviewMeta"),
  profileAccountEmail: document.querySelector("#profileAccountEmail"),
  profileRoleLabel: document.querySelector("#profileRoleLabel"),
  settingsForm: document.querySelector("#settingsForm"),
  peopleInput: document.querySelector("#peopleInput"),
  areasInput: document.querySelector("#areasInput"),
  startDateInput: document.querySelector("#startDateInput"),
  weeksInput: document.querySelector("#weeksInput"),
  weekdayGrid: document.querySelector("#weekdayGrid"),
  formError: document.querySelector("#formError"),
  resetButton: document.querySelector("#resetButton"),
  exportButton: document.querySelector("#exportButton"),
  printButton: document.querySelector("#printButton"),
  dateRangeLabel: document.querySelector("#dateRangeLabel"),
  todayStrip: document.querySelector("#todayStrip"),
  scheduleBody: document.querySelector("#scheduleBody"),
  emptyState: document.querySelector("#emptyState"),
  searchInput: document.querySelector("#searchInput"),
  weekFilterSelect: document.querySelector("#weekFilterSelect"),
  dayFilterSelect: document.querySelector("#dayFilterSelect"),
  hideDoneInput: document.querySelector("#hideDoneInput"),
  workloadList: document.querySelector("#workloadList"),
  reportDetailDialog: document.querySelector("#reportDetailDialog"),
  reportDetailTitle: document.querySelector("#reportDetailTitle"),
  reportDetailMeta: document.querySelector("#reportDetailMeta"),
  reportDetailBody: document.querySelector("#reportDetailBody"),
  reportDetailFeedback: document.querySelector("#reportDetailFeedback"),
  reportDetailCloseButton: document.querySelector("#reportDetailCloseButton"),
  reportDetailSaveButton: document.querySelector("#reportDetailSaveButton"),
  reportDetailDoneButton: document.querySelector("#reportDetailDoneButton"),
};

let state = loadState();
let currentUser = loadSession();
let activeView = "schedule";
let activeReportDetailId = "";
let activeReportDetailMode = "full";
let reportDbPromise = null;
const reportObjectUrls = new Map();

function getDefaultState() {
  const config = {
    people: defaultPeople,
    areas: defaultAreas,
    days: ["1", "2", "3", "4", "5"],
    startDate: getNextWeekdayDate(1),
    weeks: 4,
  };

  return {
    version: STATE_VERSION,
    config,
    profiles: {},
    schedule: buildSchedule(config, []),
  };
}

function loadState() {
  const fallback = getDefaultState();

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return fallback;
    }

    const parsed = JSON.parse(stored);
    const version = Number(parsed.version) || 0;
    const config = migrateConfig(sanitizeConfig(parsed.config), version);
    const profiles = sanitizeProfiles(parsed.profiles);
    const schedule = Array.isArray(parsed.schedule) ? parsed.schedule : [];

    return {
      version: STATE_VERSION,
      config,
      profiles,
      schedule: buildSchedule(config, schedule),
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: STATE_VERSION }));
}

function loadSession() {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored);
    const user = demoUsers.find(
      (account) => account.email === parsed.email && account.role === parsed.role,
    );

    return user ? getPublicUser(user) : null;
  } catch {
    return null;
  }
}

function saveSession(user) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(getPublicUser(user)));
}

function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

function getPublicUser(user) {
  return {
    email: user.email,
    role: user.role,
    name: user.name,
    label: user.label,
    room: user.room || "",
  };
}

function authenticate(email, password) {
  const normalizedEmail = String(email || "").trim().toLowerCase();

  return (
    demoUsers.find(
      (user) => user.email === normalizedEmail && user.password === String(password || ""),
    ) || null
  );
}

function canEdit() {
  return currentUser?.role === "teacher";
}

function canSubmitReport() {
  return currentUser?.role === "student";
}

function getStudentAssignedRoom(user = currentUser) {
  if (!user || user.role !== "student") {
    return "";
  }

  const account = getAccountByEmail(user.email);
  return String(user.room || account?.room || "").trim();
}

function canSubmitReportForItem(item) {
  const assignedRoom = getStudentAssignedRoom();
  return canSubmitReport() && Boolean(item) && Boolean(assignedRoom) && item.person === assignedRoom;
}

function getReportRoomRestrictionMessage(item) {
  const assignedRoom = getStudentAssignedRoom();

  if (!assignedRoom) {
    return "บัญชีนักศึกษานี้ยังไม่ได้กำหนดห้อง";
  }

  const rowRoom = String(item?.person || "").trim();
  if (!rowRoom) {
    return `แถวนี้ยังไม่ได้เลือกห้อง ส่งรายงานได้เฉพาะห้อง ${assignedRoom}`;
  }

  return `ห้องนี้เป็นของ ${rowRoom} ส่งรายงานได้เฉพาะห้อง ${assignedRoom}`;
}

function setDemoAccountsVisible(visible) {
  elements.demoAccounts.hidden = !visible;
  elements.forgotPasswordButton.setAttribute("aria-expanded", String(visible));
}

function renderAuth() {
  const isLoggedIn = Boolean(currentUser);
  elements.loginScreen.hidden = isLoggedIn;
  elements.appShell.hidden = !isLoggedIn;

  if (!isLoggedIn) {
    setDemoAccountsVisible(false);
    elements.loginError.textContent = "";
    elements.passwordInput.value = "";
    elements.emailInput.focus();
    return;
  }

  const teacherMode = canEdit();
  const currentProfile = getCurrentProfile();
  elements.roleBadge.textContent = currentUser.label;
  elements.roleBadge.classList.toggle("student", !teacherMode);
  elements.currentUserName.textContent = currentProfile?.displayName || currentUser.email;
  const assignedRoom = getStudentAssignedRoom();
  elements.roleNotice.textContent = teacherMode
    ? "โหมดครู: แก้ไขตารางเวร ห้อง และพื้นที่ได้"
    : assignedRoom
      ? `โหมดนักศึกษา: ห้องของคุณคือ ${assignedRoom} ส่งรายงานได้เฉพาะห้องนี้`
      : "โหมดนักศึกษา: ดูตารางเวรได้ แต่บัญชียังไม่ได้กำหนดห้องสำหรับส่งรายงาน";
  elements.settingsPanel.classList.toggle("read-only-panel", !teacherMode);
  setEditingEnabled(teacherMode);
  syncProfileFormFromState();
  render();
  setActiveView(activeView, { focus: false });
}

function setEditingEnabled(enabled) {
  elements.settingsForm.querySelectorAll("input, textarea, button").forEach((control) => {
    control.disabled = !enabled;
  });
  elements.resetButton.disabled = !enabled;
}

function syncProfileFormFromState() {
  if (!currentUser) {
    return;
  }

  const profile = getCurrentProfile();
  elements.profileNameInput.value = profile.displayName;
  elements.profileTitleInput.value = profile.title;
  elements.profileEmailInput.value = profile.contactEmail;
  elements.profileFeedback.textContent = "";
  renderProfilePreview();
}

function getProfileDraftFromForm() {
  return {
    displayName: elements.profileNameInput.value.trim(),
    title: elements.profileTitleInput.value.trim(),
    contactEmail: elements.profileEmailInput.value.trim(),
  };
}

function renderProfilePreview() {
  if (!currentUser) {
    return;
  }

  const draft = getProfileDraftFromForm();
  const profile = {
    ...getDefaultProfile(currentUser.email),
    ...draft,
  };
  const displayName = profile.displayName || getDefaultProfile(currentUser.email).displayName;
  const assignedRoom = getStudentAssignedRoom();
  const metaParts = [profile.title, assignedRoom ? `ห้อง ${assignedRoom}` : "", profile.contactEmail].filter(Boolean);

  elements.profileAvatar.textContent = displayName.trim().slice(0, 1) || "ค";
  elements.profilePreviewName.textContent = displayName;
  elements.profilePreviewMeta.textContent = metaParts.length ? metaParts.join(" · ") : "-";
  elements.profileAccountEmail.textContent = currentUser.email;
  elements.profileRoleLabel.textContent = assignedRoom ? `${currentUser.label} · ห้อง ${assignedRoom}` : currentUser.label;
}

function saveCurrentProfile() {
  if (!currentUser) {
    return;
  }

  const draft = getProfileDraftFromForm();
  if (!draft.displayName) {
    elements.profileFeedback.textContent = "กรอกชื่อโปรไฟล์";
    elements.profileNameInput.focus();
    return;
  }

  state.profiles = {
    ...(state.profiles || {}),
    [currentUser.email]: {
      displayName: draft.displayName,
      title: draft.title,
      contactEmail: draft.contactEmail || currentUser.email,
    },
  };
  saveState();
  elements.currentUserName.textContent = draft.displayName;
  elements.profileFeedback.textContent = "บันทึกโปรไฟล์แล้ว";
  renderProfilePreview();
  renderScheduleTable();
}

function setActiveView(view, options = {}) {
  activeView = ["summary", "profile"].includes(view) ? view : "schedule";
  const summaryMode = activeView === "summary";
  const profileMode = activeView === "profile";

  elements.settingsPanel.hidden = summaryMode || profileMode;
  elements.schedulePanel.hidden = summaryMode || profileMode;
  elements.summaryView.hidden = !summaryMode;
  elements.profileView.hidden = !profileMode;
  closeSummaryLauncher();

  if (summaryMode) {
    if (options.focus) {
      elements.backToScheduleButton.focus();
    }
    return;
  }

  if (profileMode) {
    syncProfileFormFromState();
    if (options.focus) {
      elements.profileNameInput.focus();
    }
    return;
  }

  if (options.focus) {
    elements.openSummaryButton.focus();
  }
}

function toggleSummaryLauncher() {
  const willOpen = elements.openSummaryButton.hidden;
  elements.openSummaryButton.hidden = !willOpen;
  elements.summaryLauncher.classList.toggle("is-open", willOpen);
  elements.summaryToggleButton.setAttribute("aria-expanded", String(willOpen));
}

function closeSummaryLauncher() {
  elements.openSummaryButton.hidden = true;
  elements.summaryLauncher.classList.remove("is-open");
  elements.summaryToggleButton.setAttribute("aria-expanded", "false");
}

function sanitizeConfig(config = {}) {
  const normalizedPeople = normalizeLines(config.people);
  const normalizedAreas = normalizeLines(config.areas);
  const normalizedDays = Array.isArray(config.days)
    ? config.days.filter((day) => weekdays.some((weekday) => weekday.value === String(day)))
    : [];
  const people = normalizedPeople.length ? normalizedPeople : defaultPeople;
  const areas = normalizedAreas.length ? normalizedAreas : defaultAreas;
  const days = normalizedDays.length ? normalizedDays : ["1", "2", "3", "4", "5"];
  const weeks = clampNumber(Number(config.weeks) || 4, 1, MAX_WEEKS);
  const startDate = isValidDateString(config.startDate) ? config.startDate : getNextWeekdayDate(1);

  return {
    people,
    areas,
    days,
    startDate,
    weeks,
  };
}

function sanitizeProfiles(profiles = {}) {
  if (!profiles || typeof profiles !== "object" || Array.isArray(profiles)) {
    return {};
  }

  return Object.entries(profiles).reduce((nextProfiles, [email, profile]) => {
    if (!profile || typeof profile !== "object") {
      return nextProfiles;
    }

    const normalizedEmail = String(email || "").trim().toLowerCase();
    if (!normalizedEmail) {
      return nextProfiles;
    }

    nextProfiles[normalizedEmail] = {
      displayName: String(profile.displayName || "").trim(),
      title: String(profile.title || "").trim(),
      contactEmail: String(profile.contactEmail || "").trim(),
    };
    return nextProfiles;
  }, {});
}

function migrateConfig(config, version) {
  if (version >= STATE_VERSION) {
    return config;
  }

  return {
    ...config,
    areas: appendMissingItems(config.areas, migratedAreasV5),
  };
}

function appendMissingItems(items, additions) {
  const seen = new Set(items);
  const nextItems = [...items];

  additions.forEach((item) => {
    if (!seen.has(item)) {
      nextItems.push(item);
      seen.add(item);
    }
  });

  return nextItems;
}

function getAccountByEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  return demoUsers.find((user) => user.email === normalizedEmail) || null;
}

function getDefaultProfile(email) {
  const account = getAccountByEmail(email);
  const normalizedEmail = String(email || account?.email || "").trim().toLowerCase();

  return {
    displayName: account?.name || normalizedEmail || "ผู้มอบหมาย",
    title: account?.label || "",
    contactEmail: normalizedEmail,
  };
}

function getProfileByEmail(email) {
  const normalizedEmail = String(email || "").trim().toLowerCase();
  const defaultProfile = getDefaultProfile(normalizedEmail);
  const storedProfile = state.profiles?.[normalizedEmail] || {};
  const displayName = String(storedProfile.displayName || "").trim() || defaultProfile.displayName;

  return {
    displayName,
    title: String(storedProfile.title || "").trim() || defaultProfile.title,
    contactEmail: String(storedProfile.contactEmail || "").trim() || defaultProfile.contactEmail,
  };
}

function getCurrentProfile() {
  return currentUser ? getProfileByEmail(currentUser.email) : null;
}

function getAssignmentStamp() {
  if (!canEdit() || !currentUser) {
    return {};
  }

  const profile = getCurrentProfile();

  return {
    assignedByEmail: currentUser.email,
    assignedByName: profile.displayName,
    assignedByTitle: profile.title,
    assignedAt: new Date().toISOString(),
  };
}

function stampScheduleItems(items) {
  const stamp = getAssignmentStamp();
  if (!stamp.assignedByEmail) {
    return items;
  }

  return items.map((item) => ({ ...item, ...stamp }));
}

function normalizeLines(value) {
  if (Array.isArray(value)) {
    return value.map(String).map((item) => item.trim()).filter(Boolean);
  }

  return String(value || "")
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function clampNumber(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function isValidDateString(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value)) && !Number.isNaN(new Date(value).getTime());
}

function getNextWeekdayDate(targetDay) {
  const today = startOfDay(new Date());
  const diff = (targetDay + 7 - today.getDay()) % 7;
  const next = addDays(today, diff === 0 ? 7 : diff);
  return toDateInputValue(next);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function parseDateInput(value) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getItemAreas(item, fallbackArea = "") {
  const selectedAreas = Array.isArray(item?.areas) ? normalizeLines(item.areas) : [];
  const fallbackAreas = normalizeLines(fallbackArea || item?.area);
  const areas = selectedAreas.length ? selectedAreas : fallbackAreas;

  return areas.length ? areas : [];
}

function getValidItemAreas(item, fallbackArea, availableAreas) {
  const allowedAreas = new Set(availableAreas);
  const selectedAreas = getItemAreas(item, fallbackArea).filter((area) => allowedAreas.has(area));

  return selectedAreas.length ? selectedAreas : [fallbackArea].filter(Boolean);
}

function formatAreaList(areas) {
  return areas.join(", ");
}

function formatItemAreas(item) {
  return formatAreaList(getItemAreas(item, item.area));
}

function getScheduleWeekNumber(item) {
  const scheduleStart = startOfDay(parseDateInput(state.config.startDate));
  const itemDate = startOfDay(parseDateInput(item.date));
  const daysFromStart = Math.floor((itemDate - scheduleStart) / 86400000);

  return Math.floor(daysFromStart / 7) + 1;
}

function getScheduleWeekLabel(item) {
  return `สัปดาห์ที่ ${getScheduleWeekNumber(item)}`;
}

function normalizeSearchText(value) {
  return String(value ?? "")
    .normalize("NFC")
    .toLocaleLowerCase("th-TH")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function compactSearchText(value) {
  return normalizeSearchText(value).replace(/[\s._\-/:]+/g, "");
}

function getSearchForms(value) {
  const normalized = normalizeSearchText(value);
  const compact = compactSearchText(value);
  return [...new Set([normalized, compact].filter(Boolean))];
}

function searchTextMatches(value, query) {
  const valueForms = getSearchForms(value);
  const queryForms = getSearchForms(query);

  return queryForms.some((queryForm) => valueForms.some((valueForm) => valueForm.includes(queryForm)));
}

function searchTextEquals(value, query) {
  const valueForms = getSearchForms(value);
  const queryForms = getSearchForms(query);

  return queryForms.some((queryForm) => valueForms.includes(queryForm));
}

function findMatchingOption(value, options) {
  return options.find((option) => searchTextEquals(option, value)) || "";
}

function getSearchableStatusAliases() {
  return [
    { value: "pending", aliases: ["รอรายงาน", "ยังไม่รายงาน", "ยังไม่ส่ง", "รอส่งรายงาน"] },
    { value: "submitted", aliases: ["รอตรวจ", "ส่งแล้ว", "ส่งรายงานแล้ว", "รอครูตรวจ"] },
    { value: "done", aliases: ["สะอาด", "ผ่าน", "ตรวจผ่าน", "เสร็จแล้ว", "เสร็จ"] },
    { value: "not-clean", aliases: ["ไม่สะอาด", "ยังไม่สะอาด", "สกปรก"] },
    { value: "review", aliases: ["ไม่เรียบร้อย", "ยังไม่เรียบร้อย", "ต้องแก้", "แก้ไข", "ไม่ผ่าน"] },
  ];
}

function findStatusBySearchTerm(term) {
  const directStatus = statusOptions.find(
    (option) => searchTextEquals(option.label, term) || searchTextEquals(option.value, term),
  );

  if (directStatus) {
    return directStatus.value;
  }

  return (
    getSearchableStatusAliases().find((status) =>
      status.aliases.some((alias) => searchTextEquals(alias, term)),
    )?.value || ""
  );
}

function findDayBySearchTerm(term) {
  const normalizedTerm = normalizeSearchText(term).replace(/^วัน/, "").replace(/\.$/, "");

  return (
    weekdays.find((weekday) =>
      [weekday.long, weekday.short, weekday.short.replace(".", "")]
        .some((label) => searchTextEquals(label, normalizedTerm)),
    )?.value || ""
  );
}

function getWeekFromSearchQuery(query) {
  const compactQuery = compactSearchText(query);
  const match = compactQuery.match(/(?:สัปดา(?:ห์)?(?:ที่)?|week|w)(\d+)/);
  const week = match ? Number(match[1]) : 0;

  return week >= 1 && week <= state.config.weeks ? week : 0;
}

function tokenizeSearchQuery(query) {
  return normalizeSearchText(query)
    .split(/\s+/)
    .map((term) => term.trim())
    .filter(Boolean);
}

function getSearchTermCandidates(term) {
  const prefixes = ["เช่น", "ชื่อ", "ค้นหา", "คนหา", "หา", "ของ", "เฉพาะ", "ดู", "เลือก", "แสดง", "ห้อง"];
  const normalizedTerm = normalizeSearchText(term);
  const compactTerm = compactSearchText(term);
  const candidates = new Set([normalizedTerm]);

  let strippedTerm = normalizedTerm;
  let changed = true;
  while (changed) {
    changed = false;
    prefixes.forEach((prefix) => {
      if (strippedTerm.startsWith(prefix) && strippedTerm.length > prefix.length) {
        strippedTerm = strippedTerm.slice(prefix.length).trim();
        changed = true;
      }
    });
  }

  if (strippedTerm) {
    candidates.add(strippedTerm);
  }

  let strippedCompactTerm = compactTerm;
  changed = true;
  while (changed) {
    changed = false;
    prefixes.map(compactSearchText).forEach((prefix) => {
      if (strippedCompactTerm.startsWith(prefix) && strippedCompactTerm.length > prefix.length) {
        strippedCompactTerm = strippedCompactTerm.slice(prefix.length);
        changed = true;
      }
    });
  }

  if (strippedCompactTerm) {
    candidates.add(strippedCompactTerm);
  }

  return [...candidates].filter(Boolean);
}

function buildSearchQuery(query) {
  const stopWords = new Set(["เช่น", "ชื่อ", "ค้นหา", "คนหา", "หา", "ของ", "ที่", "รายการ", "งาน", "เวร", "ดู", "เฉพาะ", "เลือก", "แสดง"]);
  const exactWeek = getWeekFromSearchQuery(query);
  const tokens = tokenizeSearchQuery(query);
  const result = {
    rooms: [],
    areas: [],
    statuses: [],
    days: [],
    weeks: exactWeek ? [exactWeek] : [],
    terms: [],
  };

  tokens.forEach((term) => {
    const candidates = getSearchTermCandidates(term);

    if (candidates.some((candidate) => stopWords.has(candidate) || compactSearchText(candidate).startsWith("สัปดา"))) {
      return;
    }

    const room = candidates.map((candidate) => findMatchingOption(candidate, state.config.people)).find(Boolean);
    if (room) {
      result.rooms.push(room);
      return;
    }

    const area = candidates.map((candidate) => findMatchingOption(candidate, state.config.areas)).find(Boolean);
    if (area) {
      result.areas.push(area);
      return;
    }

    const status = candidates.map(findStatusBySearchTerm).find(Boolean);
    if (status) {
      result.statuses.push(status);
      return;
    }

    const day = candidates.map(findDayBySearchTerm).find(Boolean);
    if (day) {
      result.days.push(day);
      return;
    }

    const week = candidates.map(Number).find((candidate) => candidate >= 1 && candidate <= state.config.weeks);
    if (tokens.some((token) => compactSearchText(token).startsWith("สัปดา")) && week) {
      result.weeks.push(week);
      return;
    }

    result.terms.push(candidates.at(-1) || term);
  });

  result.rooms = [...new Set(result.rooms)];
  result.areas = [...new Set(result.areas)];
  result.statuses = [...new Set(result.statuses)];
  result.days = [...new Set(result.days)];
  result.weeks = [...new Set(result.weeks)];

  return result;
}

function getStatusOption(value) {
  return statusOptions.find((option) => option.value === value) || statusOptions[0];
}

function getItemStatus(item) {
  if (statusOptions.some((option) => option.value === item?.status)) {
    return item.status;
  }

  return item?.done ? "done" : "pending";
}

function getStatusLabel(item) {
  return getStatusOption(getItemStatus(item)).label;
}

function getStatusClass(item) {
  return `status-${getItemStatus(item)}`;
}

function renderStatusOptions(selectedStatus) {
  return statusOptions
    .map(
      (option) => `
        <option value="${option.value}" ${option.value === selectedStatus ? "selected" : ""}>
          ${escapeHtml(option.label)}
        </option>
      `,
    )
    .join("");
}

function renderStatusControl(item) {
  const status = getItemStatus(item);
  const statusClass = getStatusClass(item);

  if (!canEdit()) {
    return `<span class="status-badge ${statusClass}">${escapeHtml(getStatusLabel(item))}</span>`;
  }

  return `
    <select class="status-select ${statusClass}" aria-label="ผลตรวจ ${escapeAttribute(formatItemAreas(item))}">
      ${renderStatusOptions(status)}
    </select>
  `;
}

function renderReportReviewSummary(item) {
  const statusLabel = getStatusLabel(item);

  return `
    <div class="report-review-summary">
      <span class="report-review-title">ผลตรวจครู</span>
      <button
        class="report-detail-button report-result-button ${escapeAttribute(getStatusClass(item))}"
        type="button"
        aria-label="รายงานผล ผลตรวจครู: ${escapeAttribute(statusLabel)}"
      >
        รายงานผล
      </button>
    </div>
  `;
}

function getAssignerProfile(item) {
  if (item.assignedByEmail) {
    const profile = getProfileByEmail(item.assignedByEmail);
    return {
      name: profile.displayName || item.assignedByName || item.assignedByEmail,
      title: profile.title || item.assignedByTitle || "",
      email: profile.contactEmail || item.assignedByEmail,
    };
  }

  if (item.assignedByName) {
    return {
      name: item.assignedByName,
      title: item.assignedByTitle || "",
      email: "",
    };
  }

  return null;
}

function getAssignerName(item) {
  return getAssignerProfile(item)?.name || "-";
}

function renderAssignerContent(item) {
  const assigner = getAssignerProfile(item);

  if (!assigner) {
    return `<span class="assigner-empty">-</span>`;
  }

  const meta = [assigner.title, assigner.email].filter(Boolean).join(" · ");

  return `
    <div class="assigner-cell">
      <strong>${escapeHtml(assigner.name)}</strong>
      ${meta ? `<span>${escapeHtml(meta)}</span>` : ""}
    </div>
  `;
}

function getReportSenderProfile(item) {
  if (item.reportSubmittedByEmail) {
    const account = getAccountByEmail(item.reportSubmittedByEmail);
    if (account?.role !== "student") {
      return null;
    }

    const profile = getProfileByEmail(item.reportSubmittedByEmail);
    return {
      name: profile.displayName || item.reporterName || item.reportSubmittedByEmail,
      title: profile.title || "",
      email: profile.contactEmail || item.reportSubmittedByEmail,
    };
  }

  if (item.reporterName) {
    return {
      name: item.reporterName,
      title: "",
      email: "",
    };
  }

  return null;
}

function getReportSenderName(item) {
  return getReportSenderProfile(item)?.name || "";
}

function getReportFiles(item) {
  const files = Array.isArray(item?.reportFiles) ? item.reportFiles : [];
  const normalizedFiles = files
    .filter((file) => file && typeof file === "object")
    .map((file, index) => ({
      id: String(file.id || `report-file-${index}`),
      name: String(file.name || "ไฟล์รายงาน").trim() || "ไฟล์รายงาน",
      type: String(file.type || "application/octet-stream").trim() || "application/octet-stream",
      size: Number(file.size) || 0,
      storageKey: String(file.storageKey || ""),
      dataUrl: String(file.dataUrl || ""),
      uploadedByEmail: String(file.uploadedByEmail || item?.reportSubmittedByEmail || ""),
      uploadedAt: String(file.uploadedAt || item?.reportSubmittedAt || ""),
    }));

  if (!normalizedFiles.length && item?.reportImage) {
    normalizedFiles.push({
      id: `legacy-${String(item.reportImageName || "image").replace(/[^a-zA-Z0-9ก-๙]+/g, "-")}`,
      name: item.reportImageName || "รูปรายงาน",
      type: "image/*",
      size: 0,
      storageKey: "",
      dataUrl: item.reportImage,
      uploadedByEmail: item.reportSubmittedByEmail || "",
      uploadedAt: item.reportSubmittedAt || "",
    });
  }

  return normalizedFiles;
}

function getReportDraftFiles(item) {
  const files = Array.isArray(item?.reportDraftFiles) ? item.reportDraftFiles : [];

  return files
    .filter((file) => file && typeof file === "object")
    .map((file, index) => ({
      id: String(file.id || `report-draft-file-${index}`),
      name: String(file.name || "ไฟล์รอส่ง").trim() || "ไฟล์รอส่ง",
      type: String(file.type || "application/octet-stream").trim() || "application/octet-stream",
      size: Number(file.size) || 0,
      storageKey: String(file.storageKey || ""),
      dataUrl: String(file.dataUrl || ""),
      uploadedByEmail: String(file.uploadedByEmail || ""),
      uploadedAt: String(file.uploadedAt || ""),
    }));
}

function getReportFileNames(item) {
  return getReportFiles(item)
    .map((file) => file.name)
    .join(", ");
}

function formatFileSize(size) {
  if (!size) {
    return "";
  }

  const units = ["B", "KB", "MB", "GB"];
  let value = size;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function getReportFileTypeLabel(file) {
  if (file.type.startsWith("image/")) {
    return "รูป";
  }

  if (file.type.startsWith("video/")) {
    return "วิดีโอ";
  }

  const extension = file.name.split(".").pop()?.toUpperCase();
  return extension && extension !== file.name.toUpperCase() ? extension : "ไฟล์";
}

function canRemoveReportFile(file, item) {
  if (!canSubmitReportForItem(item) || !currentUser) {
    return false;
  }

  const uploadedByEmail = String(file.uploadedByEmail || item.reportSubmittedByEmail || "").trim().toLowerCase();
  return uploadedByEmail === currentUser.email;
}

function canEditSubmittedReport(item) {
  if (!canSubmitReportForItem(item) || !currentUser) {
    return false;
  }

  const reportFiles = getReportFiles(item);
  if (!reportFiles.length) {
    return false;
  }

  const currentEmail = currentUser.email;
  const submittedByEmail = String(item.reportSubmittedByEmail || "").trim().toLowerCase();
  if (submittedByEmail) {
    return submittedByEmail === currentEmail;
  }

  return reportFiles.every((file) => {
    const uploadedByEmail = String(file.uploadedByEmail || "").trim().toLowerCase();
    return !uploadedByEmail || uploadedByEmail === currentEmail;
  });
}

function renderReportFileItem(file, canRemove, removeClass = "report-file-remove") {
  const href = file.dataUrl || "#";
  const storageAttrs = file.storageKey
    ? `data-report-file-key="${escapeAttribute(file.storageKey)}"`
    : "";
  const loadingClass = file.storageKey ? "is-loading" : "";
  const sizeLabel = formatFileSize(file.size);
  const removeLabel = `ลบไฟล์ ${file.name}`;

  return `
    <li class="report-file-item ${canRemove ? "has-remove" : ""}">
      <a
        class="report-file-link ${loadingClass}"
        href="${escapeAttribute(href)}"
        ${storageAttrs}
        data-report-file-name="${escapeAttribute(file.name)}"
        target="_blank"
        rel="noopener"
        download="${escapeAttribute(file.name)}"
      >
        <span class="report-file-icon">${escapeHtml(getReportFileTypeLabel(file))}</span>
        <span class="report-file-text">
          <strong>${escapeHtml(file.name)}</strong>
          <small>${escapeHtml(sizeLabel || "ไฟล์รายงาน")}</small>
        </span>
      </a>
      ${
        canRemove
          ? `
            <button
              class="${removeClass}"
              type="button"
              data-file-id="${escapeAttribute(file.id)}"
              aria-label="${escapeAttribute(removeLabel)}"
              title="${escapeAttribute(removeLabel)}"
            >
              <span aria-hidden="true">×</span>
            </button>
          `
          : ""
      }
    </li>
  `;
}

function renderStudentReportContent(item) {
  const reportFiles = getReportFiles(item);
  const draftFiles = getReportDraftFiles(item);
  const hasSubmittedReport = reportFiles.length > 0;
  const sender = getReportSenderProfile(item);
  const currentProfile = getCurrentProfile();
  const studentCanReport = canSubmitReport();
  const studentCanReportHere = canSubmitReportForItem(item);
  const visibleDraftFiles = hasSubmittedReport || !studentCanReportHere ? [] : draftFiles;
  const senderName = sender?.name || (visibleDraftFiles.length && studentCanReportHere ? currentProfile?.displayName : "") || "ยังไม่มีผู้ส่ง";
  const senderMeta = sender
    ? [sender.title, sender.email].filter(Boolean).join(" · ")
    : visibleDraftFiles.length && studentCanReportHere
      ? "มีไฟล์รอส่ง กดดูรายละเอียดเพื่อส่งรายงาน"
    : studentCanReportHere
      ? `กดดูรายละเอียดเพื่อส่งในชื่อ ${currentProfile?.displayName || currentUser?.email || "จากโปรไฟล์ของคุณ"}`
    : studentCanReport
      ? "รอห้องที่รับผิดชอบส่งรายงาน"
      : "รอนักเรียนส่งรายงาน";
  const reportActionMessage = hasSubmittedReport
    ? `${reportFiles.length} ไฟล์ส่งแล้ว`
    : visibleDraftFiles.length
      ? `${visibleDraftFiles.length} ไฟล์รอส่ง`
      : "ยังไม่มีไฟล์";
  let reportAction = "";

  if (studentCanReportHere) {
    reportAction = `
      <p class="report-muted">
        ${reportActionMessage}
      </p>
    `;
  } else if (studentCanReport) {
    reportAction = `
      <p class="report-muted">
        ${getReportRoomRestrictionMessage(item)}
      </p>
    `;
  } else if (!reportFiles.length) {
    reportAction = `
      <p class="report-muted">
        ยังไม่มีไฟล์รายงาน
      </p>
    `;
  }
  const reportCellClasses = [
    "report-cell",
    !studentCanReportHere && !studentCanReport ? "is-compact" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `
    <div class="${reportCellClasses}">
      <div class="report-sender">
        <span>ผู้ส่ง</span>
        <strong>${escapeHtml(senderName)}</strong>
        <small>${escapeHtml(senderMeta)}</small>
      </div>
      <button class="report-detail-button" type="button">
        ดูรายละเอียด
      </button>
      ${reportAction}
      ${studentCanReport ? renderReportReviewSummary(item) : ""}
      <p class="report-feedback" role="status"></p>
    </div>
  `;
}

function renderReportDetailFiles(title, files, options = {}) {
  if (!files.length) {
    return "";
  }

  const { canRemove = false, removeClass = "report-file-remove" } = options;

  return `
    <section class="report-detail-section">
      <div class="report-file-heading-row">
        <h3>${escapeHtml(title)}</h3>
        <span class="report-muted">${files.length} ไฟล์</span>
      </div>
      <ul class="report-file-list">${files
        .map((file) => renderReportFileItem(file, canRemove, removeClass))
        .join("")}</ul>
    </section>
  `;
}

function renderReportDetailSubmission(item, draftFiles, reportFiles) {
  const studentCanReport = canSubmitReport();
  const studentCanReportHere = canSubmitReportForItem(item);

  if (!studentCanReport) {
    return "";
  }

  if (!studentCanReportHere) {
    return `
      <section class="report-detail-section">
        <h3>ส่งรายงาน</h3>
        <p class="report-muted">${escapeHtml(getReportRoomRestrictionMessage(item))}</p>
      </section>
    `;
  }

  const canEditReport = canEditSubmittedReport(item);
  const hasSubmittedReport = reportFiles.length > 0;
  const canAddMore = !hasSubmittedReport && draftFiles.length < MAX_REPORT_FILES_PER_ROW;
  const actionMessage = hasSubmittedReport
    ? "ถ้าจะส่งอันใหม่ ให้กดแก้ไขรายงานก่อน"
    : draftFiles.length
      ? `${draftFiles.length} ไฟล์รอส่ง`
      : "เลือกไฟล์แล้วกดส่งรายงานเพื่อให้ครูตรวจ";

  return `
    <section class="report-detail-section">
      <h3>ส่งรายงาน</h3>
      <div class="report-actions report-detail-actions">
        ${
          hasSubmittedReport
            ? canEditReport
              ? `
                <button class="report-detail-edit-report-button report-edit-button" type="button">
                  แก้ไขรายงาน
                </button>
              `
              : ""
            : `
              <label class="report-file-button ${canAddMore ? "" : "is-disabled"}">
                <input
                  class="report-detail-file-input"
                  type="file"
                  accept="${REPORT_FILE_ACCEPT}"
                  multiple
                  aria-label="เลือกไฟล์รายงาน"
                  ${canAddMore ? "" : "disabled"}
                />
                <span>${draftFiles.length ? "เพิ่มไฟล์" : "เลือกไฟล์"}</span>
              </label>
            `
        }
        ${
          draftFiles.length
            ? `
              <button class="report-detail-submit-report-button report-submit-button" type="button">
                ส่งรายงาน
              </button>
            `
            : ""
        }
        <span class="report-muted">${escapeHtml(actionMessage)}</span>
      </div>
      ${
        draftFiles.length
          ? `
            <div class="report-file-group">
              <span class="report-file-heading">ไฟล์รอส่ง</span>
              <ul class="report-file-list">${draftFiles
                .map((file) => renderReportFileItem(file, true, "report-detail-draft-file-remove"))
                .join("")}</ul>
            </div>
          `
          : ""
      }
    </section>
  `;
}

function renderReportReadonlyReview(item) {
  const note = String(item.note || "");

  return `
    <section class="report-detail-section">
      <h3>ผลตรวจครู</h3>
      <div class="report-detail-readonly">
        <span class="status-badge ${escapeAttribute(getStatusClass(item))}">${escapeHtml(getStatusLabel(item))}</span>
        <p>
          <strong>หมายเหตุครู</strong>
          <span>${note ? escapeHtml(note) : "ยังไม่มีหมายเหตุ"}</span>
        </p>
      </div>
    </section>
  `;
}

function renderReportDetailReview(item) {
  const status = getItemStatus(item);
  const note = String(item.note || "");

  if (!canEdit()) {
    return renderReportReadonlyReview(item);
  }

  return `
    <section class="report-detail-section">
      <h3>ผลตรวจครู</h3>
      <label class="report-detail-field">
        <span>สถานะตรวจ</span>
        <select class="report-detail-status-select ${escapeAttribute(getStatusClass(item))}">
          ${renderStatusOptions(status)}
        </select>
      </label>
      <label class="report-detail-field">
        <span>หมายเหตุครู</span>
        <textarea class="report-detail-note-input" rows="4" placeholder="พิมพ์หมายเหตุเพิ่มเติม">${escapeHtml(note)}</textarea>
      </label>
    </section>
  `;
}

function renderReportDetail() {
  if (!elements.reportDetailDialog || !activeReportDetailId) {
    return;
  }

  const item = getScheduleItemById(activeReportDetailId);
  if (!item) {
    closeReportDetail();
    return;
  }

  const sender = getReportSenderProfile(item);
  const assigner = getAssignerProfile(item);
  const reportFiles = getReportFiles(item);
  const draftFiles = canSubmitReportForItem(item) ? getReportDraftFiles(item) : [];
  const fileSections = renderReportDetailFiles("ไฟล์รายงาน", reportFiles);
  const submissionSection = renderReportDetailSubmission(item, draftFiles, reportFiles);
  const resultOnlyMode = activeReportDetailMode === "result";

  elements.reportDetailTitle.textContent = resultOnlyMode
    ? "รายงานผล"
    : item.person || "ยังไม่ได้เลือกห้อง";
  elements.reportDetailMeta.textContent = resultOnlyMode
    ? ""
    : `${formatDate(item.date)} · ${getWeekday(item.day).long} · ${formatItemAreas(item) || "-"}`;
  elements.reportDetailFeedback.textContent = "";
  elements.reportDetailSaveButton.hidden = resultOnlyMode || !canEdit();
  if (resultOnlyMode) {
    elements.reportDetailBody.innerHTML = renderReportReadonlyReview(item);
    hydrateReportFileLinks(elements.reportDetailBody);
    return;
  }

  elements.reportDetailBody.innerHTML = `
    <dl class="report-detail-grid">
      <div>
        <dt>ห้อง</dt>
        <dd>${escapeHtml(item.person || "ว่าง")}</dd>
      </div>
      <div>
        <dt>พื้นที่</dt>
        <dd>${escapeHtml(formatItemAreas(item) || "-")}</dd>
      </div>
      <div>
        <dt>ผู้ส่ง</dt>
        <dd>${sender ? escapeHtml([sender.name, sender.email].filter(Boolean).join(" · ")) : "ยังไม่มีผู้ส่ง"}</dd>
      </div>
      <div>
        <dt>ผู้มอบหมาย</dt>
        <dd>${assigner ? escapeHtml([assigner.name, assigner.email].filter(Boolean).join(" · ")) : "-"}</dd>
      </div>
    </dl>
    ${
      fileSections ||
      (submissionSection
        ? ""
        : `
        <section class="report-detail-section">
          <h3>ไฟล์รายงาน</h3>
          <p class="report-muted">ยังไม่มีไฟล์รายงาน</p>
        </section>
      `)
    }
    ${submissionSection}
    ${canEdit() ? renderReportDetailReview(item) : ""}
  `;
  hydrateReportFileLinks(elements.reportDetailBody);
}

function openReportDetail(id, mode = "full") {
  activeReportDetailId = id;
  activeReportDetailMode = mode;
  renderReportDetail();

  if (!elements.reportDetailDialog.open) {
    if (typeof elements.reportDetailDialog.showModal === "function") {
      elements.reportDetailDialog.showModal();
    } else {
      elements.reportDetailDialog.setAttribute("open", "");
    }
  }

  elements.reportDetailCloseButton.focus();
}

function closeReportDetail() {
  activeReportDetailId = "";
  activeReportDetailMode = "full";

  if (!elements.reportDetailDialog?.open) {
    return;
  }

  if (typeof elements.reportDetailDialog.close === "function") {
    elements.reportDetailDialog.close();
  } else {
    elements.reportDetailDialog.removeAttribute("open");
  }
}

function setReportDetailFeedback(message) {
  if (elements.reportDetailFeedback) {
    elements.reportDetailFeedback.textContent = message;
  }
}

function submitReportDetailReview() {
  if (!canEdit() || !activeReportDetailId) {
    return;
  }

  const statusInput = elements.reportDetailBody.querySelector(".report-detail-status-select");
  const noteInput = elements.reportDetailBody.querySelector(".report-detail-note-input");
  const status = getStatusOption(statusInput?.value).value;
  const note = String(noteInput?.value || "");

  updateScheduleItem(activeReportDetailId, { status, done: status === "done", note });
  renderScheduleTable();
  renderReportDetail();
  setReportDetailFeedback("ส่งผลตรวจแล้ว");
}

function refreshReportDetailSurfaces(message = "") {
  renderScheduleTable();
  renderReportDetail();

  if (message) {
    setReportDetailFeedback(message);
  }
}

async function addReportDetailDraftFiles(fileInput) {
  if (!activeReportDetailId) {
    return;
  }

  const selectedFiles = Array.from(fileInput.files || []);
  if (!selectedFiles.length) {
    fileInput.value = "";
    return;
  }

  if (!canSubmitReport()) {
    setReportDetailFeedback("เฉพาะนักศึกษาเท่านั้นที่ส่งรายงานได้");
    fileInput.value = "";
    return;
  }

  try {
    const item = getScheduleItemById(activeReportDetailId);
    if (!item) {
      setReportDetailFeedback("ไม่พบรายการรายงาน");
      return;
    }

    if (!canSubmitReportForItem(item)) {
      setReportDetailFeedback(getReportRoomRestrictionMessage(item));
      return;
    }

    if (getReportFiles(item).length) {
      setReportDetailFeedback(REPORT_REPLACE_BLOCK_MESSAGE);
      return;
    }

    const currentFileCount = getReportDraftFiles(item).length;
    const reportFiles = await createReportFilesData(selectedFiles, currentFileCount);
    if (!reportFiles.length) {
      return;
    }

    addScheduleReportDraftFiles(activeReportDetailId, reportFiles);
    refreshReportDetailSurfaces(`${reportFiles.length} ไฟล์รอส่ง กดส่งรายงานเพื่อให้ครูตรวจ`);
  } catch (error) {
    setReportDetailFeedback(error.message);
  } finally {
    fileInput.value = "";
  }
}

function submitReportDetailReport() {
  if (!activeReportDetailId) {
    return;
  }

  const currentItem = getScheduleItemById(activeReportDetailId);
  if (!canSubmitReportForItem(currentItem)) {
    setReportDetailFeedback(getReportRoomRestrictionMessage(currentItem));
    return;
  }

  if (currentItem && getReportFiles(currentItem).length) {
    setReportDetailFeedback(REPORT_REPLACE_BLOCK_MESSAGE);
    return;
  }

  const updatedItem = submitScheduleReport(activeReportDetailId);
  if (!updatedItem || !getReportFiles(updatedItem).length) {
    setReportDetailFeedback("เลือกไฟล์ก่อนส่งรายงาน");
    return;
  }

  refreshReportDetailSurfaces("ส่งรายงานแล้ว");
}

function editReportDetailReport() {
  if (!activeReportDetailId) {
    return;
  }

  const updatedItem = editScheduleSubmittedReport(activeReportDetailId);
  if (!updatedItem || getReportFiles(updatedItem).length) {
    setReportDetailFeedback("แก้ไขได้เฉพาะรายงานที่คุณส่งในห้องของคุณ");
    return;
  }

  refreshReportDetailSurfaces("แก้ไขรายงานแล้ว ลบไฟล์เก่าหรือเพิ่มไฟล์ใหม่ก่อนส่งอีกครั้ง");
}

function removeReportDetailDraftFile(fileId) {
  if (!activeReportDetailId || !fileId) {
    return;
  }

  removeScheduleReportDraftFile(activeReportDetailId, fileId);
  refreshReportDetailSurfaces("ลบไฟล์รอส่งแล้ว");
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => resolve(String(reader.result || "")));
    reader.addEventListener("error", () => reject(new Error("อ่านไฟล์รูปไม่สำเร็จ")));
    reader.readAsDataURL(file);
  });
}

function compressImageDataUrl(dataUrl, mimeType) {
  if (mimeType === "image/svg+xml") {
    return Promise.resolve(dataUrl);
  }

  return new Promise((resolve) => {
    const image = new Image();
    image.addEventListener("load", () => {
      const maxSide = 900;
      const ratio = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.width * ratio));
      canvas.height = Math.max(1, Math.round(image.height * ratio));
      const context = canvas.getContext("2d");
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL("image/jpeg", 0.78);
      resolve(compressed.length < dataUrl.length ? compressed : dataUrl);
    });
    image.addEventListener("error", () => resolve(dataUrl));
    image.src = dataUrl;
  });
}

function openReportDb() {
  if (!("indexedDB" in window)) {
    return Promise.reject(new Error("เบราว์เซอร์นี้ยังไม่รองรับการเก็บไฟล์รายงาน"));
  }

  if (reportDbPromise) {
    return reportDbPromise;
  }

  reportDbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(REPORT_DB_NAME, REPORT_DB_VERSION);

    request.addEventListener("upgradeneeded", () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(REPORT_STORE_NAME)) {
        db.createObjectStore(REPORT_STORE_NAME);
      }
    });

    request.addEventListener("success", () => resolve(request.result));
    request.addEventListener("error", () => reject(request.error));
  });

  return reportDbPromise;
}

function runReportFileTransaction(mode, callback) {
  return openReportDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const transaction = db.transaction(REPORT_STORE_NAME, mode);
        const store = transaction.objectStore(REPORT_STORE_NAME);
        const request = callback(store);

        transaction.addEventListener("complete", () => resolve(request?.result));
        transaction.addEventListener("error", () => reject(transaction.error));
        transaction.addEventListener("abort", () => reject(transaction.error));
      }),
  );
}

function saveReportBlob(storageKey, blob) {
  return runReportFileTransaction("readwrite", (store) => store.put(blob, storageKey));
}

function getReportBlob(storageKey) {
  return runReportFileTransaction("readonly", (store) => store.get(storageKey));
}

function deleteReportBlob(storageKey) {
  if (!storageKey) {
    return Promise.resolve();
  }

  return runReportFileTransaction("readwrite", (store) => store.delete(storageKey)).catch(() => {});
}

function clearReportFileStorage() {
  return runReportFileTransaction("readwrite", (store) => store.clear()).catch(() => {});
}

function revokeReportObjectUrls() {
  reportObjectUrls.forEach((url) => URL.revokeObjectURL(url));
  reportObjectUrls.clear();
}

async function hydrateReportFileLinks(root = elements.scheduleBody) {
  if (!root) {
    return;
  }

  const links = Array.from(root.querySelectorAll("[data-report-file-key]"));

  await Promise.all(
    links.map(async (link) => {
      const storageKey = link.dataset.reportFileKey;
      const fileName = link.dataset.reportFileName || "ไฟล์รายงาน";

      try {
        const blob = await getReportBlob(storageKey);
        if (!blob) {
          throw new Error("missing file");
        }

        const url = URL.createObjectURL(blob);
        reportObjectUrls.set(storageKey, url);
        link.href = url;
        link.download = fileName;
        link.classList.remove("is-loading");
      } catch {
        link.removeAttribute("href");
        link.classList.add("is-missing");
        const meta = link.querySelector("small");
        if (meta) {
          meta.textContent = "เปิดไฟล์ไม่ได้";
        }
      }
    }),
  );
}

function isReportFileAllowed(file) {
  const extension = `.${file.name.split(".").pop()?.toLowerCase() || ""}`;
  const allowedExtensions = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".csv", ".zip"];

  return (
    file.type.startsWith("image/") ||
    file.type.startsWith("video/") ||
    allowedExtensions.includes(extension)
  );
}

function validateReportFile(file) {
  if (!file) {
    return;
  }

  if (!isReportFileAllowed(file)) {
    throw new Error(`ไฟล์ ${file.name} ยังไม่รองรับชนิดนี้`);
  }

  if (file.size > MAX_REPORT_FILE_SIZE) {
    throw new Error(`ไฟล์ ${file.name} ใหญ่เกิน ${formatFileSize(MAX_REPORT_FILE_SIZE)}`);
  }
}

function createReportStorageKey() {
  return `report-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

async function createReportFileData(file) {
  validateReportFile(file);

  const id = createReportStorageKey();
  const baseFile = {
    id,
    name: file.name,
    type: file.type || "application/octet-stream",
    size: file.size,
    storageKey: "",
    dataUrl: "",
    uploadedByEmail: currentUser?.email || "",
    uploadedAt: new Date().toISOString(),
  };

  try {
    const storageKey = `${id}-${file.name}`;
    await saveReportBlob(storageKey, file);
    return {
      ...baseFile,
      storageKey,
    };
  } catch {
    const dataUrl = await readFileAsDataUrl(file);
    const storedDataUrl = file.type.startsWith("image/")
      ? await compressImageDataUrl(dataUrl, file.type)
      : dataUrl;

    if (storedDataUrl.length > FALLBACK_DATA_URL_LIMIT) {
      throw new Error(`ไฟล์ ${file.name} ใหญ่เกินไปสำหรับเบราว์เซอร์นี้`);
    }

    return {
      ...baseFile,
      dataUrl: storedDataUrl,
    };
  }
}

async function createReportFilesData(fileList, currentCount) {
  const files = Array.from(fileList || []);
  if (!files.length) {
    return [];
  }

  if (currentCount + files.length > MAX_REPORT_FILES_PER_ROW) {
    throw new Error(`ส่งได้สูงสุด ${MAX_REPORT_FILES_PER_ROW} ไฟล์ต่อหนึ่งแถว`);
  }

  const createdFiles = [];

  try {
    for (const file of files) {
      const createdFile = await createReportFileData(file);
      createdFiles.push(createdFile);
    }
  } catch (error) {
    createdFiles.forEach((file) => deleteReportBlob(file.storageKey));
    throw error;
  }

  return createdFiles;
}

function addScheduleReportDraftFiles(id, newFiles) {
  if (!canSubmitReport() || !currentUser || !newFiles.length) {
    return null;
  }

  let updatedItem = null;
  let addedFiles = false;

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    if (!canSubmitReportForItem(item)) {
      updatedItem = item;
      return item;
    }

    if (getReportFiles(item).length) {
      updatedItem = item;
      return item;
    }

    addedFiles = true;
    updatedItem = {
      ...item,
      reportDraftFiles: [...getReportDraftFiles(item), ...newFiles],
    };
    return updatedItem;
  });

  if (addedFiles) {
    saveState();
  } else {
    newFiles.forEach((file) => deleteReportBlob(file.storageKey));
  }

  return updatedItem;
}

function submitScheduleReport(id) {
  if (!canSubmitReport() || !currentUser) {
    return null;
  }

  const profile = getCurrentProfile();
  const reportStamp = {
    reporterName: profile.displayName,
    reportSubmittedByEmail: currentUser.email,
    reportSubmittedAt: new Date().toISOString(),
  };
  let updatedItem = null;

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    if (!canSubmitReportForItem(item)) {
      updatedItem = item;
      return item;
    }

    if (getReportFiles(item).length) {
      updatedItem = item;
      return item;
    }

    const draftFiles = getReportDraftFiles(item);
    if (!draftFiles.length) {
      updatedItem = item;
      return item;
    }

    updatedItem = {
      ...item,
      ...reportStamp,
      reportImage: "",
      reportImageName: "",
      reportFiles: [...getReportFiles(item), ...draftFiles],
      reportDraftFiles: [],
      status: "submitted",
      done: false,
    };
    return updatedItem;
  });
  saveState();
  return updatedItem;
}

function editScheduleSubmittedReport(id) {
  if (!canSubmitReport() || !currentUser) {
    return null;
  }

  let updatedItem = null;

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    if (!canEditSubmittedReport(item)) {
      updatedItem = item;
      return item;
    }

    const reportFiles = getReportFiles(item);
    if (!reportFiles.length) {
      updatedItem = item;
      return item;
    }

    updatedItem = {
      ...item,
      reportFiles: [],
      reportDraftFiles: [...reportFiles, ...getReportDraftFiles(item)],
      reportImage: "",
      reportImageName: "",
      reporterName: "",
      reportSubmittedByEmail: "",
      reportSubmittedAt: "",
      status: "pending",
      done: false,
    };
    return updatedItem;
  });

  saveState();
  return updatedItem;
}

function removeScheduleReportDraftFile(id, fileId) {
  if (!canSubmitReport() || !currentUser) {
    return null;
  }

  let updatedItem = null;
  const removedFiles = [];

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    if (!canSubmitReportForItem(item)) {
      updatedItem = item;
      return item;
    }

    const nextFiles = getReportDraftFiles(item).filter((file) => {
      const shouldRemove = file.id === fileId;
      if (shouldRemove) {
        removedFiles.push(file);
      }
      return !shouldRemove;
    });

    updatedItem = {
      ...item,
      reportDraftFiles: nextFiles,
    };
    return updatedItem;
  });

  saveState();
  removedFiles.forEach((file) => deleteReportBlob(file.storageKey));
  return updatedItem;
}

function removeScheduleReportFile(id, fileId) {
  if (!canSubmitReport() || !currentUser) {
    return null;
  }

  let updatedItem = null;
  const removedFiles = [];

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    const files = getReportFiles(item);
    const nextFiles = files.filter((file) => {
      const shouldRemove = file.id === fileId && canRemoveReportFile(file, item);
      if (shouldRemove) {
        removedFiles.push(file);
      }
      return !shouldRemove;
    });
    const nextStatus = nextFiles.length || getItemStatus(item) !== "submitted" ? getItemStatus(item) : "pending";

    updatedItem = {
      ...item,
      reportFiles: nextFiles,
      reportImage: "",
      reportImageName: "",
      reporterName: nextFiles.length ? item.reporterName : "",
      reportSubmittedByEmail: nextFiles.length ? item.reportSubmittedByEmail : "",
      reportSubmittedAt: nextFiles.length ? item.reportSubmittedAt : "",
      status: nextStatus,
      done: nextStatus === "done",
    };
    return updatedItem;
  });

  saveState();
  removedFiles.forEach((file) => deleteReportBlob(file.storageKey));
  return updatedItem;
}

function getAreaDuplicateMatches(item) {
  return getItemAreas(item, item.area)
    .map((area) => {
      const duplicatePeople = state.schedule
        .filter((otherItem) => {
          if (otherItem.id === item.id || otherItem.date !== item.date) {
            return false;
          }

          return getItemAreas(otherItem, otherItem.area).includes(area);
        })
        .map((otherItem) => otherItem.person)
        .filter(Boolean);
      const people = [...new Set(duplicatePeople)];

      return people.length ? { area, people } : null;
    })
    .filter(Boolean);
}

function formatAreaDuplicateWarning(matches) {
  return matches.map((match) => `${match.area} ซ้ำกับ ${match.people.join(", ")}`).join("; ");
}

function getLatestItem(items, field) {
  return items.reduce((latest, item) => {
    if (!latest) {
      return item;
    }

    const itemTime = Date.parse(item?.[field] || "");
    const latestTime = Date.parse(latest?.[field] || "");
    if (Number.isNaN(itemTime)) {
      return latest;
    }

    return Number.isNaN(latestTime) || itemTime >= latestTime ? item : latest;
  }, null);
}

function getMergedScheduleStatus(items) {
  const statuses = items.map(getItemStatus);
  const hasReport = items.some((item) => getReportFiles(item).length);

  if (statuses.includes("not-clean")) {
    return "not-clean";
  }

  if (statuses.includes("review")) {
    return "review";
  }

  if (statuses.length && statuses.every((status) => status === "done")) {
    return "done";
  }

  if (statuses.includes("submitted") || hasReport) {
    return "submitted";
  }

  return "pending";
}

function getUniqueFilesFromItems(items, getFiles) {
  const filesByKey = new Map();

  items.flatMap(getFiles).forEach((file) => {
    const key = file.id || file.storageKey || file.name;
    if (!filesByKey.has(key)) {
      filesByKey.set(key, file);
    }
  });

  return [...filesByKey.values()];
}

function getUniqueReportFiles(items) {
  return getUniqueFilesFromItems(items, getReportFiles);
}

function getUniqueReportDraftFiles(items) {
  return getUniqueFilesFromItems(items, getReportDraftFiles);
}

function mergeExistingScheduleItems(items, config) {
  const firstItem = items[0] || {};
  const areas = [
    ...new Set(
      items.flatMap((item) => getValidItemAreas(item, item.area, config.areas)),
    ),
  ];
  const assignedItem =
    getLatestItem(
      items.filter((item) => item?.assignedByEmail || item?.assignedByName || item?.assignedAt),
      "assignedAt",
    ) || {};
  const reportItem =
    getLatestItem(
      items.filter(
        (item) =>
          getReportFiles(item).length ||
          item?.reporterName ||
          item?.reportSubmittedByEmail ||
          item?.reportSubmittedAt,
      ),
      "reportSubmittedAt",
    ) || {};
  const status = getMergedScheduleStatus(items);
  const note = [
    ...new Set(items.map((item) => String(item?.note || "").trim()).filter(Boolean)),
  ].join(" | ");

  return {
    ...firstItem,
    area: areas[0] || firstItem.area || "",
    areas,
    assignedByEmail: assignedItem.assignedByEmail || "",
    assignedByName: assignedItem.assignedByName || "",
    assignedByTitle: assignedItem.assignedByTitle || "",
    assignedAt: assignedItem.assignedAt || "",
    status,
    done: status === "done",
    reporterName: reportItem.reporterName || "",
    reportImage: "",
    reportImageName: "",
    reportFiles: getUniqueReportFiles(items),
    reportDraftFiles: getUniqueReportDraftFiles(items),
    reportSubmittedByEmail: reportItem.reportSubmittedByEmail || "",
    reportSubmittedAt: reportItem.reportSubmittedAt || "",
    note,
  };
}

function buildExistingScheduleByDateAndPerson(existingSchedule, config) {
  const groups = new Map();

  existingSchedule
    .filter((item) => item && item.date && item.person && config.people.includes(item.person))
    .forEach((item) => {
      const key = `${item.date}|${item.person}`;
      const group = groups.get(key) || [];
      group.push(item);
      groups.set(key, group);
    });

  return new Map(
    [...groups.entries()].map(([key, items]) => [key, mergeExistingScheduleItems(items, config)]),
  );
}

function getSuggestedAreasForPerson(config, personIndex, dayIndex) {
  const peopleCount = Math.max(config.people.length, 1);
  return config.areas.filter((_, areaIndex) => (areaIndex + dayIndex) % peopleCount === personIndex);
}

function buildSchedule(config, existingSchedule) {
  const existingByKey = buildExistingScheduleByDateAndPerson(existingSchedule, config);
  const selectedDays = new Set(config.days.map(String));
  const startDate = parseDateInput(config.startDate);
  const totalDays = config.weeks * 7;
  const nextSchedule = [];
  let selectedDayIndex = 0;

  for (let offset = 0; offset < totalDays; offset += 1) {
    const date = addDays(startDate, offset);
    const dayValue = String(date.getDay());
    const dateValue = toDateInputValue(date);

    if (!selectedDays.has(dayValue)) {
      continue;
    }

    config.people.forEach((person, personIndex) => {
      const key = `${dateValue}|${person}`;
      const existing = existingByKey.get(key);
      const suggestedAreas = getSuggestedAreasForPerson(config, personIndex, selectedDayIndex);
      const selectedAreas = existing
        ? getValidItemAreas(existing, existing.area, config.areas)
        : suggestedAreas;
      const safeAreas = selectedAreas.length
        ? selectedAreas
        : [config.areas[personIndex % config.areas.length]].filter(Boolean);
      const status = getItemStatus(existing);

      nextSchedule.push({
        id: key,
        date: dateValue,
        day: dayValue,
        area: safeAreas[0] || "",
        areas: safeAreas,
        person,
        assignedByEmail: existing?.assignedByEmail || "",
        assignedByName: existing?.assignedByName || "",
        assignedByTitle: existing?.assignedByTitle || "",
        assignedAt: existing?.assignedAt || "",
        status,
        done: status === "done",
        reporterName: existing?.reporterName || "",
        reportImage: "",
        reportImageName: "",
        reportFiles: getReportFiles(existing),
        reportDraftFiles: getReportDraftFiles(existing),
        reportSubmittedByEmail: existing?.reportSubmittedByEmail || "",
        reportSubmittedAt: existing?.reportSubmittedAt || "",
        note: existing?.note || "",
      });
    });

    selectedDayIndex += 1;
  }

  return nextSchedule;
}

function renderWeekdayOptions() {
  if (!elements.weekdayGrid) {
    return;
  }

  elements.weekdayGrid.innerHTML = weekdays
    .map(
      (weekday) => `
        <label class="weekday-option">
          <input type="checkbox" name="weekday" value="${weekday.value}" />
          <span>${weekday.short} ${weekday.long}</span>
        </label>
      `,
    )
    .join("");
}

function renderViewFilterOptions() {
  const selectedWeek = elements.weekFilterSelect.value || "all";
  const selectedDay = elements.dayFilterSelect.value || "all";
  const weekOptions = Array.from({ length: state.config.weeks }, (_, index) => index + 1);
  const nextWeek = weekOptions.includes(Number(selectedWeek)) ? selectedWeek : "all";
  const nextDay = weekdays.some((weekday) => weekday.value === selectedDay) ? selectedDay : "all";

  elements.weekFilterSelect.innerHTML = [
    `<option value="all">ทุกสัปดาห์</option>`,
    ...weekOptions.map((week) => `<option value="${week}">สัปดาห์ที่ ${week}</option>`),
  ].join("");
  elements.weekFilterSelect.value = nextWeek;

  elements.dayFilterSelect.innerHTML = [
    `<option value="all">ทุกวัน</option>`,
    ...weekdays.map(
      (weekday) => `<option value="${weekday.value}">${escapeHtml(weekday.long)}</option>`,
    ),
  ].join("");
  elements.dayFilterSelect.value = nextDay;
}

function syncFormFromState() {
  elements.peopleInput.value = state.config.people.join("\n");
  elements.areasInput.value = state.config.areas.join("\n");
  elements.startDateInput.value = state.config.startDate;
  elements.weeksInput.value = state.config.weeks;
  if (elements.weekdayGrid) {
    elements.weekdayGrid.querySelectorAll("input[name='weekday']").forEach((input) => {
      input.checked = state.config.days.includes(input.value);
    });
  }
}

function readConfigFromForm() {
  const selectedDays = elements.weekdayGrid
    ? Array.from(elements.weekdayGrid.querySelectorAll("input[name='weekday']:checked")).map(
        (input) => input.value,
      )
    : state.config.days;

  return {
    people: normalizeLines(elements.peopleInput.value),
    areas: normalizeLines(elements.areasInput.value),
    days: selectedDays,
    startDate: elements.startDateInput.value,
    weeks: clampNumber(Number(elements.weeksInput.value) || 4, 1, MAX_WEEKS),
  };
}

function validateConfig(config) {
  if (config.people.length < 1) {
    return "เพิ่มห้องอย่างน้อย 1 รายการ";
  }

  if (config.areas.length < 1) {
    return "เพิ่มพื้นที่อย่างน้อย 1 รายการ";
  }

  if (config.days.length < 1) {
    return "เลือกวันทำเวรอย่างน้อย 1 วัน";
  }

  if (!isValidDateString(config.startDate)) {
    return "เลือกวันที่เริ่มต้น";
  }

  return "";
}

function applyConfigFromForm() {
  if (!canEdit()) {
    elements.formError.textContent = "บัญชีนี้ดูได้อย่างเดียว";
    return false;
  }

  const config = readConfigFromForm();
  const error = validateConfig(config);

  if (error) {
    elements.formError.textContent = error;
    return false;
  }

  elements.formError.textContent = "";
  state = {
    ...state,
    config,
    schedule: stampScheduleItems(buildSchedule(config, state.schedule)),
  };
  saveState();
  syncFormFromState();
  render();
  return true;
}

function render() {
  renderViewFilterOptions();
  renderDateRange();
  renderTodayStrip();
  renderScheduleTable();
}

function getSearchableItemValues(item) {
  const weekday = getWeekday(item.day);
  const assigner = getAssignerProfile(item);
  const sender = getReportSenderProfile(item);
  const reportFiles = getReportFiles(item);
  const reportFileValues = reportFiles.flatMap((file) => [
    file.name,
    file.type,
    getReportFileTypeLabel(file),
    file.uploadedByEmail,
  ]);

  return [
    item.date,
    formatDate(item.date),
    weekday.long,
    weekday.short,
    `วัน${weekday.long}`,
    getScheduleWeekLabel(item),
    `สัปดาห์ ${getScheduleWeekNumber(item)}`,
    `สัปดาห์ที่ ${getScheduleWeekNumber(item)}`,
    item.person,
    `ห้อง ${item.person}`,
    item.area,
    ...getItemAreas(item, item.area),
    formatItemAreas(item),
    assigner?.name,
    assigner?.title,
    assigner?.email,
    item.assignedByName,
    item.assignedByTitle,
    item.assignedByEmail,
    assigner ? `ผู้มอบหมาย ${assigner.name}` : "",
    assigner ? `ครู ${assigner.name}` : "",
    sender?.name,
    sender?.title,
    sender?.email,
    item.reporterName,
    item.reportSubmittedByEmail,
    sender ? `ผู้ส่ง ${sender.name}` : "",
    getStatusLabel(item),
    getItemStatus(item),
    ...getSearchableStatusAliases()
      .filter((status) => status.value === getItemStatus(item))
      .flatMap((status) => status.aliases),
    ...reportFileValues,
    item.note,
  ].filter(Boolean);
}

function itemMatchesSearchQuery(item, searchQuery) {
  if (searchQuery.rooms.length && !searchQuery.rooms.includes(item.person)) {
    return false;
  }

  if (
    searchQuery.areas.length &&
    !searchQuery.areas.some((area) => getItemAreas(item, item.area).includes(area) || item.area === area)
  ) {
    return false;
  }

  if (searchQuery.statuses.length && !searchQuery.statuses.includes(getItemStatus(item))) {
    return false;
  }

  if (searchQuery.days.length && !searchQuery.days.includes(String(item.day))) {
    return false;
  }

  if (searchQuery.weeks.length && !searchQuery.weeks.includes(getScheduleWeekNumber(item))) {
    return false;
  }

  const searchableValues = getSearchableItemValues(item);
  return searchQuery.terms.every((term) =>
    searchableValues.some((value) => searchTextMatches(value, term)),
  );
}

function getFilteredSchedule() {
  const query = elements.searchInput.value.trim();
  const hideDone = elements.hideDoneInput.checked;
  const selectedWeek = elements.weekFilterSelect.value;
  const selectedDay = elements.dayFilterSelect.value;
  const searchQuery = query ? buildSearchQuery(query) : null;

  return state.schedule.filter((item) => {
    if (selectedWeek !== "all" && getScheduleWeekNumber(item) !== Number(selectedWeek)) {
      return false;
    }

    if (selectedDay !== "all" && String(item.day) !== selectedDay) {
      return false;
    }

    if (hideDone && getItemStatus(item) === "done") {
      return false;
    }

    if (!query) {
      return true;
    }

    return itemMatchesSearchQuery(item, searchQuery);
  });
}

function renderDateRange() {
  const range = getScheduleDateRange();
  elements.dateRangeLabel.textContent = range ? `${range.start} - ${range.end}` : "";
}

function getScheduleDateRange() {
  if (!state.schedule.length) {
    return null;
  }

  return {
    start: formatDate(state.schedule[0].date),
    end: formatDate(state.schedule[state.schedule.length - 1].date),
  };
}

function renderTodayStrip() {
  const todayValue = toDateInputValue(startOfDay(new Date()));
  const todayItems = state.schedule.filter((item) => item.date === todayValue);

  if (!todayItems.length) {
    elements.todayStrip.innerHTML = `<span class="duty-pill neutral">วันนี้ไม่มีเวร</span>`;
    return;
  }

  elements.todayStrip.innerHTML = todayItems
    .map(
      (item) => `
        <span class="duty-pill">
          วันนี้: ${escapeHtml(item.person)} · ${escapeHtml(formatItemAreas(item))}
        </span>
      `,
    )
    .join("");
}

function renderAreaCheckboxes(selectedAreas, disabled) {
  const selectedAreaSet = new Set(selectedAreas);
  const areaOptions = appendMissingItems(state.config.areas, selectedAreas);

  return areaOptions
    .map(
      (area) => `
        <label class="area-picker-option">
          <input
            class="area-check"
            type="checkbox"
            value="${escapeAttribute(area)}"
            ${selectedAreaSet.has(area) ? "checked" : ""}
            ${disabled}
          />
          <span>${escapeHtml(area)}</span>
        </label>
      `,
    )
    .join("");
}

function getScheduleItemById(id) {
  return state.schedule.find((item) => item.id === id) || null;
}

function getUsedPeopleForDate(date, excludedId = "") {
  return new Set(
    state.schedule
      .filter((item) => item.date === date && item.id !== excludedId)
      .map((item) => item.person)
      .filter(Boolean),
  );
}

function getDuplicatePersonItem(date, person, excludedId = "") {
  return (
    state.schedule.find(
      (item) => item.date === date && item.person === person && item.id !== excludedId,
    ) || null
  );
}

function formatDuplicatePersonMessage(person, item) {
  return `${person} ถูกใช้ในวันที่ ${formatDate(item.date)} แล้ว เลือกห้องอื่นแทน`;
}

function renderSelectOptions(values, selectedValue, disabledValues = new Set(), options = {}) {
  const selected = String(selectedValue || "");
  const optionValues = [...new Set([...values, selected].filter(Boolean))];
  const blankOption = options.includeBlank
    ? `
        <option value="" ${selected ? "" : "selected"}>
          ว่าง
        </option>
      `
    : "";

  return [
    blankOption,
    ...optionValues
    .map((value) => {
      const isSelected = value === selected;
      const isDisabled = disabledValues.has(value) && !isSelected;

      return `
        <option
          value="${escapeAttribute(value)}"
          ${isSelected ? "selected" : ""}
          ${isDisabled ? "disabled" : ""}
        >
          ${escapeHtml(value)}${isDisabled ? " (ใช้แล้ว)" : ""}
        </option>
      `;
    }),
  ].join("");
}

function renderScheduleTable() {
  const filteredSchedule = getFilteredSchedule();

  revokeReportObjectUrls();
  elements.emptyState.hidden = filteredSchedule.length > 0;
  elements.scheduleBody.innerHTML = filteredSchedule
    .map((item) => {
      const status = getItemStatus(item);
      const rowClass = status === "done" ? "is-done" : status === "not-clean" ? "needs-cleaning" : "";
      const disabled = canEdit() ? "" : "disabled";
      const selectedAreas = getValidItemAreas(item, item.area, state.config.areas);
      const areaLabel = formatAreaList(selectedAreas);
      const duplicateMatches = getAreaDuplicateMatches(item);
      const duplicateWarning = duplicateMatches.length
        ? `
          <p class="area-duplicate-warning" role="status">
            ${escapeHtml(formatAreaDuplicateWarning(duplicateMatches))}
          </p>
        `
        : "";
      const areaPicker = canEdit()
        ? `
          <details class="area-picker ${duplicateMatches.length ? "has-area-duplicate" : ""}">
            <summary>
              <span class="area-picker-label">${escapeHtml(areaLabel)}</span>
            </summary>
            <div class="area-picker-menu" role="group" aria-label="เลือกพื้นที่ทำเวรของ ${escapeAttribute(item.person)}">
              ${renderAreaCheckboxes(selectedAreas, disabled)}
            </div>
          </details>
        `
        : `<span class="area-readonly ${duplicateMatches.length ? "has-area-duplicate" : ""}">${escapeHtml(areaLabel)}</span>`;
      const usedPeople = getUsedPeopleForDate(item.date, item.id);
      const personOptions = renderSelectOptions(state.config.people, item.person, usedPeople, {
        includeBlank: true,
      });

      return `
        <tr class="${rowClass}" data-id="${escapeAttribute(item.id)}">
          <td>${formatDate(item.date)}</td>
          <td>${getWeekday(item.day).long}</td>
          <td>${areaPicker}${duplicateWarning}</td>
          <td>
            <select class="person-select" aria-label="ห้องรับผิดชอบ ${escapeAttribute(areaLabel)}" ${disabled}>
              ${personOptions}
            </select>
          </td>
          <td>${renderStudentReportContent(item)}</td>
          <td data-assigner-cell>${renderAssignerContent(item)}</td>
          <td>
            ${renderStatusControl(item)}
          </td>
          <td>
            <input class="note-input" type="text" value="${escapeAttribute(item.note)}" aria-label="หมายเหตุครู ${escapeAttribute(areaLabel)}" ${disabled} />
          </td>
        </tr>
      `;
    })
    .join("");
  hydrateReportFileLinks();
  renderWorkload(filteredSchedule);
}

function renderWorkload(scheduleItems = getFilteredSchedule()) {
  const counts = new Map(state.config.people.map((person) => [person, 0]));

  scheduleItems.forEach((item) => {
    counts.set(item.person, (counts.get(item.person) || 0) + 1);
  });

  const max = Math.max(...counts.values(), 1);
  elements.workloadList.innerHTML = Array.from(counts.entries())
    .map(([person, count]) => {
      const width = Math.max((count / max) * 100, count ? 8 : 0);

      return `
        <div class="workload-row">
          <span class="workload-name">${escapeHtml(person)}</span>
          <span class="workload-track" aria-hidden="true">
            <span class="workload-bar" style="width: ${width}%"></span>
          </span>
          <span class="workload-count">${count.toLocaleString("th-TH")}</span>
        </div>
      `;
    })
    .join("");
}

function getWeekday(value) {
  return weekdays.find((weekday) => weekday.value === String(value)) || weekdays[0];
}

function formatDate(value) {
  return new Intl.DateTimeFormat("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parseDateInput(value));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll("`", "&#096;");
}

function updateScheduleItem(id, patch) {
  if (!canEdit()) {
    return null;
  }

  let updatedItem = null;
  const stamp = getAssignmentStamp();

  state.schedule = state.schedule.map((item) => {
    if (item.id !== id) {
      return item;
    }

    updatedItem = { ...item, ...patch, ...stamp };
    return updatedItem;
  });
  saveState();
  renderDateRange();
  renderTodayStrip();
  renderWorkload();
  return updatedItem;
}

function exportCsv() {
  const rows = [
    ["วันที่", "วัน", "พื้นที่", "ห้อง", "ผู้มอบหมาย", "ผู้ส่งรายงาน", "ไฟล์รายงาน", "ผลตรวจ", "หมายเหตุครู"],
    ...state.schedule.map((item) => [
      item.date,
      getWeekday(item.day).long,
      formatItemAreas(item),
      item.person,
      getAssignerName(item),
      getReportSenderName(item),
      getReportFileNames(item) || "ไม่มีไฟล์",
      getStatusLabel(item),
      item.note,
    ]),
  ];
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\r\n");
  const blob = new Blob([`\uFEFF${csv}`], { type: "text/csv;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `cleaning-roster-${toDateInputValue(new Date())}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function csvCell(value) {
  const normalized = String(value ?? "").replaceAll('"', '""');
  return `"${normalized}"`;
}

function bindEvents() {
  elements.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const user = authenticate(elements.emailInput.value, elements.passwordInput.value);

    if (!user) {
      elements.loginError.textContent = "อีเมลหรือรหัสผ่านไม่ถูกต้อง";
      return;
    }

    currentUser = getPublicUser(user);
    saveSession(user);
    elements.loginError.textContent = "";
    elements.passwordInput.value = "";
    renderAuth();
  });

  elements.demoAccountButtons.forEach((button) => {
    button.addEventListener("click", () => {
      elements.emailInput.value = button.dataset.demoEmail || "";
      elements.passwordInput.value = button.dataset.demoPassword || "";
      elements.loginError.textContent = "";
      elements.loginForm.requestSubmit();
    });
  });

  elements.forgotPasswordButton.addEventListener("click", () => {
    setDemoAccountsVisible(elements.demoAccounts.hidden);
  });

  elements.logoutButton.addEventListener("click", () => {
    currentUser = null;
    activeView = "schedule";
    clearSession();
    renderAuth();
  });

  elements.profileButton.addEventListener("click", () => setActiveView("profile", { focus: true }));
  elements.summaryToggleButton.addEventListener("click", toggleSummaryLauncher);
  elements.openSummaryButton.addEventListener("click", () => setActiveView("summary", { focus: true }));
  elements.backToScheduleButton.addEventListener("click", () => setActiveView("schedule", { focus: true }));
  elements.backFromProfileButton.addEventListener("click", () => setActiveView("schedule", { focus: true }));

  elements.profileForm.addEventListener("submit", (event) => {
    event.preventDefault();
    saveCurrentProfile();
  });

  elements.profileForm.addEventListener("input", () => {
    elements.profileFeedback.textContent = "";
    renderProfilePreview();
  });

  elements.reportDetailCloseButton.addEventListener("click", closeReportDetail);
  elements.reportDetailSaveButton.addEventListener("click", submitReportDetailReview);
  elements.reportDetailDoneButton.addEventListener("click", closeReportDetail);
  elements.reportDetailDialog.addEventListener("click", (event) => {
    if (event.target === elements.reportDetailDialog) {
      closeReportDetail();
    }
  });
  elements.reportDetailDialog.addEventListener("close", () => {
    activeReportDetailId = "";
    activeReportDetailMode = "full";
  });
  elements.reportDetailBody.addEventListener("change", async (event) => {
    if (event.target.classList.contains("report-detail-file-input")) {
      await addReportDetailDraftFiles(event.target);
      return;
    }

    if (!canEdit()) {
      return;
    }

    if (event.target.classList.contains("report-detail-status-select")) {
      setReportDetailFeedback("แก้ไขแล้ว กดส่งผลตรวจเพื่อบันทึก");
    }
  });
  elements.reportDetailBody.addEventListener("input", (event) => {
    if (!canEdit() || !event.target.classList.contains("report-detail-note-input")) {
      return;
    }

    setReportDetailFeedback("แก้ไขแล้ว กดส่งผลตรวจเพื่อบันทึก");
  });
  elements.reportDetailBody.addEventListener("click", (event) => {
    const clickTarget = event.target instanceof Element ? event.target : null;
    if (!clickTarget) {
      return;
    }

    if (clickTarget.closest(".report-detail-submit-report-button")) {
      submitReportDetailReport();
      return;
    }

    if (clickTarget.closest(".report-detail-edit-report-button")) {
      editReportDetailReport();
      return;
    }

    const draftRemoveButton = clickTarget.closest(".report-detail-draft-file-remove");
    if (draftRemoveButton) {
      removeReportDetailDraftFile(draftRemoveButton.dataset.fileId || "");
    }
  });

  elements.settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    applyConfigFromForm();
  });

  if (elements.weekdayGrid) {
    elements.weekdayGrid.addEventListener("change", (event) => {
      if (!event.target.matches("input[name='weekday']")) {
        return;
      }

      applyConfigFromForm();
    });
  }

  elements.scheduleBody.addEventListener("change", async (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) {
      return;
    }

    if (event.target.classList.contains("report-file-input")) {
      const selectedFiles = Array.from(event.target.files || []);
      const feedback = row.querySelector(".report-feedback");

      if (!selectedFiles.length) {
        event.target.value = "";
        return;
      }

      if (!canSubmitReport()) {
        if (feedback) {
          feedback.textContent = "เฉพาะนักศึกษาเท่านั้นที่ส่งรายงานได้";
        }
        event.target.value = "";
        return;
      }

      try {
        const item = state.schedule.find((scheduleItem) => scheduleItem.id === row.dataset.id);
        if (!canSubmitReportForItem(item)) {
          if (feedback) {
            feedback.textContent = getReportRoomRestrictionMessage(item);
          }
          event.target.value = "";
          return;
        }

        if (getReportFiles(item).length) {
          if (feedback) {
            feedback.textContent = REPORT_REPLACE_BLOCK_MESSAGE;
          }
          event.target.value = "";
          return;
        }

        const currentFileCount = getReportDraftFiles(item).length;
        const reportFiles = await createReportFilesData(selectedFiles, currentFileCount);
        if (!reportFiles.length) {
          return;
        }

        addScheduleReportDraftFiles(row.dataset.id, reportFiles);
        renderScheduleTable();
      } catch (error) {
        if (feedback) {
          feedback.textContent = error.message;
        }
      } finally {
        event.target.value = "";
      }
      return;
    }

    if (!canEdit()) {
      renderScheduleTable();
      return;
    }

    if (event.target.classList.contains("area-check")) {
      const areaChecks = Array.from(row.querySelectorAll(".area-check"));
      const selectedAreas = areaChecks.filter((input) => input.checked).map((input) => input.value);

      if (!selectedAreas.length) {
        event.target.checked = true;
        return;
      }

      updateScheduleItem(row.dataset.id, { areas: selectedAreas });
      renderScheduleTable();
      return;
    }

    if (event.target.classList.contains("person-select")) {
      const item = getScheduleItemById(row.dataset.id);
      const duplicateItem = item && event.target.value
        ? getDuplicatePersonItem(item.date, event.target.value, row.dataset.id)
        : null;

      if (duplicateItem) {
        elements.formError.textContent = formatDuplicatePersonMessage(event.target.value, duplicateItem);
        event.target.value = item.person;
        return;
      }

      elements.formError.textContent = "";
      updateScheduleItem(row.dataset.id, { person: event.target.value });
      renderScheduleTable();
      return;
    }

    if (event.target.classList.contains("status-select")) {
      const status = getStatusOption(event.target.value).value;
      updateScheduleItem(row.dataset.id, { status, done: status === "done" });
      renderScheduleTable();
      if (activeReportDetailId === row.dataset.id) {
        renderReportDetail();
      }
      return;
    }

    if (event.target.classList.contains("done-check")) {
      updateScheduleItem(row.dataset.id, { done: event.target.checked });
      renderScheduleTable();
    }
  });

  elements.scheduleBody.addEventListener("input", (event) => {
    const row = event.target.closest("tr[data-id]");
    if (!row) {
      return;
    }

    if (!canEdit()) {
      return;
    }

    if (!event.target.classList.contains("note-input")) {
      return;
    }

    const updatedItem = updateScheduleItem(row.dataset.id, { note: event.target.value });
    const assignerCell = row.querySelector("[data-assigner-cell]");
    if (updatedItem && assignerCell) {
      assignerCell.innerHTML = renderAssignerContent(updatedItem);
    }
  });

  elements.scheduleBody.addEventListener("click", (event) => {
    const clickTarget = event.target instanceof Element ? event.target : null;
    if (!clickTarget) {
      return;
    }

    const resultButton = clickTarget.closest(".report-result-button");
    if (resultButton) {
      const row = resultButton.closest("tr[data-id]");
      if (!row) {
        return;
      }

      openReportDetail(row.dataset.id, "result");
      return;
    }

    const detailButton = clickTarget.closest(".report-detail-button");
    if (detailButton) {
      const row = detailButton.closest("tr[data-id]");
      if (!row) {
        return;
      }

      openReportDetail(row.dataset.id);
      return;
    }

    const submitButton = clickTarget.closest(".report-submit-button");
    if (submitButton) {
      const row = submitButton.closest("tr[data-id]");
      if (!row) {
        return;
      }

      const currentItem = getScheduleItemById(row.dataset.id);
      if (!canSubmitReportForItem(currentItem)) {
        const feedback = row.querySelector(".report-feedback");
        if (feedback) {
          feedback.textContent = getReportRoomRestrictionMessage(currentItem);
        }
        return;
      }

      if (currentItem && getReportFiles(currentItem).length) {
        const feedback = row.querySelector(".report-feedback");
        if (feedback) {
          feedback.textContent = REPORT_REPLACE_BLOCK_MESSAGE;
        }
        return;
      }

      const updatedItem = submitScheduleReport(row.dataset.id);
      if (!updatedItem || !getReportFiles(updatedItem).length) {
        const feedback = row.querySelector(".report-feedback");
        if (feedback) {
          feedback.textContent = "เลือกไฟล์ก่อนส่งรายงาน";
        }
        return;
      }

      renderScheduleTable();
      return;
    }

    const editButton = clickTarget.closest(".report-edit-button");
    if (editButton) {
      const row = editButton.closest("tr[data-id]");
      if (!row) {
        return;
      }

      const updatedItem = editScheduleSubmittedReport(row.dataset.id);
      if (!updatedItem || getReportFiles(updatedItem).length) {
        const feedback = row.querySelector(".report-feedback");
        if (feedback) {
          feedback.textContent = "แก้ไขได้เฉพาะรายงานที่คุณส่งในห้องของคุณ";
        }
        return;
      }

      renderScheduleTable();
      return;
    }

    const draftRemoveButton = clickTarget.closest(".report-draft-file-remove");
    if (draftRemoveButton) {
      const row = draftRemoveButton.closest("tr[data-id]");
      if (!row) {
        return;
      }

      removeScheduleReportDraftFile(row.dataset.id, draftRemoveButton.dataset.fileId || "");
      renderScheduleTable();
      return;
    }

    const reportRemoveButton = clickTarget.closest(".report-file-remove");
    if (!reportRemoveButton) {
      return;
    }

    const row = reportRemoveButton.closest("tr[data-id]");
    if (!row) {
      return;
    }

    removeScheduleReportFile(row.dataset.id, reportRemoveButton.dataset.fileId || "");
    renderScheduleTable();
  });

  elements.searchInput.addEventListener("input", renderScheduleTable);
  elements.weekFilterSelect.addEventListener("change", renderScheduleTable);
  elements.dayFilterSelect.addEventListener("change", renderScheduleTable);
  elements.hideDoneInput.addEventListener("change", renderScheduleTable);
  elements.exportButton?.addEventListener("click", exportCsv);
  elements.printButton?.addEventListener("click", () => window.print());
  elements.resetButton.addEventListener("click", () => {
    if (!canEdit()) {
      elements.formError.textContent = "บัญชีนี้ดูได้อย่างเดียว";
      return;
    }

    const confirmed = window.confirm("ล้างข้อมูลทั้งหมดและกลับไปใช้ค่าเริ่มต้น?");
    if (!confirmed) {
      return;
    }

    const profiles = state.profiles || {};
    state = {
      ...getDefaultState(),
      profiles,
    };
    state.schedule = stampScheduleItems(state.schedule);
    clearReportFileStorage();
    saveState();
    syncFormFromState();
    elements.searchInput.value = "";
    elements.weekFilterSelect.value = "all";
    elements.dayFilterSelect.value = "all";
    elements.hideDoneInput.checked = false;
    render();
  });
}

renderWeekdayOptions();
syncFormFromState();
bindEvents();
renderAuth();
