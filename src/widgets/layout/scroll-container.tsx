import { useGSAP } from '@gsap/react';
import React from 'react';
import ScrollSmoother from 'gsap/ScrollSmoother';
import { useScrollContext } from '@/widgets/layout/context.scroll-container';

export const ScrollContainer = ({
	children,
}: {
	children: React.ReactNode;
}) => {
	const { scrollRef } = useScrollContext();

	useGSAP(() => {
		scrollRef.current = ScrollSmoother.create({
			wrapper: '#main-wrapper',
			content: '#main-content',
			smooth: 1.3,
		});
	}, [scrollRef]);

	return (
		<div id={'main-wrapper'} className={'w-full'}>
			<div id={'main-content'} className={'relative w-full'}>
				{children}
			</div>
		</div>
	);
};
