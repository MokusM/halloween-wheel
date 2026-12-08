import { Container, Sprite } from 'pixi.js';

const TINTS = [0x4dffb0, 0x4dffb0, 0x8dffd0, 0xffb85a];

export const createEmbers = (texture, count) => {
	const layer = new Container();
	const sparks = Array.from({ length: count }, () => {
		const sprite = new Sprite(texture);
		sprite.anchor.set(0.5);
		sprite.blendMode = 'add';
		layer.addChild(sprite);
		return { sprite, x: 0, y: 0, speed: 0, drift: 0, phase: 0, life: 0, span: 1, size: 1 };
	});

	const launch = (spark, width, height, anywhere) => {
		spark.x = Math.random() * width;
		spark.y = anywhere ? Math.random() * height : height + 20;
		spark.speed = 18 + Math.random() * 46;
		spark.drift = 8 + Math.random() * 22;
		spark.phase = Math.random() * Math.PI * 2;
		spark.span = 5 + Math.random() * 7;
		spark.life = anywhere ? Math.random() * spark.span : 0;
		spark.size = 6 + Math.random() * 16;
		spark.sprite.tint = TINTS[Math.floor(Math.random() * TINTS.length)];
	};

	const scatter = (width, height) => sparks.forEach((spark) => launch(spark, width, height, true));

	const update = (delta, time, width, height) => {
		sparks.forEach((spark) => {
			spark.life += delta;
			if (spark.life > spark.span || spark.y < -30) {
				launch(spark, width, height, false);
			}
			spark.y -= spark.speed * delta;
			const fade = Math.sin((spark.life / spark.span) * Math.PI);
			spark.sprite.position.set(spark.x + Math.sin(time * 0.9 + spark.phase) * spark.drift, spark.y);
			spark.sprite.width = spark.size;
			spark.sprite.height = spark.size;
			spark.sprite.alpha = fade * (0.55 + Math.sin(time * 6 + spark.phase) * 0.25);
		});
	};

	return { view: layer, update, scatter };
};
