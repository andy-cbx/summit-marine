import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { ModalContextProvider, useModalContext } from './context.modal';

const TestConsumer = () => {
	const { isModalOpen, openModal, closeModal } = useModalContext();
	return (
		<div>
			<span data-testid="status">{isModalOpen ? 'open' : 'closed'}</span>
			<button onClick={openModal}>open</button>
			<button onClick={closeModal}>close</button>
		</div>
	);
};

describe('ModalContextProvider', () => {
	it('provides closed state by default', () => {
		render(
			<ModalContextProvider>
				<TestConsumer />
			</ModalContextProvider>,
		);
		expect(screen.getByTestId('status')).toHaveTextContent('closed');
	});

	it('opens the modal', () => {
		render(
			<ModalContextProvider>
				<TestConsumer />
			</ModalContextProvider>,
		);
		fireEvent.click(screen.getByText('open'));
		expect(screen.getByTestId('status')).toHaveTextContent('open');
	});

	it('closes the modal', () => {
		render(
			<ModalContextProvider>
				<TestConsumer />
			</ModalContextProvider>,
		);
		fireEvent.click(screen.getByText('open'));
		fireEvent.click(screen.getByText('close'));
		expect(screen.getByTestId('status')).toHaveTextContent('closed');
	});

	it('throws when used outside provider', () => {
		const consoleError = vi
			.spyOn(console, 'error')
			.mockImplementation(() => {});
		expect(() => render(<TestConsumer />)).toThrow(
			'context has to be used within <ModalContext.Provider>',
		);
		consoleError.mockRestore();
	});
});
