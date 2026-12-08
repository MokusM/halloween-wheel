import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const RAW = new URL('../frames/', import.meta.url);
const OUT = new URL('../app/assets/img/', import.meta.url);
const file = (base, name) => new URL(name, base).pathname.slice(1);

const WHEEL_SCALE = 0.5;
const DISC_COLOR = [35, 29, 58];
const HUB = { x: 1021, y: 1026, radius: 172 };
const POINTER = { left: 954, top: 236, width: 140, height: 200 };

await mkdir(file(OUT, ''), { recursive: true });

const webp = (image, name, quality = 84) => image.webp({ quality, alphaQuality: 90, effort: 6 }).toFile(file(OUT, name));

await webp(sharp(file(RAW, 'background.png')), 'background.webp', 80);
await webp(sharp(file(RAW, 'background.png')).resize({ width: 1344 }), 'background-small.webp', 76);

const trimmed = async (name, size, out) => {
	const { data, info } = await sharp(file(RAW, name)).trim({ threshold: 20 }).toBuffer({ resolveWithObject: true });
	await webp(sharp(data).resize(size), out, 86);
	console.log(out, 'trim offset', -info.trimOffsetLeft, -info.trimOffsetTop, 'size', info.width, info.height);
};

await trimmed('host.png', { height: 1300 }, 'host.webp');
await trimmed('title.png', { width: 1100 }, 'title.webp');

const frame = sharp(file(RAW, 'wheel-frame.png')).ensureAlpha();
const { width } = await frame.metadata();
await webp(frame.clone().resize({ width: width * WHEEL_SCALE }), 'wheel-frame.webp', 86);

const cut = async (area, alphaAt, out) => {
	const { data, info } = await frame.clone().extract(area).raw().toBuffer({ resolveWithObject: true });
	for (let y = 0; y < info.height; y += 1) {
		for (let x = 0; x < info.width; x += 1) {
			const i = (y * info.width + x) * 4;
			data[i + 3] = Math.round(data[i + 3] * alphaAt(x, y, data[i], data[i + 1], data[i + 2]));
		}
	}
	const image = sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } });
	await webp(image.resize({ width: Math.round(info.width * WHEEL_SCALE) }), out, 90);
};

const clamp = (value) => Math.max(0, Math.min(1, value));

await cut(
	{ left: HUB.x - HUB.radius, top: HUB.y - HUB.radius, width: HUB.radius * 2, height: HUB.radius * 2 },
	(x, y) => clamp((HUB.radius - 4 - Math.hypot(x - HUB.radius, y - HUB.radius)) / 14),
	'wheel-hub.webp',
);

await cut(
	POINTER,
	(x, y, r, g, b) => {
		const distance = Math.hypot(r - DISC_COLOR[0], g - DISC_COLOR[1], b - DISC_COLOR[2]);
		return clamp((distance - 26) / 30) * clamp(y / 16);
	},
	'wheel-pointer.webp',
);

for (const name of ['tent', 'alley', 'booth']) {
	await webp(sharp(file(RAW, `${name}.png`)), `${name}.webp`, 78);
	await webp(sharp(file(RAW, `${name}.png`)).resize({ width: 1344 }), `${name}-small.webp`, 74);
}

const split = async (name, names, height) => {
	const sheet = sharp(file(RAW, name)).ensureAlpha();
	const { data, info } = await sheet.clone().raw().toBuffer({ resolveWithObject: true });
	const filled = Array.from({ length: info.width }, (_, x) => {
		for (let y = 0; y < info.height; y += 1) {
			if (data[(y * info.width + x) * 4 + 3] > 24) {
				return true;
			}
		}
		return false;
	});
	const runs = [];
	let start = -1;
	let empty = 0;
	filled.forEach((value, x) => {
		if (value) {
			start = start < 0 ? x : start;
			empty = 0;
			return;
		}
		empty += 1;
		if (start >= 0 && empty === 40) {
			runs.push([start, x - 39]);
			start = -1;
		}
	});
	if (start >= 0) {
		runs.push([start, info.width]);
	}
	if (runs.length !== names.length) {
		throw new Error(`${name}: ${runs.length} parts instead of ${names.length}`);
	}
	for (const [index, [left, right]] of runs.entries()) {
		const part = await sheet.clone().extract({ left, top: 0, width: right - left, height: info.height }).png().toBuffer();
		const cropped = await sharp(part).trim({ threshold: 20 }).toBuffer();
		await webp(sharp(cropped).resize({ height }), names[index], 88);
	}
};

await split('steps-sheet.png', ['step-1.webp', 'step-2.webp', 'step-3.webp'], 560);
await split('pumpkins-sheet.png', ['pumpkin-1.webp', 'pumpkin-2.webp', 'pumpkin-3.webp'], 420);
await split('tokens-sheet.png', ['tier-1.webp', 'tier-2.webp', 'tier-3.webp'], 420);
await split('rewards-sheet.png', ['reward-points.webp', 'reward-spins.webp', 'reward-cashback.webp'], 420);

await trimmed('phone.png', { height: 1100 }, 'superprize.webp');
await trimmed('silhouette.png', { width: 2688 }, 'silhouette.webp');
