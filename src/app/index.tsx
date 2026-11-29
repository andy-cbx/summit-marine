import { useEffect } from 'react';
import { AppProvider } from './provider';
import AppRoot from '@/app/root';
import {
	ModalContextProvider,
	useModalContext,
} from '@/widgets/modal/context.modal';
import {
	ScrollContextProvider,
	useScrollContext,
} from '@/widgets/layout/context.scroll-container';

const ScrollLockBridge = () => {
	const { isModalOpen } = useModalContext();
	const { lockScroll } = useScrollContext();

	useEffect(() => {
		lockScroll(isModalOpen);
	}, [isModalOpen, lockScroll]);

	return null;
};

export const App = () => {
	return (
		<AppProvider>
			<ScrollContextProvider>
				<ModalContextProvider>
					<ScrollLockBridge />
					<AppRoot />
				</ModalContextProvider>
			</ScrollContextProvider>
		</AppProvider>
	);
};
