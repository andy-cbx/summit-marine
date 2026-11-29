import React from 'react';
import type { IconType } from 'react-icons';
import {
	MdOutlineEmail,
	MdOutlineLocationOn,
	MdOutlinePhoneIphone,
} from 'react-icons/md';
import { cn } from '@/shared/lib/cn';
import { CONTACT } from '@/shared/lib/config/contact';

type ContactLinksProps = {
	className?: string;
	iconClassName?: string;
	linkClassName?: string;
};

type ContactLinkProps = {
	href: string;
	Icon: IconType;
	iconClassName: string;
	className?: string;
	children: React.ReactNode;
};

// The icon sits in a box one line tall, so it lines up with the first line
// of text and every icon is spaced the same, however many lines follow.
const ContactLink = ({
	href,
	Icon,
	iconClassName,
	className,
	children,
}: ContactLinkProps) => (
	<a
		href={href}
		target="_blank"
		rel="noopener noreferrer"
		className={cn('flex items-start gap-3', className)}
	>
		<span className={'flex h-[1lh] shrink-0 items-center'}>
			<Icon className={iconClassName} />
		</span>
		<span>{children}</span>
	</a>
);

export const ContactLinks = ({
	className,
	iconClassName = 'size-6',
	linkClassName,
}: ContactLinksProps) => {
	return (
		<div className={className}>
			<ContactLink
				href={CONTACT.phone.href}
				Icon={MdOutlinePhoneIphone}
				iconClassName={iconClassName}
				className={linkClassName}
			>
				{CONTACT.phone.display}
			</ContactLink>
			<ContactLink
				href={CONTACT.email.href}
				Icon={MdOutlineEmail}
				iconClassName={iconClassName}
				className={linkClassName}
			>
				{CONTACT.email.display}
			</ContactLink>
			<ContactLink
				href={CONTACT.address.href}
				Icon={MdOutlineLocationOn}
				iconClassName={iconClassName}
				className={linkClassName}
			>
				{CONTACT.address.lines.map((line) => (
					<span key={line} className={'block'}>
						{line}
					</span>
				))}
			</ContactLink>
		</div>
	);
};
