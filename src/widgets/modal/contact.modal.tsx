import React from 'react';
import { cn } from '@/shared/lib/cn';
import { IoClose } from 'react-icons/io5';
import { ContactLinks } from '@/shared/ui/contact-links';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';

export type ModalProps = {
	className?: string;
	isOpen: boolean;
	onClose: () => void;
};

export const ContactModal: React.FC<ModalProps> = ({
	className,
	isOpen,
	onClose,
}) => {
	if (!isOpen) return null;
	return (
		<button
			id={'modal-screen-container'}
			className={cn(
				'fixed inset-0 z-50 flex size-full items-center justify-center',
			)}
			style={{ background: 'rgba(0, 0, 0, 0.5)' }}
			onClick={onClose}
		>
			<button
				id={'modal-wrapper'}
				className={'flex size-auto tab:px-0 px-3'}
				onClick={(e) => e.stopPropagation()}
			>
				<div
					id={'modal-inner'}
					className={cn(
						'hover:cursor-auto relative',
						'flex flex-col des:flex-row backdrop-blur-md bg-blue-300/50 shadow-2xl rounded-3xl relative',
						className,
					)}
				>
					<div
						className={
							'absolute w-full top-0 left-0 flex justify-end p-5 text-white/70'
						}
					>
						<button onClick={() => onClose()}>
							<IoClose className={'size-6'} />
						</button>
					</div>
					<div
						className={
							'flex flex-col justify-center gap-8 pt-12 pb-14 tab:pb-16 pt-14 tab:px-0 px-4'
						}
					>
						<h1
							className={
								'font-primary text-4xl tab:text-5xl font-bold uppercase tracking-wide text-white/80 tab:text-center'
							}
							style={{ textShadow: TEXT_SHADOW_SUBTLE }}
						>
							CONTACT US
						</h1>
						<p
							className={
								'font-primary text-base tab:text-xl font-bold tracking-wide text-white/80 tab:px-16'
							}
							style={{ textShadow: TEXT_SHADOW_SUBTLE }}
						>
							Chat to James Walker – Sydney's trusted marine
							<br className={'tab:block hidden'} />
							refrigeration and air conditioning specialist.
						</p>
						<ContactLinks
							className={
								'flex flex-col gap-4 tab:px-24 font-primary text-sm tab:text-lg text-black/70'
							}
							iconClassName={'size-6 tab:size-7'}
						/>
					</div>
				</div>
			</button>
		</button>
	);
};
