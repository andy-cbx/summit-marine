import React from 'react';
import portrait from '@/shared/assets/jimmi-sm.jpeg';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';

export const About = () => {
	return (
		<section
			className={'flex w-full items-center justify-center des:py-32'}
		>
			<div className={'des:w-content des:px-16'}>
				<div
					className={
						'flex w-full flex-col des:flex-row backdrop-blur-md bg-blue-300/5 shadow-2xl des:rounded-3xl'
					}
				>
					<div
						className={
							'hidden des:flex relative justify-end order-2 des:order-1 w-1/3 des:rounded-s-2xl overflow-hidden'
						}
					>
						<img
							src={portrait}
							alt={'James Walker, Summit Marine Refrigeration'}
							className={
								'absolute bottom-0 left-0 scale-[1.3] origin-bottom-left object-cover shadow-2xl h-full'
							}
						/>
					</div>
					<div
						className={
							'flex w-full flex-1 flex-col des:gap-8 gap-4 px-8 des:px-16 des:py-16 py-10 order-1 des:order-2 items-center des:items-start'
						}
					>
						<h2
							className={
								'text-4xl des:text-5xl font-bold uppercase tracking-wide text-white/80'
							}
							style={{ textShadow: TEXT_SHADOW_SUBTLE }}
						>
							ABOUT US
						</h2>
						<h3
							className={
								'text-2xl des:text-3xl font-bold tracking-widest text-white/80 text-center'
							}
							style={{ textShadow: TEXT_SHADOW_SUBTLE }}
						>
							Servicing Sydney for over 30 years
						</h3>
						<p
							className={
								'text-justify text-base text-black/70 des:pt-0 pt-4'
							}
						>
							Summit Marine Refrigeration is a specialist marine
							refrigeration and air conditioning business
							servicing Sydney Harbour, Pittwater, and the east
							coast of Australia.
						</p>
						<p className={'text-justify text-base text-black/70'}>
							Since 1987, Summit Marine has delivered
							professional, high-quality service solutions for
							both pleasure craft and commercial vessels. From
							routine maintenance and breakdowns to full system
							refits, we've been a trusted name in the marine
							industry for decades.
						</p>
						<p className={'text-justify text-base text-black/70'}>
							We provide expert sales, service, and repairs for
							marine refrigeration, air conditioning, and custom
							cooling systems, always tailored to suit the demands
							of life at sea.
						</p>
						<div
							className={
								'flex des:hidden h-[50dvh] w-full rounded-3xl overflow-hidden shadow-2xl my-4'
							}
						>
							<img
								src={portrait}
								alt={
									'James Walker, Summit Marine Refrigeration'
								}
								className={
									'object-cover shadow-2xl size-full tab:object-[0%_75%]'
								}
							/>
						</div>
						<p className={'text-justify text-base text-black/70'}>
							Summit Marine aligns with leading marine
							refrigeration and climate control suppliers to
							ensure your vessel is fitted with the best-suited
							equipment for performance, reliability, and
							efficiency. Whether it's a new installation,
							upgrade, or service support, we help you get the
							most out of your onboard systems.
						</p>
						<p className={'text-justify text-base text-black/70'}>
							We hold your peace of mind at heart, delivering
							dependable results backed by experience,
							craftsmanship, and care.
						</p>
						<p className={'text-justify text-base text-black/70'}>
							When your environment demands excellence, trust
							Summit.
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};
