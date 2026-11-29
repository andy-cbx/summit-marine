import React from 'react';
import cruisair from '@/shared/assets/brand-logos/Cruisair_logo.jpg';
import dometic from '@/shared/assets/brand-logos/dometic.svg';
import indel from '@/shared/assets/brand-logos/indel-webasto.png';
import flowMarine from '@/shared/assets/brand-logos/Low-Marine-Systems_Metallic-Logo-2.jpg';
import { FaChevronDown } from 'react-icons/fa6';
import { InfiniteScrollLoop } from '@/features/infinite-scroll';
import { TEXT_SHADOW_SUBTLE } from '@/shared/lib/constants/styles';
import type { Brand } from '@/shared/types/brand';

const BRANDS: Brand[] = [
	{ alt: 'Dometic', img: dometic },
	{ alt: 'Indel Webasto Marine', img: indel },
	{ alt: 'Cruisair', img: cruisair },
	{ alt: 'Flow Marine Systems', img: flowMarine },
];

const BrandItem: React.FC<Brand> = ({ img, alt }) => {
	return (
		<div className={'w-40 des:w-64'}>
			<img src={img} alt={alt} className={'w-fit object-contain'} />
		</div>
	);
};

export const AuthorisedBrands = () => {
	return (
		<section className={'relative flex w-full flex-col gap-8 py-16'}>
			<div className={'flex w-full justify-center'}>
				<span className={'flex flex-row items-center gap-4'}>
					<h2
						className={
							'des:text-2xl font-bold uppercase tracking-wide text-white/75'
						}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					>
						we are authorised service agents for
					</h2>
					<FaChevronDown
						className={'des:size-6 text-white/75'}
						style={{ textShadow: TEXT_SHADOW_SUBTLE }}
					/>
				</span>
			</div>
			<div
				className={
					'relative z-10 flex w-full flex-col gap-8 des:gap-16'
				}
			>
				<InfiniteScrollLoop
					speed={20}
					objList={BRANDS}
					ItemEl={BrandItem}
				/>
			</div>
		</section>
	);
};
