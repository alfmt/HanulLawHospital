const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', 'public', 'images');

function createSvgPlaceholder(width, height, bgColor, textColor, text, fontSize = 24, noText = false) {
  const textEl = noText ? '' : `<text x="50%" y="50%" font-family="Arial, sans-serif" font-size="${fontSize}" font-weight="bold" fill="${textColor}" text-anchor="middle" dy=".3em" opacity="0.3">${text}</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:${bgColor};stop-opacity:1" />
      <stop offset="100%" style="stop-color:${adjustColor(bgColor, -30)};stop-opacity:1" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#bg)"/>
  ${textEl}
</svg>`;
}

function adjustColor(hex, amount) {
  const num = parseInt(hex.replace('#', ''), 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 0xff) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount));
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount));
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

const images = [
  // Hero images (no text - overlay text is in the component)
  { dir: 'hero', name: 'hero-1.svg', w: 1920, h: 1080, bg: '#1a1a2e', color: '#c9a96e', text: '', size: 32, noText: true },
  { dir: 'hero', name: 'hero-2.svg', w: 1920, h: 1080, bg: '#1f2041', color: '#c9a96e', text: '', size: 32, noText: true },
  { dir: 'hero', name: 'hero-3.svg', w: 1920, h: 1080, bg: '#162447', color: '#c9a96e', text: '', size: 32, noText: true },
  { dir: 'hero', name: 'hero-4.svg', w: 1920, h: 1080, bg: '#1b1b3a', color: '#c9a96e', text: '', size: 32, noText: true },
  { dir: 'hero', name: 'hero-5.svg', w: 1920, h: 1080, bg: '#252550', color: '#c9a96e', text: '', size: 32, noText: true },
  // Doctors
  { dir: 'doctors', name: 'doctor-1.svg', w: 400, h: 533, bg: '#e8e8e8', color: '#1a1a2e', text: 'Doctor 1', size: 20 },
  { dir: 'doctors', name: 'doctor-2.svg', w: 400, h: 533, bg: '#e0e0e0', color: '#1a1a2e', text: 'Doctor 2', size: 20 },
  { dir: 'doctors', name: 'doctor-3.svg', w: 400, h: 533, bg: '#d8d8d8', color: '#1a1a2e', text: 'Doctor 3', size: 20 },
  { dir: 'doctors', name: 'doctor-4.svg', w: 400, h: 533, bg: '#e4e4e4', color: '#1a1a2e', text: 'Doctor 4', size: 20 },
  // Departments
  { dir: 'departments', name: 'dept-internal.svg', w: 600, h: 450, bg: '#f0ebe3', color: '#1a1a2e', text: 'Internal Medicine', size: 18 },
  { dir: 'departments', name: 'dept-orthopedic.svg', w: 600, h: 450, bg: '#e3ecf0', color: '#1a1a2e', text: 'Orthopedics', size: 18 },
  { dir: 'departments', name: 'dept-mental.svg', w: 600, h: 450, bg: '#e8e3f0', color: '#1a1a2e', text: 'Psychiatry', size: 18 },
  { dir: 'departments', name: 'dept-radiology.svg', w: 600, h: 450, bg: '#e3f0ee', color: '#1a1a2e', text: 'Radiology', size: 18 },
  // Treatments
  { dir: 'treatments', name: 'treat-rehab.svg', w: 400, h: 400, bg: '#1a1a2e', color: '#c9a96e', text: 'Rehab', size: 18 },
  { dir: 'treatments', name: 'treat-physio.svg', w: 400, h: 400, bg: '#1a1a2e', color: '#c9a96e', text: 'Physio', size: 18 },
  { dir: 'treatments', name: 'treat-injection.svg', w: 400, h: 400, bg: '#1a1a2e', color: '#c9a96e', text: 'Injection', size: 18 },
  { dir: 'treatments', name: 'treat-checkup.svg', w: 400, h: 400, bg: '#1a1a2e', color: '#c9a96e', text: 'Checkup', size: 18 },
  // Why
  { dir: 'why', name: 'why-1.svg', w: 800, h: 500, bg: '#2d2d4a', color: '#c9a96e', text: 'Collaboration', size: 22 },
  { dir: 'why', name: 'why-2.svg', w: 800, h: 500, bg: '#1f2041', color: '#c9a96e', text: 'Equipment', size: 22 },
  { dir: 'why', name: 'why-3.svg', w: 800, h: 500, bg: '#162447', color: '#c9a96e', text: 'Consultation', size: 22 },
  // Facilities
  { dir: 'facilities', name: 'facility-lobby.svg', w: 600, h: 600, bg: '#f5f0e8', color: '#1a1a2e', text: 'Lobby', size: 18 },
  { dir: 'facilities', name: 'facility-waiting.svg', w: 600, h: 600, bg: '#eef0f5', color: '#1a1a2e', text: 'Waiting Room', size: 18 },
  { dir: 'facilities', name: 'facility-office.svg', w: 600, h: 600, bg: '#f0f5ee', color: '#1a1a2e', text: 'Office', size: 18 },
  { dir: 'facilities', name: 'facility-xray.svg', w: 600, h: 600, bg: '#e8eef5', color: '#1a1a2e', text: 'X-ray Room', size: 18 },
  { dir: 'facilities', name: 'facility-physio.svg', w: 600, h: 600, bg: '#f5eee8', color: '#1a1a2e', text: 'Physio Room', size: 18 },
  { dir: 'facilities', name: 'facility-rehab.svg', w: 600, h: 600, bg: '#eef5f0', color: '#1a1a2e', text: 'Rehab Room', size: 18 },
  { dir: 'facilities', name: 'facility-vip.svg', w: 600, h: 600, bg: '#f0e8f5', color: '#1a1a2e', text: 'VIP Room', size: 18 },
  { dir: 'facilities', name: 'facility-pharmacy.svg', w: 600, h: 600, bg: '#f5f5e8', color: '#1a1a2e', text: 'Pharmacy', size: 18 },
];

images.forEach(img => {
  const dir = path.join(publicDir, img.dir);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  const svg = createSvgPlaceholder(img.w, img.h, img.bg, img.color, img.text, img.size, img.noText);
  fs.writeFileSync(path.join(dir, img.name), svg);
});

console.log(`Generated ${images.length} placeholder SVGs`);
