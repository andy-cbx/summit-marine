import * as React from 'react';
import { cn } from '@/shared/lib/cn';
import {
	MdOutlineDesignServices,
	MdOutlineMedicalServices,
} from 'react-icons/md';
import { GrTools } from 'react-icons/gr';
import { GoTools } from 'react-icons/go';
import { useModalContext } from '@/widgets/modal/context.modal';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';

export type ServiceOffering = 'design' | 'install' | 'service' | 'repair';

type ServiceCardProps = {
	title: string;
	para: string[];
	img: string;
	isReverse: boolean;
	offerings?: ServiceOffering[];
};

const OFFERING_CONFIG: Record<
	ServiceOffering,
	{ icon: React.ReactNode; label: string }
> = {
	design: {
		icon: <MdOutlineDesignServices className={'size-6 text-blue-950/80'} />,
		label: 'Design & Manufacture',
	},
	install: {
		icon: <GrTools className={'size-6 text-blue-950/80'} />,
		label: 'Installation',
	},
	service: {
		icon: <GoTools className={'size-6 text-blue-950/80'} />,
		label: 'Servicing',
	},
	repair: {
		icon: <MdOutlineMedicalServices className={'size-6 text-blue-950/80'} />,
		label: 'Repairs',
	},
};

export const ServiceCard = ({
	title,
	para,
	img,
	isReverse,
	offerings = [],
}: ServiceCardProps) => {
	const { openModal } = useModalContext();
	return (
		<div
			className={cn(
				'flex des:h-150 w-full flex-col justify-center des:flex-row gap-8 outline-[1.5px] outline-blue-950/20 rounded-3xl pb-8 des:pb-0 -outline-offset-1',
				isReverse ? 'des:pl-8' : 'des:pr-8',
			)}
		>
			<div
				className={cn(
					'box-border flex size-full des:flex-1 flex-col items-center justify-center gap-4 overflow-hidden',
					isReverse && 'des:order-2',
				)}
			>
				<img
					src={img}
					alt={''}
					className={cn(
						'size-full object-cover brightness-90 rounded-t-2xl',
						isReverse
							? 'des:rounded-br-3xl des:rounded-tr-3xl des:rounded-bl-none des:rounded-tl-none'
							: 'des:rounded-bl-3xl des:rounded-tl-3xl des:rounded-br-none des:rounded-tr-none',
					)}
				/>
			</div>
			<div
				className={cn(
					'box-border flex size-full des:flex-[0.8] flex-col items-center justify-center gap-4 des:px-0 px-4',
					isReverse && 'order-1',
				)}
			>
				<h1
					className={
						'font-primary text-3xl font-bold uppercase tracking-wide text-white/75 text-center'
					}
					style={{ textShadow: TEXT_SHADOW_SUBTLE }}
				>
					{title}
				</h1>
				<p
					className={
						'text-justify font-primary text-base text-black/70 gap-6 flex flex-col'
					}
				>
					{para.map((p, i) => (
						<span key={i}>{p}</span>
					))}
				</p>
				<ul
					className={
						'flex w-full flex-col gap-2 px-8 py-4 font-primary text-base text-black/70'
					}
				>
					{offerings.map((offering) => {
						const { icon, label } = OFFERING_CONFIG[offering];
						return (
							<li key={offering} className={'flex flex-row items-center gap-4'}>
								<span
									className={'rounded-[50%] border border-blue-950 p-1.5'}
								>
									{icon}
								</span>
								<p className={'font-primary'}>{label}</p>
							</li>
						);
					})}
				</ul>
				<button
					className={cn(
						'mt-2 w-40 rounded-2xl border border-white py-2 font-primary text-base text-white transition-all duration-500 hover:cursor-pointer',
						'hover:bg-white hover:text-blue-950/60',
					)}
					onClick={() => openModal()}
				>
					Enquire
				</button>
			</div>
		</div>
	);
};
