import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default defineNuxtPlugin(() => {
	gsap.registerPlugin(ScrollTrigger);

	const refresh = useDebounceFn(() => ScrollTrigger.refresh(), 200);

	onNuxtReady(() => new ResizeObserver(refresh).observe(document.body));
});
