import * as React from 'react';
import { useEffect, useRef } from 'react';
import logo from '@/shared/assets/Summit Marine_Logo Master_03-NEG.png';
import heroVideo from '@/shared/assets/video/summit-marine-landing-optimised_4.mp4';
import heroPoster from '@/shared/assets/video/hero-poster.jpg';
import { cn } from '@/shared/lib/cn';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useModalContext } from '@/widgets/modal/context.modal';
import { useScrollContext } from '@/widgets/layout/context.scroll-container';

export const Landing = () => {
	const [videoLoaded, setVideoLoaded] = React.useState(false);
	const videoRef = useRef<HTMLVideoElement>(null);
	const { openModal } = useModalContext();
	const { scrollTo } = useScrollContext();

	// The video can finish loading before React attaches onLoadedData
	// (cached file, or after hydration), so check its state on mount too.
	useEffect(() => {
		if (videoRef.current && videoRef.current.readyState >= 2) {
			setVideoLoaded(true);
		}
	}, []);

	useGSAP(() => {
		if (videoLoaded) {
			gsap.from(
				['#sub-heading-text', '#move-announcement', '#btn-container'],
				{
					opacity: 0,
					yPercent: 100,
					filter: 'blur(20px)',
					duration: 1.5,
					delay: 1.5,
				},
			);
			gsap.from('#logo-img', {
				opacity: 0.5,
				filter: 'blur(70px)',
				duration: 1.5,
				delay: 1,
			});
		}
	}, [videoLoaded]);

	return (
		<section
			className={
				'relative flex h-dvh w-full justify-center overflow-hidden'
			}
		>
			<video
				ref={videoRef}
				src={heroVideo}
				poster={heroPoster}
				autoPlay
				controls={false}
				muted
				className={'size-full object-cover'}
				playsInline={true}
				onLoadedData={() => setVideoLoaded(true)}
			/>
			<div
				className={
					'absolute inset-0 flex h-full des:w-content flex-col items-center justify-center tab:pb-8 mx-auto'
				}
			>
				<h1 className={'flex w-full justify-center'}>
					<img
						id={'logo-img'}
						src={logo}
						alt={'Summit Marine Refrigeration'}
						className={
							'w-full des:w-auto max-h-[58vh] object-contain des:px-0 px-4'
						}
					/>
				</h1>
				<div className={'flex flex-col items-center justify-center'}>
					<div
						id={'sub-heading-text'}
						className={
							'text-center des:text-4xl tracking-normal text-white'
						}
					>
						Servicing Sydney for over 30 years
					</div>
					<div
						id={'btn-container'}
						className={
							'flex flex-row items-center justify-center gap-4 pt-8'
						}
					>
						<button
							className={cn(
								'des:w-56 w-40 text-sm rounded-2xl border-2 border-white py-3 des:text-xl text-white transition-all duration-500',
								'hover:bg-white hover:text-[#a8a6a1]',
							)}
							onClick={() => scrollTo('services')}
						>
							Our Services
						</button>
						<button
							className={cn(
								'des:w-56 w-40 rounded-2xl bg-[#a8a6a1] py-3 text-sm des:text-xl text-white transition-all duration-500 border-2 border-white',
								'hover:bg-white hover:text-[#a8a6a1]',
							)}
							onClick={() => openModal()}
						>
							Let&#39;s Chat
						</button>
					</div>
				</div>
			</div>
			<div
				id={'move-announcement'}
				className={
					'absolute inset-x-0 bottom-8 mx-auto w-fit max-w-[calc(100%-3rem)] rounded-full border border-white/60 bg-white/10 px-4 py-1.5 text-center text-sm des:text-lg text-white backdrop-blur-sm'
				}
			>
				We&#39;ve moved! Come find us at the Royal Motor Yacht Club
				Broken Bay
			</div>
		</section>
	);
};
