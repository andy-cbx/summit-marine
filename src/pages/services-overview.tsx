import React from 'react';
import hero from '@/shared/assets/new-images/summit-04.jpeg';
import { BiSolidFridge } from 'react-icons/bi';
import { FaFan, FaRegSnowflake } from 'react-icons/fa';
import { cn } from '@/shared/lib/cn';
import { useModalContext } from '@/widgets/modal/context.modal';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';
import { CONTACT } from '@/shared/lib/config/contact';

const CALL_BUTTON_CLASSES = cn(
	'w-64 rounded-2xl border-2 border-white py-3 text-base text-white transition-all duration-500',
	'hover:bg-white hover:text-[#a8a6a1]',
);

type Service = {
	icon: React.ReactNode;
	label: string;
};

type ServiceIconProps = {
	service: Service;
};

const ServiceIcon: React.FC<ServiceIconProps> = ({ service }) => {
	return (
		<li className={'flex flex-[0.5] flex-col items-center gap-1'}>
			<span className={'rounded-[50%] border-2 border-blue-950/80 p-2'}>
				{service.icon}
			</span>
			<span className={'text-black/70'}>{service.label}</span>
		</li>
	);
};

type ServiceIconRowProps = {
	services: Service[];
};

const ServiceIconRow: React.FC<ServiceIconRowProps> = ({ services }) => {
	return (
		<ul
			className={
				'flex flex-row justify-center gap-0 text-base text-black/70 w-4/5 mx-auto'
			}
		>
			{services.map((service) => (
				<ServiceIcon key={service.label} service={service} />
			))}
		</ul>
	);
};

const services: Service[][] = [
	[
		{
			icon: <FaFan className={'text-blue-950/80 size-6'} />,
			label: 'Air Con',
		},
		{
			icon: <BiSolidFridge className={'text-blue-950/80 size-6'} />,
			label: 'Refrigeration',
		},
		{
			icon: <FaRegSnowflake className={'text-blue-950/80 size-6'} />,
			label: 'Icemakers',
		},
	],
];

export const ServicesOverview = () => {
	const { openModal } = useModalContext();
	return (
		<section className={'relative flex flex-col'}>
			<div
				className={'flex w-full items-center justify-center des:py-16'}
			>
				<div
					className={
						'flex des:w-content flex-col des:py-16 des:px-16 backdrop-blur-md bg-blue-300/5 shadow-2xl rounded-3xl'
					}
				>
					<div
						className={
							'flex w-full flex-col des:flex-row items-center justify-center gap-16'
						}
					>
						<div
							className={
								'flex w-full flex-1 flex-col gap-8 px-8 des:px-0 pt-8 des:pt-0'
							}
						>
							<h2
								className={cn(
									'font-bold uppercase tracking-wide text-white/75 text-center',
									'text-3xl tab:text-4xl',
								)}
								style={{ textShadow: TEXT_SHADOW_SUBTLE }}
							>
								We Make Boats Even Cooler
							</h2>
							<p
								className={
									'text-justify text-base text-black/70'
								}
							>
								Based on Sydney&#39;s Northern Beaches, Summit
								Marine Refrigeration specialises in marine
								refrigeration and air conditioning services. We
								proudly serve Sydney Harbour, Pittwater, and the
								surrounding areas. Committed to high-quality
								workmanship and exceptional service, we ensure
								that every vessel we work on operates at peak
								performance.
							</p>
							<div className={'flex flex-col gap-6 items-center'}>
								<h3
									className={
										'text-xl font-bold text-white/75 text-center'
									}
									style={{ textShadow: TEXT_SHADOW_SUBTLE }}
								>
									Our Marine Services
								</h3>
								{services.map((line, idx) => (
									<ServiceIconRow key={idx} services={line} />
								))}
							</div>
							<div className={'w-full flex justify-center pt-12'}>
								{/* Phones dial straight away; larger screens open the contact modal. */}
								<a
									href={CONTACT.phone.href}
									className={cn(
										CALL_BUTTON_CLASSES,
										'text-center tab:hidden',
									)}
								>
									Call us today!
								</a>
								<button
									className={cn(
										CALL_BUTTON_CLASSES,
										'hidden tab:block',
									)}
									onClick={() => openModal()}
								>
									Call us today!
								</button>
							</div>
						</div>
						<div
							className={
								'flex h-137.5 flex-1 flex-row overflow-hidden des:rounded-2xl shadow-2xl'
							}
						>
							<img
								src={hero}
								alt={''}
								className={
									'h-full des:rounded-2xl object-cover shadow-2xl contrast-125'
								}
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};
