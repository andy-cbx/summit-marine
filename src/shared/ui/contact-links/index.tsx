import React from 'react';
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

export const ContactLinks = ({
	className,
	iconClassName = 'size-6',
	linkClassName,
}: ContactLinksProps) => {
	return (
		<div className={className}>
			<a
				href={CONTACT.phone.href}
				target="_blank"
				rel="noopener noreferrer"
				className={cn('flex items-center gap-3', linkClassName)}
			>
				<MdOutlinePhoneIphone className={iconClassName} />
				{CONTACT.phone.display}
			</a>
			<a
				href={CONTACT.email.href}
				target="_blank"
				rel="noopener noreferrer"
				className={cn('flex items-center gap-3', linkClassName)}
			>
				<MdOutlineEmail className={iconClassName} />
				{CONTACT.email.display}
			</a>
			<a
				href={CONTACT.address.href}
				target="_blank"
				rel="noopener noreferrer"
				className={cn('flex items-center gap-3', linkClassName)}
			>
				<MdOutlineLocationOn
					className={cn('shrink-0', iconClassName)}
				/>
				{CONTACT.address.display}
			</a>
		</div>
	);
};
