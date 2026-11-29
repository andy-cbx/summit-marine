import arctickLogo from '@/shared/assets/arctick-certified.jpg';

export const Footer = () => {
	return (
		<footer className={'w-full bg-[#001541] text-white/80'}>
			<div
				className={
					'mx-auto flex des:w-content flex-col tab:flex-row items-center justify-center gap-6 tab:gap-10 px-8 py-10 text-center tab:text-left'
				}
			>
				<div className={'shrink-0 rounded-xl bg-white px-4 py-3'}>
					<img
						src={arctickLogo}
						alt={'ARCtick certified'}
						className={'h-10 des:h-12 w-auto'}
					/>
				</div>
				<div className={'flex flex-col gap-1 text-sm des:text-base'}>
					<p>ARCtick Authorisation No. 59122</p>
					<p>Contractor Licence No. 395158C</p>
					<p className={'pt-2 text-xs des:text-sm text-white/60'}>
						&copy; {new Date().getFullYear()} Summit Marine
						Refrigeration
					</p>
				</div>
			</div>
		</footer>
	);
};
