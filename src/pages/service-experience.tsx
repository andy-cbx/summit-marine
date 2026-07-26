import riviera from '@/shared/assets/brand-logos/riv.jpg';
import princess from '@/shared/assets/brand-logos/princess.png';
import sunseeker from '@/shared/assets/brand-logos/sunseeker-logo.png';
import beneteau from '@/shared/assets/brand-logos/beneteau-vector-logo.png';
import caribbean from '@/shared/assets/brand-logos/carribbean.jpeg';
import maritimo from '@/shared/assets/brand-logos/maritimo.png';
import gradyWhite from '@/shared/assets/brand-logos/gradywhite.jpg';
import viking from '@/shared/assets/brand-logos/viking-yachts-logo.jpg';
import hanse from '@/shared/assets/brand-logos/hanse.png';
import { FaChevronDown } from 'react-icons/fa6';
import { InfiniteScrollLoop } from '@/features/infinite-scroll';
import React from 'react';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';
import type { Brand } from '@/shared/types/brand';

const BRANDS: Brand[] = [
	{ alt: 'riviera', img: riviera, href: 'https://lctransit.com' },
	{ alt: 'princess', img: princess, href: 'https://elceswim.com/' },
	{ alt: 'sunseeker', img: sunseeker, href: 'https://www.hake.house/' },
	{ alt: 'beneteau', img: beneteau, href: 'https://averagejoescoffee.com.au' },
	{ alt: 'Caribbean', img: caribbean, href: 'https://averagejoescoffee.com.au' },
	{ alt: 'maritimo', img: maritimo, href: 'https://elceswim.com/' },
	{ alt: 'grady-white', img: gradyWhite, href: 'https://www.hake.house/' },
	{ alt: 'viking', img: viking, href: 'https://averagejoescoffee.com.au' },
	{ alt: 'hanse', img: hanse, href: 'https://averagejoescoffee.com.au' },
];

const BrandItem: React.FC<Brand> = ({ img, alt }) => {
	return (
		<div
			className={
				'w-40 des:w-64 object-contain flex items-center justify-center bg-white px-2 rounded-2xl'
			}
		>
			<img
				src={img}
				alt={alt}
				className={
					'h-20 des:h-32 object-contain opacity-100 transition-opacity duration-300 hover:opacity-30'
				}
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
					className={'flex flex-row items-center gap-4 w-full justify-center'}
				>
					<h2
						className={
							'font-primary tab:text-2xl font-bold uppercase tracking-wide text-white/75'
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
				<InfiniteScrollLoop speed={25} objList={BRANDS} ItemEl={BrandItem} />
			</div>
		</section>
	);
};
