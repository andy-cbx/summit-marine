import React, { PropsWithChildren, useContext, createContext } from 'react';

type ModalContextProps = {
	isModalOpen: boolean;
	openModal: () => void;
	closeModal: () => void;
};

const ModalContext = createContext<ModalContextProps | null>(null);

export const useModalContext = () => {
	const context = useContext(ModalContext);
	if (!context) {
		throw new Error('context has to be used within <ModalContext.Provider>');
	}
	return context;
};

export const ModalContextProvider: React.FC<PropsWithChildren> = ({
	children,
}) => {
	const [isModalOpen, setModalOpen] = React.useState(false);

	const openModal = () => setModalOpen(true);
	const closeModal = () => setModalOpen(false);

	return (
		<ModalContext.Provider value={{ isModalOpen, openModal, closeModal }}>
			{children}
		</ModalContext.Provider>
	);
};
