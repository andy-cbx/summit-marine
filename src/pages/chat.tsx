import React from 'react';
import { MapView } from '@/features/map/map';
import { ContactLinks } from '@/shared/ui/contact-links';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';

export const Chat = () => {
	return (
		<section
			className={
				'flex w-full flex-col items-center justify-center bg-black/10 des:py-32'
			}
		>
			<div
				className={
					'flex des:w-content flex-col des:flex-row backdrop-blur-md bg-blue-300/5 shadow-2xl des:rounded-3xl'
				}
			>
				<div
					className={
						'flex w-full flex-1 flex-col justify-center gap-8 py-12 des:py-16 des:px-0 px-8'
					}
				>
					<h1
						className={
							'font-primary text-4xl des:text-5xl font-bold uppercase tracking-wide text-white/80 des:text-center'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						CONTACT US
					</h1>
					<p
						className={
							'font-primary text-base des:text-xl font-bold tracking-wide text-white/80 des:px-16'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						Chat to James Walker – Sydney's trusted marine refrigeration and
						air conditioning specialist.
					</p>
					<ContactLinks
						className={'flex flex-col gap-4 des:px-24'}
						iconClassName={'size-6 des:size-7'}
						linkClassName={'font-primary text-sm des:text-lg text-black/70'}
					/>
				</div>
				<div
					className={
						'relative aspect-square flex des:h-auto des:aspect-2/1 w-full flex-1 justify-end des:overflow-hidden des:rounded-e-2xl shadow-2xl'
					}
				>
					<MapView />
				</div>
			</div>
		</section>
	);
};
