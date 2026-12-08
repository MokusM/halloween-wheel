import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const VARIANTS = {
	rise: () => ({ opacity: 0, y: 48 }),
	pop: () => ({ opacity: 0, scale: 0.6, y: 24 }),
	tilt: (index) => ({ opacity: 0, y: 90, scale: 0.92, rotation: index % 2 ? 5 : -5 }),
	ghost: () => ({ opacity: 0, scale: 1.35, delay: 0.35 }),
	line: () => ({ scaleX: 0, delay: 0.2 }),
};

export const useReveal = (root, onEnter = () => {}) => {
	const motion = usePreferredReducedMotion();
	let context = null;

	onMounted(() => {
		if (motion.value === 'reduce') {
			onEnter();
			return;
		}
		const element = unrefElement(root);
		context = gsap.context(() => {
			const items = [...element.querySelectorAll('[data-reveal]')].map((item, index) => {
				const { delay = 0, ...from } = (VARIANTS[item.dataset.reveal] || VARIANTS.rise)(index);
				gsap.set(item, from);
				return { item, delay: index * 0.12 + delay };
			});
			const plate = element.querySelector('[data-plate]');

			ScrollTrigger.create({
				trigger: element,
				start: 'top 72%',
				once: true,
				onEnter: () => {
					items.forEach(({ item, delay }) =>
						gsap.to(item, { opacity: 1, y: 0, scale: 1, scaleX: 1, rotation: 0, duration: 0.9, delay, ease: 'power3.out', clearProps: 'transform,opacity' }),
					);
					onEnter();
				},
			});
			if (plate) {
				gsap.fromTo(plate, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: element, scrub: true } });
			}
		}, element);
	});

	onBeforeUnmount(() => context?.revert());
};
