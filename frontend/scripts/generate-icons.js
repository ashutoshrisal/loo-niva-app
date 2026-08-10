const sharp = require('sharp');
const path = require('path');

const SRC = path.join(__dirname, '..', 'logo.jpg');
const PUB = path.join(__dirname, '..', 'public');
const MIP = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

const launcher = { 'mipmap-mdpi': 48, 'mipmap-hdpi': 72, 'mipmap-xhdpi': 96, 'mipmap-xxhdpi': 144, 'mipmap-xxxhdpi': 192 };
const foreground = { 'mipmap-mdpi': 108, 'mipmap-hdpi': 162, 'mipmap-xhdpi': 216, 'mipmap-xxhdpi': 324, 'mipmap-xxxhdpi': 432 };

const splashSizes = {
  'drawable': { w: 480, h: 320 },
  'drawable-port-mdpi': { w: 320, h: 480 },
  'drawable-port-hdpi': { w: 480, h: 800 },
  'drawable-port-xhdpi': { w: 720, h: 1280 },
  'drawable-port-xxhdpi': { w: 960, h: 1600 },
  'drawable-port-xxxhdpi': { w: 1280, h: 1920 },
  'drawable-land-mdpi': { w: 480, h: 320 },
  'drawable-land-hdpi': { w: 800, h: 480 },
  'drawable-land-xhdpi': { w: 1280, h: 720 },
  'drawable-land-xxhdpi': { w: 1600, h: 960 },
  'drawable-land-xxxhdpi': { w: 1920, h: 1280 },
};

async function gen(src, size, out, round = false) {
  let p = sharp(src).resize(size, size, { fit: 'cover', position: 'centre' });
  if (round) {
    const mask = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/></svg>`);
    p = p.composite([{ input: mask, blend: 'dest-in' }]);
  }
  await p.png().toFile(out);
  console.log('OK:', out);
}

// Adaptive icon foreground: logo centered within the safe zone (~66% of canvas)
async function genAdaptiveForeground(src, size, out) {
  const safeZoneRatio = 0.66;
  const logoSize = Math.round(size * safeZoneRatio);
  const logo = await sharp(src)
    .resize(logoSize, logoSize, { fit: 'cover', position: 'centre' })
    .png()
    .toBuffer();
  const left = Math.round((size - logoSize) / 2);
  const top = Math.round((size - logoSize) / 2);
  await sharp({
    create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } }
  })
    .composite([{ input: logo, left, top }])
    .png()
    .toFile(out);
  console.log('OK:', out);
}

async function genSplash(src, w, h, out) {
  // Center the logo on a white background
  const logoSize = Math.round(Math.min(w, h) * 0.4);
  const logo = await sharp(src)
    .resize(logoSize, logoSize, { fit: 'cover', position: 'centre' })
    .png()
    .toBuffer();
  const left = Math.round((w - logoSize) / 2);
  const top = Math.round((h - logoSize) / 2);
  await sharp({
    create: { width: w, height: h, channels: 4, background: { r: 255, g: 255, b: 255, alpha: 1 } }
  })
    .composite([{ input: logo, left, top }])
    .png()
    .toFile(out);
  console.log('OK:', out);
}

(async () => {
  for (const [d, s] of Object.entries(launcher)) {
    const dir = path.join(MIP, d);
    await gen(SRC, s, path.join(dir, 'ic_launcher.png'));
    await gen(SRC, s, path.join(dir, 'ic_launcher_round.png'), true);
  }
  for (const [d, s] of Object.entries(foreground)) {
    await genAdaptiveForeground(SRC, s, path.join(MIP, d, 'ic_launcher_foreground.png'));
  }
  for (const [d, { w, h }] of Object.entries(splashSizes)) {
    await genSplash(SRC, w, h, path.join(MIP, d, 'splash.png'));
  }
  await gen(SRC, 32, path.join(PUB, 'icon.png'));
  await gen(SRC, 180, path.join(PUB, 'apple-icon.png'));
  await gen(SRC, 192, path.join(PUB, 'icon-192.png'));
  await gen(SRC, 512, path.join(PUB, 'icon-512.png'));
  console.log('All icons generated!');
})().catch(e => { console.error(e); process.exit(1); });
