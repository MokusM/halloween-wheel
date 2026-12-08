import { Texture } from 'pixi.js';

const canvasOf = (width, height) => {
	const canvas = document.createElement('canvas');
	canvas.width = width;
	canvas.height = height;
	return [canvas, canvas.getContext('2d')];
};

export const glowTexture = () => {
	const [canvas, context] = canvasOf(128, 128);
	const gradient = context.createRadialGradient(64, 64, 0, 64, 64, 64);
	gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
	gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.5)');
	gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.1)');
	gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	context.fillStyle = gradient;
	context.fillRect(0, 0, 128, 128);
	return Texture.from(canvas);
};

export const fogTexture = () => {
	const [canvas, context] = canvasOf(1024, 512);
	for (let index = 0; index < 48; index += 1) {
		const x = Math.random() * 1024;
		const y = 240 + Math.random() * 300;
		const radius = 80 + Math.random() * 150;
		[-1024, 0, 1024].forEach((shift) => {
			const gradient = context.createRadialGradient(x + shift, y, 0, x + shift, y, radius);
			gradient.addColorStop(0, 'rgba(255, 255, 255, 0.11)');
			gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
			context.fillStyle = gradient;
			context.fillRect(x + shift - radius, y - radius, radius * 2, radius * 2);
		});
	}
	return Texture.from(canvas);
};

export const shadeTexture = (radius) => {
	const [canvas, context] = canvasOf(radius * 2, radius * 2);
	const gradient = context.createRadialGradient(radius, radius * 0.8, radius * 0.1, radius, radius, radius);
	gradient.addColorStop(0, 'rgba(255, 240, 200, 0.12)');
	gradient.addColorStop(0.45, 'rgba(0, 0, 0, 0)');
	gradient.addColorStop(1, 'rgba(4, 2, 14, 0.62)');
	context.fillStyle = gradient;
	context.beginPath();
	context.arc(radius, radius, radius, 0, Math.PI * 2);
	context.fill();
	return Texture.from(canvas);
};
