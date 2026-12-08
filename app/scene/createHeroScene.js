import gsap from 'gsap';
import { Assets, Container, Sprite } from 'pixi.js';
import backgroundUrl from '~/assets/img/background.webp';
import backgroundSmallUrl from '~/assets/img/background-small.webp';
import hostUrl from '~/assets/img/host.webp';
import frameUrl from '~/assets/img/wheel-frame.webp';
import hubUrl from '~/assets/img/wheel-hub.webp';
import pointerUrl from '~/assets/img/wheel-pointer.webp';
import { createEmbers } from './createEmbers';
import { createHost } from './createHost';
import { clamp, createStage, fogLayer, isSmall, loadFonts, placeFog } from './createStage';
import { createWheel } from './createWheel';
import { fogTexture, glowTexture } from './textures';

const WORLD = { width: 2688, height: 1152 };
const WHEEL = { x: 1630, y: 560, radius: 370, frame: 506 };
const HOST = { x: 2180, y: 1040, height: 800 };
const GROUP = { width: 1170, right: 2430 };
const STACK = { center: 1830, width: 1180, height: 880 };

const placeFor = (width, height) => {
	const wide = width / height > 1.5;
	const cover = Math.max(width / WORLD.width, height / WORLD.height);
	const focus = wide ? 1420 : 1900;
	const x = clamp(width / 2 - focus * cover, width - WORLD.width * cover, 0);
	const y = (height - WORLD.height * cover) * 0.7;

	if (wide) {
		const fit = (width * 0.59) / GROUP.width;
		if (fit >= cover) {
			return { cover, x, y, actors: { scale: cover, x, y } };
		}
		return { cover, x, y, actors: { scale: fit, x: width * 0.99 - GROUP.right * fit, y: y + HOST.y * (cover - fit) } };
	}

	const scale = Math.min((width * 0.98) / STACK.width, (height * 0.47) / STACK.height);
	return { cover, x, y, actors: { scale, x: width / 2 - STACK.center * scale, y: height * 0.985 - HOST.y * scale } };
};

export const createHeroScene = async (root, { calm, onLayout }) => {
	const stage = await createStage(root, calm);
	const { app, pointer } = stage;
	const [background, hostTexture, frame, hub, pointerTexture] = await Promise.all([
		Assets.load(isSmall(root) ? backgroundSmallUrl : backgroundUrl),
		Assets.load(hostUrl),
		Assets.load(frameUrl),
		Assets.load(hubUrl),
		Assets.load(pointerUrl),
		loadFonts(),
	]);
	const textures = { glow: glowTexture(), host: hostTexture, frame, hub, pointer: pointerTexture };
	const mist = fogTexture();

	const backdrop = new Sprite(background);
	const fogBack = fogLayer(mist, 0x79d9d0);
	const actors = new Container();
	const groundGlow = new Sprite(textures.glow);
	const wheel = createWheel(textures);
	const host = createHost(textures);
	const fogFront = fogLayer(mist, 0x5b4a94);
	const embers = createEmbers(textures.glow, calm ? 26 : 70);
	const state = { zoom: calm ? 1.03 : 1.14, wheel: calm ? 1 : 0, host: calm ? 1 : 0, fog: calm ? 1 : 0 };

	groundGlow.anchor.set(0.5);
	groundGlow.width = 900;
	groundGlow.height = 150;
	groundGlow.tint = 0x2fe69a;
	groundGlow.blendMode = 'add';
	groundGlow.position.set(WHEEL.x, 1010);
	wheel.view.position.set(WHEEL.x, WHEEL.y);
	host.view.position.set(HOST.x, HOST.y);
	host.view.scale.set(HOST.height / hostTexture.height);
	actors.addChild(groundGlow, wheel.view, host.view);
	app.stage.addChild(backdrop, fogBack, actors, fogFront, embers.view);

	const update = (delta, time) => {
		const { width, height } = app.screen;
		const place = placeFor(width, height);
		const zoom = state.zoom;

		backdrop.scale.set((place.cover * zoom * WORLD.width) / background.width);
		backdrop.position.set(width / 2 - (width / 2 - place.x) * zoom + pointer.x * 10, height / 2 - (height / 2 - place.y) * zoom + pointer.y * 6);
		actors.scale.set(place.actors.scale);
		actors.position.set(place.actors.x + pointer.x * 22, place.actors.y + pointer.y * 10);

		wheel.view.scale.set((WHEEL.radius / WHEEL.frame) * (0.7 + 0.3 * state.wheel));
		wheel.view.y = WHEEL.y + Math.sin(time * 1.1) * 9;
		wheel.view.alpha = Math.min(1, state.wheel * 1.6);
		groundGlow.alpha = (0.26 + Math.sin(time * 1.7) * 0.05) * state.wheel;
		host.view.y = HOST.y + (1 - state.host) * 110;
		host.view.alpha = Math.min(1, state.host * 1.8);

		placeFog(fogBack, width, height, 0.6, state.fog * 0.34);
		placeFog(fogFront, width, height, 0.6, state.fog * 0.5);
		fogBack.tilePosition.set(time * 14 + pointer.x * 16, 0);
		fogFront.tilePosition.set(-time * 26 + 300 + pointer.x * 34, 0);

		wheel.update(delta, time);
		host.update(time);
		embers.update(delta, time, width, height);
	};

	const onResize = () => {
		const { width, height } = app.screen;
		const { actors: group } = placeFor(width, height);
		embers.scatter(width, height);
		onLayout(group.x + (WHEEL.x - WHEEL.radius) * group.scale, group.y + (WHEEL.y - WHEEL.radius - 20) * group.scale);
	};

	stage.run(update, onResize);

	const intro = () => {
		if (calm) {
			return;
		}
		gsap.timeline()
			.to(state, { zoom: 1.03, duration: 2.6, ease: 'power2.out' }, 0)
			.to(state, { fog: 1, duration: 2, ease: 'power1.out' }, 0.1)
			.to(state, { wheel: 1, duration: 1.3, ease: 'back.out(1.5)' }, 0.5)
			.add(() => wheel.kick(), 0.5)
			.to(state, { host: 1, duration: 1.1, ease: 'power3.out' }, 0.95);
	};

	const destroy = () => {
		gsap.killTweensOf(state);
		stage.destroy();
	};

	return { intro, destroy };
};
