import { Container, MeshPlane, Sprite } from 'pixi.js';

const FEET = 0.55;
const LANTERN = { u: 0.869, v: 0.296 };
const EYES = [
	{ u: 0.592, v: 0.101 },
	{ u: 0.627, v: 0.101 },
];

const smooth = (from, to, value) => {
	const amount = Math.max(0, Math.min(1, (value - from) / (to - from)));
	return amount * amount * (3 - 2 * amount);
};

const sway = (u, v, time) => {
	const lift = (1 - v) ** 1.6;
	const arm = smooth(0.45, 0.1, u) * (1 - smooth(0.3, 0.42, v));
	const lantern = smooth(0.72, 0.9, u) * (1 - smooth(0.36, 0.46, v));
	const tail = smooth(0.5, 0.2, u) * smooth(0.45, 0.6, v) * (1 - smooth(0.74, 0.86, v));

	return {
		x: Math.sin(time * 0.8) * 7 * lift + Math.sin(time * 2.1 + v * 9) * 6 * tail + Math.sin(time * 1.1) * 4 * lantern,
		y: Math.sin(time * 1.6) * 5 * lift + Math.sin(time * 1.3 + 0.6) * 11 * arm + Math.sin(time * 1.3 + 2) * 5 * lantern,
	};
};

const glowAt = (texture, size, tint) => {
	const sprite = new Sprite(texture);
	sprite.anchor.set(0.5);
	sprite.width = size;
	sprite.height = size;
	sprite.tint = tint;
	sprite.blendMode = 'add';
	return sprite;
};

export const createHost = (textures) => {
	const host = new Container();
	const { width, height } = textures.host;
	const shadow = new Sprite(textures.glow);
	const body = new MeshPlane({ texture: textures.host, verticesX: 12, verticesY: 16 });
	const buffer = body.geometry.getBuffer('aPosition');
	const rest = buffer.data.slice();
	const lantern = glowAt(textures.glow, 520, 0x3dffa8);
	const eyes = EYES.map(() => glowAt(textures.glow, 46, 0x7dffc4));
	const left = -width * FEET;

	shadow.anchor.set(0.5);
	shadow.width = 640;
	shadow.height = 120;
	shadow.tint = 0x000000;
	shadow.alpha = 0.6;
	shadow.position.set(20, -14);
	body.position.set(left, -height);
	host.addChild(shadow, body, lantern, ...eyes);

	const pin = (sprite, point, time) => {
		const shift = sway(point.u, point.v, time);
		sprite.position.set(left + point.u * width + shift.x, (point.v - 1) * height + shift.y);
	};

	const update = (time) => {
		for (let index = 0; index < rest.length; index += 2) {
			const shift = sway(rest[index] / width, rest[index + 1] / height, time);
			buffer.data[index] = rest[index] + shift.x;
			buffer.data[index + 1] = rest[index + 1] + shift.y;
		}
		buffer.update();
		pin(lantern, LANTERN, time);
		lantern.alpha = 0.5 + Math.sin(time * 9) * 0.05 + Math.sin(time * 23) * 0.04;
		eyes.forEach((eye, index) => {
			pin(eye, EYES[index], time);
			eye.alpha = 0.55 + Math.sin(time * 2.4) * 0.25;
		});
	};

	update(0);

	return { view: host, update };
};
