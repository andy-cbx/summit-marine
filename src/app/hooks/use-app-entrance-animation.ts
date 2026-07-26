import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollSmoother } from 'gsap/ScrollSmoother';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

export const useAppEntranceAnimation = () => {
	const pageRef = useRef<HTMLDivElement | null>(null);

	useGSAP(() => {
		const smoother = ScrollSmoother.get();
		if (smoother) {
			smoother.scrollTo(0, false);
		} else {
			gsap.set(window, { scrollTo: 0 });
		}

		const el = pageRef.current;
		if (!el) return;

		gsap.killTweensOf(el);
		gsap.fromTo(
			el,
			{ autoAlpha: 0, y: 20 },
			{
				autoAlpha: 1,
				y: 0,
				duration: 2,
				ease: 'power2.inOut',
				delay: 0.5,
			},
		);

		ScrollTrigger.refresh();
	});

	return pageRef;
};
