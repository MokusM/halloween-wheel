import { Application, TilingSprite } from 'pixi.js';

export const FONT = 'Fira Sans Condensed';

export const loadFonts = () =>
	Promise.all([document.fonts.load(`900 40px "${FONT}"`, 'Спін Spin 100'), document.fonts.load(`700 20px "${FONT}"`, 'БАЛІВ POINTS')]);

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export const isSmall = (root) => Math.max(root.clientWidth, root.clientHeight) * Math.min(window.devicePixelRatio, 2) < 1400;

export const fogLayer = (texture, tint) => {
	const fog = new TilingSprite({ texture, width: 16, height: 16 });
	fog.tint = tint;
	return fog;
};

export const placeFog = (fog, width, height, share, alpha) => {
	const fogHeight = height * share;
	fog.width = width;
	fog.height = fogHeight;
	fog.y = height - fogHeight;
	fog.tileScale.set(fogHeight / 512);
	fog.alpha = alpha;
};

export const createStage = async (root, calm) => {
	const app = new Application();
	await app.init({
		resizeTo: root,
		backgroundAlpha: 0,
		antialias: true,
		autoDensity: true,
		resolution: Math.min(window.devicePixelRatio, 2),
	});
	root.appendChild(app.canvas);

	const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
	let time = 0;
	let frame = () => {};

	const tick = (ticker) => {
		const delta = Math.min(ticker.deltaMS / 1000, 0.05);
		time += delta;
		pointer.x += (pointer.targetX - pointer.x) * Math.min(1, delta * 3);
		pointer.y += (pointer.targetY - pointer.y) * Math.min(1, delta * 3);
		frame(delta, time);
	};

	const render = () => {
		frame(0, time);
		app.render();
	};

	const onPointer = (event) => {
		pointer.targetX = (event.clientX / window.innerWidth) * 2 - 1;
		pointer.targetY = (event.clientY / window.innerHeight) * 2 - 1;
	};

	const watcher = new IntersectionObserver(([entry]) => {
		if (calm) {
			return;
		}
		if (entry.isIntersecting) {
			app.ticker.start();
		} else {
			app.ticker.stop();
		}
	});

	const run = (update, onResize) => {
		frame = update;
		app.renderer.on('resize', () => {
			onResize();
			if (calm) {
				render();
			}
		});
		onResize();
		if (calm) {
			app.ticker.stop();
			render();
			return;
		}
		app.ticker.add(tick);
		window.addEventListener('pointermove', onPointer);
		watcher.observe(root);
	};

	const destroy = () => {
		watcher.disconnect();
		window.removeEventListener('pointermove', onPointer);
		app.destroy(true, { children: true });
	};

	return { app, pointer, run, render, destroy };
};
