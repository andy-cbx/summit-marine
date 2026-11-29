import React from 'react';
import { ScrollContainer } from '@/widgets/layout/scroll-container';
import { Footer } from '@/widgets/layout/footer';
import HomeRoute from '@/routes';
import bgHero from '@/shared/assets/bg-fixed.webp';
import { ContactModal } from '@/widgets/modal/contact.modal';
import { useModalContext } from '@/widgets/modal/context.modal';
import { useAppEntranceAnimation } from '@/app/hooks/use-app-entrance-animation';

const AppRoot = () => {
	const pageRef = useAppEntranceAnimation();
	const { isModalOpen, closeModal } = useModalContext();

	return (
		<div id={'app-wrapper'} className={'relative overflow-hidden'}>
			<div
				id="bg-vid"
				className={'fixed inset-0 -z-10 size-full bg-blue-500/60'}
			>
				<img
					src={bgHero}
					alt={''}
					className={
						'size-full object-cover opacity-40 contrast-125 brightness-75'
					}
				/>
			</div>
			<ContactModal isOpen={isModalOpen} onClose={closeModal} />
			<ScrollContainer>
				<div ref={pageRef}>
					<HomeRoute />
					<Footer />
				</div>
			</ScrollContainer>
		</div>
	);
};

export default AppRoot;
