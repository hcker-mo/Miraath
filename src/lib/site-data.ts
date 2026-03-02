export const SITE = {
  name: "Miraath Institute",
  arabic: "ميراث",
  instagram: "https://www.instagram.com/miraathinstitute/",
  teachers: "Sh Abdullahi • Sh Kyle • Sh Ghazaly",
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#roadmap", label: "Schedule" },
  { href: "/#programmes", label: "Programme" },
  { href: "/#teachers", label: "Teachers" },
  { href: "/dashboard", label: "Dashboard" },
] as const;

export const DASHBOARD_NAV = [
  { href: "/dashboard", label: "Overview", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { href: "/dashboard/courses", label: "Courses", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
  { href: "/dashboard/recordings", label: "Live Recordings", icon: "M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" },
  { href: "/dashboard/sessions", label: "Past Sessions", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { href: "/dashboard/teachers", label: "Teachers", icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
  { href: "/dashboard/roadmap", label: "Schedule", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
  { href: "/", label: "Back to Home", icon: "M10 19l-7-7m0 0l7-7m-7 7h18" },
] as const;

export const TEACHERS = [
  { name: "Sh Abdullahi", arabic: "الشيخ عبد الله", handle: "@abdullahishire_", instagram: "https://www.instagram.com/abdullahishire_/" },
  { name: "Sh Kyle", arabic: "الشيخ كايل", handle: null, instagram: null },
  { name: "Sh Ghazaly", arabic: "الشيخ الغزالي", handle: null, instagram: null },
] as const;

export const SCHEDULE = [
  { title: "Usūl ul-Fiqh", arabic: "أصول الفقه", text: "Al-Waraqāt by Al-Mahalli", day: "Saturday", time: "11:00 AM — 12:30 PM", zoom: false },
  { title: "Hadith", arabic: "الحديث", text: "'Umdatul Ahkām", day: "Monday", time: "5:00 PM — 6:30 PM", zoom: true },
  { title: "Tazkiya", arabic: "التزكية", text: "Mukhtasar Minhāj al-Qāsidin", day: "Tuesday", time: "6:30 PM — 8:00 PM", zoom: false },
] as const;

export const PROGRAMMES = [
  { title: "Usūl ul-Fiqh", arabic: "أصول الفقه", text: "Al-Waraqāt by Al-Mahalli" },
  { title: "Hadith", arabic: "الحديث", text: "'Umdatul Ahkām" },
  { title: "Tazkiya", arabic: "التزكية", text: "Mukhtasar Minhāj al-Qāsidin" },
] as const;

export const COURSES = [
  { id: "usul", title: "Usūl ul-Fiqh", arabic: "أصول الفقه", text: "Explanation of Al-Waraqāt by Al-Mahalli", schedule: "Saturday, 11:00 AM - 12:30 PM" },
  { id: "hadith", title: "Hadith", arabic: "الحديث", text: "'Umdatul Ahkām", schedule: "Monday, 5:00 PM - 6:30 PM (Remote via Zoom)" },
  { id: "tazkiya", title: "Tazkiya", arabic: "التزكية", text: "Mukhtasar Minhāj al-Qāsidin", schedule: "Tuesday, 6:30 PM - 8:00 PM" },
] as const;

/** Live Zoom sessions — join links for classes that stream on Zoom. Replace joinUrl with your real Zoom meeting link. */
export const LIVE_ZOOM_SESSIONS = [
  {
    id: "hadith",
    subject: "Hadith",
    arabic: "الحديث",
    title: "'Umdatul Ahkām",
    joinUrl: "https://zoom.us/j/EXAMPLE_MEETING_ID",
    day: "Monday",
    time: "5:00 PM — 6:30 PM",
    /** Set true when class is in progress so "Live now" badge shows. Toggle manually or derive from schedule. */
    isLiveNow: false,
  },
  // Add more Zoom classes here, e.g. if Usūl or Tazkiya move to Zoom
] as const;

/** Past Zoom sessions — cloud recording links. Add each recording manually after it’s available in Zoom. */
export const PAST_ZOOM_SESSIONS = [
  {
    id: "hadith-1",
    subject: "Hadith",
    arabic: "الحديث",
    title: "'Umdatul Ahkām — Session 1",
    date: "Feb 24, 2026",
    duration: "1h 28m",
    /** Zoom cloud recording playback URL (from Zoom → Recordings → Share). */
    recordingUrl: "https://zoom.us/rec/play/EXAMPLE_RECORDING_ID",
    /** Optional: if Zoom allows embed, use that URL here and we can show inline player. */
    embedUrl: null as string | null,
  },
  // Add more past sessions as recordings become available
] as const;

export const DASHBOARD_QUICK_LINKS = [
  { title: "Courses", desc: "Usūl ul-Fiqh, Hadith, Tazkiya", href: "/dashboard/courses" },
  { title: "Live Recordings", desc: "Watch class recordings", href: "/dashboard/recordings" },
  { title: "Past Sessions", desc: "Past Zoom session links", href: "/dashboard/sessions" },
  { title: "Teachers", desc: SITE.teachers, href: "/dashboard/teachers" },
] as const;
