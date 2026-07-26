import * as React from 'react';
import { cn } from '@/shared/lib/cn';

type LinkProps = React.AnchorHTMLAttributes<HTMLAnchorElement>;

export const Link: React.FC<LinkProps> = ({ className, children, ...props }) => {
	return (
		<a className={cn('w-fit', className)} {...props}>
			{children}
		</a>
	);
};
