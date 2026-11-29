import riviera from '@/shared/assets/brand-logos/riv.jpg';
import princess from '@/shared/assets/brand-logos/princess.png';
import sunseeker from '@/shared/assets/brand-logos/sunseeker-logo.png';
import beneteau from '@/shared/assets/brand-logos/beneteau-vector-logo.png';
import caribbean from '@/shared/assets/brand-logos/caribbean.svg';
import maritimo from '@/shared/assets/brand-logos/maritimo.png';
import gradyWhite from '@/shared/assets/brand-logos/gradywhite.jpg';
import viking from '@/shared/assets/brand-logos/viking-yachts-logo.jpg';
import hanse from '@/shared/assets/brand-logos/hanse.png';
import { FaChevronDown } from 'react-icons/fa6';
import { InfiniteScrollLoop } from '@/features/infinite-scroll';
import React from 'react';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';
import type { Brand } from '@/shared/types/brand';
import { cn } from '@/shared/lib/cn';

const BRANDS: Brand[] = [
	{ alt: 'Riviera', img: riviera },
	{ alt: 'Princess', img: princess },
	{ alt: 'Sunseeker', img: sunseeker },
	{ alt: 'Beneteau', img: beneteau },
	{ alt: 'Caribbean', img: caribbean, cardClassName: 'bg-[#001541] px-4' },
	{ alt: 'Maritimo', img: maritimo, cardClassName: 'px-5 des:px-7' },
	{ alt: 'Grady-White', img: gradyWhite },
	{ alt: 'Viking', img: viking },
	{ alt: 'Hanse', img: hanse },
];

const BrandItem: React.FC<Brand> = ({ img, alt, cardClassName }) => {
	return (
		<div
			className={cn(
				'w-40 des:w-64 object-contain flex items-center justify-center bg-white px-2 rounded-2xl',
				cardClassName,
			)}
		>
			<img
				src={img}
				alt={alt}
				className={'h-20 des:h-32 object-contain'}
			/>
		</div>
	);
};

export const ServiceExperience = () => {
	return (
		<section
			className={
				'relative flex w-full max-w-full flex-col gap-8 pt-16 des:pt-32'
			}
		>
			<div className={'flex w-full justify-center'}>
				<span
					className={
						'flex flex-row items-center gap-4 w-full justify-center'
					}
				>
					<h2
						className={
							'tab:text-2xl font-bold uppercase tracking-wide text-white/75'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						Brands we've worked on
					</h2>
					<FaChevronDown
						className={'des:size-6 text-white/75'}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					/>
				</span>
			</div>
			<div
				className={
					'relative z-10 flex w-full flex-col gap-8 des:gap-32 pb-8 des:pb-0'
				}
			>
				<InfiniteScrollLoop
					speed={25}
					objList={BRANDS}
					ItemEl={BrandItem}
				/>
			</div>
		</section>
	);
};
