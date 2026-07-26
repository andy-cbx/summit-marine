import { useGSAP } from '@gsap/react';
import React, {
	createContext,
	PropsWithChildren,
	useCallback,
	useContext,
	useRef,
} from 'react';
import ScrollSmoother from 'gsap/ScrollSmoother';

export const GLOBAL_SCRUB = 1.5;

type ScrollContextProps = {
	scrollRef: React.MutableRefObject<ScrollSmoother | undefined> | undefined;
	fadeRef: React.RefObject<HTMLDivElement | null>;
	lockScroll: (_locked: boolean) => void;
	unlockScroll: () => void;
	scrollTo: (_eid: string) => void;
};

const ScrollContext = createContext<ScrollContextProps | null>(null);

export const useScrollContext = () => {
	const context = useContext(ScrollContext);
	if (!context) {
		throw new Error('context has to be used within <ScrollContext.Provider>');
	}
	return context;
};

export const ScrollContextProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	const scrollRef = useRef<ScrollSmoother | undefined>(undefined);
	const fadeRef = useRef<HTMLDivElement | null>(null);

	const lockScroll = useCallback((locked: boolean) => {
		if (scrollRef?.current) {
			scrollRef.current.paused(locked);
		}
	}, []);

	const unlockScroll = useCallback(() => {
		if (scrollRef?.current) {
			scrollRef.current.paused(false);
		}
	}, []);

	const scrollTo = useCallback(
		(eid: string) => {
			requestAnimationFrame(() => {
				scrollRef?.current?.scrollTo(`#${eid}`, true);
			});
		},
		[scrollRef],
	);

	return (
		<ScrollContext.Provider
			value={{
				scrollRef,
				fadeRef,
				lockScroll,
				unlockScroll,
				scrollTo,
			}}
		>
			{children}
		</ScrollContext.Provider>
	);
};
