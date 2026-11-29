import React, {
	PropsWithChildren,
	useCallback,
	useContext,
	useMemo,
	createContext,
} from 'react';

type ModalContextProps = {
	isModalOpen: boolean;
	openModal: () => void;
	closeModal: () => void;
};

const ModalContext = createContext<ModalContextProps | null>(null);

export const useModalContext = () => {
	const context = useContext(ModalContext);
	if (!context) {
		throw new Error(
			'context has to be used within <ModalContext.Provider>',
		);
	}
	return context;
};

export const ModalContextProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	const [isModalOpen, setModalOpen] = React.useState(false);

	const openModal = useCallback(() => setModalOpen(true), []);
	const closeModal = useCallback(() => setModalOpen(false), []);
	const value = useMemo(
		() => ({ isModalOpen, openModal, closeModal }),
		[isModalOpen, openModal, closeModal],
	);

	return (
		<ModalContext.Provider value={value}>{children}</ModalContext.Provider>
	);
};
