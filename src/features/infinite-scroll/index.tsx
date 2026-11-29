import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';
import { cn } from '@/shared/lib/cn';

type InfiniteScrollProps<T extends object> = {
	speed?: number;
	isReversed?: boolean;
	isVertical?: boolean;
	doesSlowOnHover?: boolean;
	className?: string;
	objList: T[];
	ItemEl: React.FC<T>;
};

export const InfiniteScrollLoop = <T extends object>({
	speed = 20,
	isReversed = false,
	isVertical = false,
	doesSlowOnHover = true,
	className,
	objList,
	ItemEl,
}: InfiniteScrollProps<T>) => {
	const containerRef = useRef<HTMLDivElement>(null);
	const timeline = useRef<GSAPTimeline | undefined>(undefined);
	const timelineTimeScaleTween = useRef<GSAPTween | undefined>(undefined);

	useGSAP(
		() => {
			gsap.set(containerRef.current, {
				yPercent: isReversed && isVertical ? -50 : 0,
				xPercent: isReversed && !isVertical ? -50 : 0,
			});

			timeline.current = gsap
				.timeline({
					defaults: { ease: 'none', repeat: -1 },
				})
				.to(containerRef.current, {
					yPercent: isReversed || !isVertical ? 0 : -50,
					xPercent: isReversed || isVertical ? 0 : -50,
					duration: speed,
				})
				.set(containerRef.current, { yPercent: 0, xPercent: 0 });

			if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
				timeline.current.pause();
			}
		},
		{ dependencies: [isReversed, isVertical, speed], revertOnUpdate: true },
	);

	const onPointerEnter = () => {
		if (!timeline.current || !doesSlowOnHover) return;
		timelineTimeScaleTween.current?.kill();
		timelineTimeScaleTween.current = gsap.to(timeline.current, {
			timeScale: 0.5,
			duration: 0.4,
		});
	};

	const onPointerLeave = () => {
		if (!timeline.current || !doesSlowOnHover) return;
		timelineTimeScaleTween.current?.kill();
		timelineTimeScaleTween.current = gsap.to(timeline.current, {
			timeScale: 1,
			duration: 0.4,
		});
	};

	// The items are repeated 4 times so the loop is seamless. Only the first
	// copy of each item is exposed to assistive tech; the repeats are hidden.
	const elements = [...objList, ...objList];
	const renderList = (isRepeat: boolean) => (
		<div
			aria-hidden={isRepeat || undefined}
			className={cn(
				'flex gap-16',
				isVertical
					? 'flex-col h-fit justify-center'
					: 'flex-row w-fit items-center',
			)}
		>
			{elements.map((item, index) => {
				const isLast = index === elements.length - 1;
				return (
					<div
						key={index}
						aria-hidden={
							(!isRepeat && index >= objList.length) || undefined
						}
						className={cn(
							'relative flex h-fit w-fit items-center justify-center shrink-0',
							isLast && (isVertical ? 'mb-8' : 'mr-16'),
						)}
					>
						<ItemEl {...item} />
					</div>
				);
			})}
		</div>
	);

	return (
		<div
			className={cn(
				'select-none overflow-hidden',
				isVertical ? 'max-h-full' : 'max-w-full',
				className,
			)}
			onPointerEnter={onPointerEnter}
			onPointerLeave={onPointerLeave}
			style={{
				maskImage: isVertical
					? `linear-gradient(to bottom, transparent 0%, black 25%, black 75%, transparent 100%)`
					: `linear-gradient(to right, transparent 0%, black 25%, black 75%, transparent 100%)`,
			}}
		>
			<div
				ref={containerRef}
				className={cn(
					'flex text-nowrap',
					isVertical ? 'flex-col h-fit' : 'w-fit',
				)}
			>
				{renderList(false)}
				{renderList(true)}
			</div>
		</div>
	);
};
