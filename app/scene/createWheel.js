import gsap from 'gsap';
import { Container, Graphics, Sprite, Text } from 'pixi.js';
import { SECTORS, SECTOR_STYLES } from '~/constants/wheel';
import { FONT } from './createStage';
import { shadeTexture } from './textures';

const RADIUS = 376;
const HUB_RADIUS = 78;
const TURN = Math.PI * 2;
const STEP = TURN / SECTORS.length;
const IDLE_SPEED = 0.06;

const createFace = () => {
	const face = new Container();
	const lines = new Graphics();
	const pegs = new Graphics();

	SECTORS.forEach((sector, index) => {
		const angle = index * STEP - Math.PI / 2;
		const style = SECTOR_STYLES[sector.kind];
		const edge = angle - STEP / 2;

		face.addChild(
			new Graphics()
				.moveTo(0, 0)
				.arc(0, 0, RADIUS, edge, edge + STEP)
				.closePath()
				.fill(style.fill),
		);
		lines.moveTo(Math.cos(edge) * HUB_RADIUS, Math.sin(edge) * HUB_RADIUS).lineTo(Math.cos(edge) * RADIUS, Math.sin(edge) * RADIUS);
		pegs.circle(Math.cos(edge) * (RADIUS - 12), Math.sin(edge) * (RADIUS - 12), 7);
	});

	lines.stroke({ width: 3, color: 0xd9b25f, alpha: 0.85 });
	lines.circle(0, 0, RADIUS - 2).stroke({ width: 6, color: 0xb98a3a });
	lines.circle(0, 0, RADIUS - 24).stroke({ width: 2, color: 0xf3d892, alpha: 0.35 });
	pegs.fill(0xf7dfa0);

	const shade = new Sprite(shadeTexture(RADIUS));
	const flash = new Graphics()
		.moveTo(0, 0)
		.arc(0, 0, RADIUS, -Math.PI / 2 - STEP / 2, -Math.PI / 2 + STEP / 2)
		.closePath()
		.fill(0xfff2c0);

	shade.anchor.set(0.5);
	flash.blendMode = 'add';
	flash.alpha = 0;
	face.addChild(shade, flash, lines, pegs);

	SECTORS.forEach((sector, index) => {
		const style = SECTOR_STYLES[sector.kind];
		const label = new Container();
		const value = new Text({
			text: sector.value,
			style: {
				fontFamily: FONT,
				fontWeight: '900',
				fontSize: sector.size ?? 66,
				fill: style.text,
				dropShadow: { color: 0x000000, alpha: 0.45, blur: 3, distance: 3, angle: Math.PI / 2 },
			},
		});
		const caption = new Text({
			text: sector.caption.toUpperCase(),
			style: { fontFamily: FONT, fontWeight: '700', fontSize: 21, letterSpacing: 1.5, fill: style.caption },
		});

		value.anchor.set(0.5);
		value.rotation = Math.PI / 2;
		value.x = RADIUS * 0.76;
		caption.anchor.set(0.5);
		caption.rotation = Math.PI / 2;
		caption.x = RADIUS * 0.585;
		label.rotation = index * STEP - Math.PI / 2;
		label.addChild(value, caption);
		face.addChild(label);
	});

	return { face, flash };
};

export const createWheel = (textures) => {
	const wheel = new Container();
	const glow = new Sprite(textures.glow);
	const frame = new Sprite(textures.frame);
	const { face, flash } = createFace();
	const hub = new Sprite(textures.hub);
	const pointer = new Sprite(textures.pointer);

	let spinning = false;
	let held = false;
	let slot = 0;

	glow.anchor.set(0.5);
	glow.width = 1560;
	glow.height = 1560;
	glow.tint = 0x35f0a0;
	glow.blendMode = 'add';
	frame.anchor.set(0.5, 518 / 1024);
	hub.anchor.set(0.5);
	hub.position.set(-1.5, -5);
	pointer.anchor.set(0.5, 0);
	pointer.position.set(0, -400);
	wheel.addChild(glow, frame, face, hub, pointer);

	const update = (delta, time) => {
		if (!spinning && !held) {
			face.rotation += IDLE_SPEED * delta;
		}
		const next = Math.floor((face.rotation + STEP / 2) / STEP);
		if (next !== slot) {
			slot = next;
			pointer.rotation = -0.2;
		}
		pointer.rotation += (0 - pointer.rotation) * Math.min(1, delta * 14);
		glow.alpha = 0.3 + Math.sin(time * 1.7) * 0.06;
	};

	const spin = (onResult, instant) => {
		if (spinning) {
			return;
		}
		const index = Math.floor(Math.random() * SECTORS.length);
		const offset = (Math.random() - 0.5) * STEP * 0.6;
		const target = Math.ceil(face.rotation / TURN) * TURN + TURN * 5 - index * STEP + offset;

		spinning = true;
		gsap.to(face, {
			rotation: target,
			duration: instant ? 0.01 : 6.5,
			ease: 'power3.out',
			onComplete: () => {
				spinning = false;
				held = true;
				flash.rotation = index * STEP;
				if (!instant) {
					gsap.fromTo(flash, { alpha: 0.5 }, { alpha: 0, duration: 0.45, repeat: 3, ease: 'power1.in' });
				}
				onResult(SECTORS[index]);
			},
		});
	};

	const kick = () => gsap.fromTo(face, { rotation: face.rotation - TURN * 1.25 }, { rotation: face.rotation, duration: 2.4, ease: 'power3.out' });

	const release = () => {
		held = false;
	};

	return { view: wheel, update, spin, kick, release };
};
