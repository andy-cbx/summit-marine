import { CONTACT } from '@/shared/lib/config/contact';

export const MainErrorFallback = () => {
	return (
		<div
			className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-blue-500/60 px-8 text-center text-white"
			role="alert"
		>
			<h1 className="text-2xl font-bold">Something went wrong</h1>
			<p>
				Please refresh the page, or call us on{' '}
				<a className="underline" href={CONTACT.phone.href}>
					{CONTACT.phone.display}
				</a>
				.
			</p>
			<button
				className="rounded-2xl border-2 border-white px-8 py-2 transition-all duration-500 hover:bg-white hover:text-[#a8a6a1]"
				onClick={() => window.location.reload()}
			>
				Refresh
			</button>
		</div>
	);
};
