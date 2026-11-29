import * as React from 'react';
import marineAirCon from '@/shared/assets/Dometic+sailing+boat+inside+.jpg';
import marineRefrigeration from '@/shared/assets/EOS_Dometic_Day3_2588_Sailboat_Drinks_Final.jpg';
import marineIceMakers from '@/shared/assets/sm-ice-makers.webp';
import triangleMark from '@/shared/assets/Summit Marine_Logo Master_02-NEG.png';
import { ServiceExperience } from '@/pages/service-experience';
import { ServiceCard } from '@/pages/service-card';

const BrandDivider = () => {
	return (
		<div
			aria-hidden={true}
			className={'-my-8 flex w-full items-center justify-center gap-6'}
		>
			<span className={'h-px w-24 des:w-40 bg-white/40'} />
			<img
				src={triangleMark}
				alt={''}
				className={'h-9 des:h-11 w-auto select-none opacity-90'}
			/>
			<span className={'h-px w-24 des:w-40 bg-white/40'} />
		</div>
	);
};

export const Services = () => {
	return (
		<section
			id={'services'}
			className={
				'relative flex w-full flex-col items-center justify-center des:py-16'
			}
		>
			<div
				className={
					'flex des:w-content flex-col items-center justify-center gap-16 des:py-16 py-8 px-4 des:px-16 backdrop-blur-2xl shadow-2xl rounded-3xl'
				}
			>
				<ServiceCard
					title={'Marine Air Conditioning'}
					para={[
						'Summit Marine Refrigeration provides specialist marine air conditioning solutions for vessels of all sizes. We design, install, and service self-contained (240V AC, 12V, 24V & 48V DC), split, and chilled water air conditioning systems to suit your vessel and operating conditions.',
						'We are experienced service agents for Dometic, Flow Marine Systems, and Webasto, ensuring manufacturer-approved servicing and reliable long-term performance.',
					]}
					img={marineAirCon}
					isReverse={false}
					offerings={['design', 'install', 'service', 'repair']}
				/>
				<BrandDivider />
				<ServiceCard
					title={'Marine Refrigeration'}
					para={[
						"Summit Marine Refrigeration provides custom marine refrigeration solutions for vessels of all sizes, from game fishing boats to sailing yachts and superyachts. We design, build, install, and service fridge and freezer systems, custom-built refrigeration, eutectic plate systems, and DC-powered compressor systems, with each installation tailored to the vessel's layout, power availability, and operating requirements for reliable marine performance.",
					]}
					img={marineRefrigeration}
					isReverse={true}
					offerings={['design', 'install', 'service', 'repair']}
				/>
				<BrandDivider />
				<ServiceCard
					title={'Marine Ice Makers'}
					para={[
						"When you're out on the stunning Sydney Harbour, nothing beats a frosty beverage. Enjoy a steady supply of ice with our marine ice maker services. We supply, install, service, and repair ice makers from leading brands including U-Line, Vitrifrigo, and Hoshizaki, helping you make the most of your time on the water.",
					]}
					img={marineIceMakers}
					isReverse={false}
					offerings={['install', 'service', 'repair']}
				/>
			</div>
			<div className={'des:w-3/4 w-full mx-auto pb-8'}>
				<ServiceExperience />
			</div>
		</section>
	);
};
