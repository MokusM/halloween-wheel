import gsap from 'gsap';
import { Assets, Container, Sprite } from 'pixi.js';
import pumpkinLeftUrl from '~/assets/img/pumpkin-1.webp';
import pumpkinRightUrl from '~/assets/img/pumpkin-3.webp';
import tentUrl from '~/assets/img/tent.webp';
import tentSmallUrl from '~/assets/img/tent-small.webp';
import frameUrl from '~/assets/img/wheel-frame.webp';
import hubUrl from '~/assets/img/wheel-hub.webp';
import pointerUrl from '~/assets/img/wheel-pointer.webp';
import { createBurst } from './createBurst';
import { createEmbers } from './createEmbers';
import { clamp, createStage, fogLayer, isSmall, loadFonts, placeFog } from './createStage';
import { createWheel } from './createWheel';
import { fogTexture, glowTexture } from './textures';

const WORLD = { width: 2688, height: 1152 };
const SPOT = { x: 1344, y: 850 };
const WHEEL_SPAN = 880;

const createLantern = (texture, glow, side) => {
	const view = new Container();
	const light = new Sprite(glow);
	const body = new Sprite(texture);

	light.anchor.set(0.5);
	light.tint = 0xff9a3a;
	light.blendMode = 'add';
	body.anchor.set(0.5, 1);
	view.addChild(light, body);
	return { view, light, body, side };
};

export const createWheelScene = async (root, { calm, slot, onResult }) => {
	const stage = await createStage(root, calm);
	const { app, pointer } = stage;
	const [tent, frame, hub, pointerTexture, pumpkinLeft, pumpkinRight] = await Promise.all([
		Assets.load(isSmall(root) ? tentSmallUrl : tentUrl),
		Assets.load(frameUrl),
		Assets.load(hubUrl),
		Assets.load(pointerUrl),
		Assets.load(pumpkinLeftUrl),
		Assets.load(pumpkinRightUrl),
		loadFonts(),
	]);
	const glow = glowTexture();
	const mist = fogTexture();

	const backdrop = new Sprite(tent);
	const fogBack = fogLayer(mist, 0x79d9d0);
	const groundGlow = new Sprite(glow);
	const lanterns = [createLantern(pumpkinLeft, glow, -1), createLantern(pumpkinRight, glow, 1)];
	const wheel = createWheel({ glow, frame, hub, pointer: pointerTexture });
	const fogFront = fogLayer(mist, 0x5b4a94);
	const embers = createEmbers(glow, calm ? 20 : 50);
	const burst = createBurst(glow, 140);
	const state = { show: calm ? 1 : 0 };
	const box = { x: 0, y: 0, size: 1 };

	groundGlow.anchor.set(0.5);
	groundGlow.tint = 0x2fe69a;
	groundGlow.blendMode = 'add';
	app.stage.addChild(backdrop, fogBack, groundGlow, ...lanterns.map((lantern) => lantern.view), wheel.view, fogFront, embers.view, burst.view);

	const measure = () => {
		const outer = root.getBoundingClientRect();
		const inner = slot.getBoundingClientRect();
		box.size = Math.max(1, inner.width);
		box.x = inner.left - outer.left + inner.width / 2;
		box.y = inner.top - outer.top + inner.height / 2;
	};

	const update = (delta, time) => {
		measure();
		const { width, height } = app.screen;
		const { x, y, size } = box;
		const floor = y + size * 0.47;
		const scale = Math.max(Math.max(width / WORLD.width, height / WORLD.height) * 1.03, size / WHEEL_SPAN);

		backdrop.scale.set((scale * WORLD.width) / tent.width);
		backdrop.position.set(
			clamp(x - SPOT.x * scale, width - WORLD.width * scale + 12, -12) + pointer.x * 10,
			clamp(floor - SPOT.y * scale, height - WORLD.height * scale + 8, -8) + pointer.y * 6,
		);

		wheel.view.position.set(x + pointer.x * 14, y + Math.sin(time * 1.1) * size * 0.008);
		wheel.view.scale.set((size / 1024) * (0.7 + 0.3 * state.show));
		wheel.view.alpha = Math.min(1, state.show * 1.6);
		groundGlow.position.set(x, floor);
		groundGlow.width = size * 1.2;
		groundGlow.height = size * 0.18;
		groundGlow.alpha = (0.26 + Math.sin(time * 1.7) * 0.05) * state.show;

		lanterns.forEach(({ view, light, body, side }, index) => {
			const tall = size * 0.2;
			body.scale.set(tall / body.texture.height);
			light.width = tall * 2.8;
			light.height = tall * 2.8;
			light.y = -tall * 0.45;
			light.alpha = 0.3 + Math.sin(time * 9 + index * 2) * 0.05 + Math.sin(time * 23 + index) * 0.03;
			view.position.set(x + side * size * 0.52 + pointer.x * 20, floor + size * 0.05);
			view.alpha = Math.min(1, state.show * 1.4);
		});

		placeFog(fogBack, width, height, 0.5, 0.3);
		placeFog(fogFront, width, height, 0.42, 0.46);
		fogBack.tilePosition.set(time * 12 + pointer.x * 16, 0);
		fogFront.tilePosition.set(-time * 22 + 300 + pointer.x * 30, 0);

		wheel.update(delta, time);
		embers.update(delta, time, width, height);
		burst.update(delta);
	};

	stage.run(update, () => embers.scatter(app.screen.width, app.screen.height));

	const enter = () => {
		if (calm) {
			return;
		}
		gsap.to(state, { show: 1, duration: 1.2, ease: 'back.out(1.4)' });
		wheel.kick();
	};

	const spin = () =>
		wheel.spin((sector) => {
			if (calm) {
				stage.render();
			} else if (!sector.empty) {
				burst.fire(box.x, box.y, box.size / 2, sector.prize === 'super' ? 1 : 0.55);
			}
			onResult(sector);
		}, calm);

	const destroy = () => {
		gsap.killTweensOf(state);
		stage.destroy();
	};

	return { enter, spin, release: wheel.release, destroy };
};
