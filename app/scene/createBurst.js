import { Container, Sprite } from 'pixi.js';

const TINTS = [0x4dffb0, 0x8dffd0, 0xffc45e, 0xffe9a8, 0xe2882a];
const FLASH_SPAN = 0.9;

export const createBurst = (texture, count) => {
	const layer = new Container();
	const flash = new Sprite(texture);
	const sparks = Array.from({ length: count }, () => {
		const sprite = new Sprite(texture);
		sprite.anchor.set(0.5);
		sprite.blendMode = 'add';
		sprite.visible = false;
		layer.addChild(sprite);
		return { sprite, x: 0, y: 0, vx: 0, vy: 0, life: 0, span: 1, size: 1, spin: 0 };
	});
	const ring = { life: FLASH_SPAN, radius: 1 };
	let gravity = 0;

	flash.anchor.set(0.5);
	flash.tint = 0x4dffb0;
	flash.blendMode = 'add';
	flash.visible = false;
	layer.addChildAt(flash, 0);

	const fire = (x, y, radius, share = 1) => {
		gravity = radius * 1.2;
		ring.life = 0;
		ring.radius = radius;
		flash.position.set(x, y);
		flash.visible = true;
		sparks.slice(0, Math.round(count * share)).forEach((spark) => {
			const angle = Math.random() * Math.PI * 2;
			const speed = radius * (1.2 + Math.random() * 2.4);
			spark.x = x + Math.cos(angle) * radius * 0.9;
			spark.y = y + Math.sin(angle) * radius * 0.9;
			spark.vx = Math.cos(angle) * speed;
			spark.vy = Math.sin(angle) * speed - radius * 0.6;
			spark.span = 1.1 + Math.random() * 1.1;
			spark.life = 0;
			spark.size = radius * (0.06 + Math.random() * 0.12);
			spark.spin = Math.random() * 10;
			spark.sprite.tint = TINTS[Math.floor(Math.random() * TINTS.length)];
			spark.sprite.visible = true;
		});
	};

	const update = (delta) => {
		if (flash.visible) {
			ring.life += delta;
			const done = Math.min(1, ring.life / FLASH_SPAN);
			flash.visible = done < 1;
			flash.width = ring.radius * (2.2 + done * 1.6);
			flash.height = flash.width;
			flash.alpha = 0.75 * (1 - done) ** 2;
		}
		sparks.forEach((spark) => {
			if (!spark.sprite.visible) {
				return;
			}
			spark.life += delta;
			if (spark.life > spark.span) {
				spark.sprite.visible = false;
				return;
			}
			const drag = Math.max(0, 1 - delta * 1.5);
			spark.vx *= drag;
			spark.vy = spark.vy * drag + gravity * delta;
			spark.x += spark.vx * delta;
			spark.y += spark.vy * delta;
			const left = 1 - spark.life / spark.span;
			const twinkle = 0.7 + Math.sin(spark.life * 30 + spark.spin) * 0.3;
			spark.sprite.position.set(spark.x, spark.y);
			spark.sprite.width = spark.size * (0.4 + left * 0.8);
			spark.sprite.height = spark.sprite.width;
			spark.sprite.alpha = Math.min(1, left * 1.6) * twinkle;
		});
	};

	return { view: layer, fire, update };
};
