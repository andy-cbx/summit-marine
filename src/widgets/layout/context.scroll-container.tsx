import React, {
	createContext,
	PropsWithChildren,
	useCallback,
	useContext,
	useMemo,
	useRef,
} from 'react';
import ScrollSmoother from 'gsap/ScrollSmoother';

type ScrollContextProps = {
	scrollRef: { current: ScrollSmoother | null };
	lockScroll: (_locked: boolean) => void;
	scrollTo: (_eid: string) => void;
};

const ScrollContext = createContext<ScrollContextProps | null>(null);

export const useScrollContext = () => {
	const context = useContext(ScrollContext);
	if (!context) {
		throw new Error(
			'context has to be used within <ScrollContext.Provider>',
		);
	}
	return context;
};

export const ScrollContextProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	const scrollRef = useRef<ScrollSmoother | null>(null);

	const lockScroll = useCallback((locked: boolean) => {
		scrollRef.current?.paused(locked);
	}, []);

	const scrollTo = useCallback((eid: string) => {
		requestAnimationFrame(() => {
			if (scrollRef.current) {
				scrollRef.current.scrollTo(`#${eid}`, true);
			} else {
				document
					.getElementById(eid)
					?.scrollIntoView({ behavior: 'smooth' });
			}
		});
	}, []);

	const value = useMemo(
		() => ({ scrollRef, lockScroll, scrollTo }),
		[lockScroll, scrollTo],
	);

	return (
		<ScrollContext.Provider value={value}>
			{children}
		</ScrollContext.Provider>
	);
};
