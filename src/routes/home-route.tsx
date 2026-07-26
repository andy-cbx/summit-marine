import * as React from 'react';
import heroFiller03 from '@/shared/assets/new-images/summit-05-opt.jpg';
import heroFiller02 from '@/shared/assets/new-images/summit-07-opt.jpg';
import heroFiller01 from '@/shared/assets/sailboat_ocean_marine_sailing_london.jpg';
import { About } from '@/pages/about';
import { AuthorisedBrands } from '@/pages/authorised-brands';
import { Chat } from '@/pages/chat';
import { HeroFiller } from '@/pages/hero-filler';
import { Landing } from '@/pages/landing';
import { Services } from '@/pages/services';
import { ServicesOverview } from '@/pages/services-overview';
/* PLOP_INJECT_IMPORT */

const HomeRoute = () => {
	return (
		<main className={'relative'}>
			<Landing />
			<div className={'w-full flex relative justify-center des:pt-8'}>
				<ServicesOverview />
			</div>
			<div className={'des:w-3/4 mx-auto pb-8 w-full'}>
				<AuthorisedBrands />
			</div>
			<HeroFiller
				img={heroFiller01}
				text={'Marine expertise to keep you cool'}
			/>
			<Services />
			<HeroFiller
				img={heroFiller03}
				className={'h-[75vh]'}
				imgClassName={'object-center'}
			/>
			<About />
			<HeroFiller img={heroFiller02} className={'h-[65vh]'} />
			<Chat />
		</main>
	);
};

export default HomeRoute;
