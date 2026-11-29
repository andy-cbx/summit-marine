import React, { useEffect, useRef } from 'react';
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
	const closeButtonRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!isOpen) return;
		const previouslyFocused = document.activeElement as HTMLElement | null;
		closeButtonRef.current?.focus();

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		document.addEventListener('keydown', onKeyDown);
		return () => {
			document.removeEventListener('keydown', onKeyDown);
			previouslyFocused?.focus();
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;
	return (
		<div
			id={'modal-screen-container'}
			className={
				'fixed inset-0 z-50 flex size-full items-center justify-center tab:px-0 px-3'
			}
		>
			<div
				aria-hidden={true}
				className={'absolute inset-0'}
				style={{ background: 'rgba(0, 0, 0, 0.5)' }}
				onClick={onClose}
			/>
			<div
				id={'modal-inner'}
				role={'dialog'}
				aria-modal={true}
				aria-labelledby={'contact-modal-title'}
				className={cn(
					'relative flex flex-col des:flex-row backdrop-blur-md bg-blue-300/50 shadow-2xl rounded-3xl',
					className,
				)}
			>
				<div
					className={
						'absolute w-full top-0 left-0 flex justify-end p-5 text-white/70'
					}
				>
					<button
						ref={closeButtonRef}
						aria-label={'Close'}
						onClick={onClose}
					>
						<IoClose className={'size-6'} />
					</button>
				</div>
				<div
					className={
						'flex flex-col justify-center gap-8 pt-14 pb-14 tab:pb-16 tab:px-0 px-4'
					}
				>
					<h2
						id={'contact-modal-title'}
						className={
							'text-4xl tab:text-5xl font-bold uppercase tracking-wide text-white/80 tab:text-center'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						CONTACT US
					</h2>
					<p
						className={
							'text-base tab:text-xl font-bold tracking-wide text-white/80 tab:px-16'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						Chat to James Walker, Sydney&#39;s trusted marine
						<br className={'tab:block hidden'} />
						refrigeration and air conditioning specialist.
					</p>
					<ContactLinks
						className={
							'flex flex-col gap-4 tab:px-24 text-sm tab:text-lg text-black/70'
						}
						iconClassName={'size-6 tab:size-7'}
					/>
				</div>
			</div>
		</div>
	);
};
