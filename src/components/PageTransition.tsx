import React from 'react';
import { motion } from 'framer-motion';

interface PageTransitionProps {
	children: React.ReactNode;
}

const variants = {
	initial: { opacity: 0, y: 20 },
	enter: { opacity: 1, y: 0 },
	exit: { opacity: 0, y: -20 }
};

export default function PageTransition({ children }: PageTransitionProps) {
	return (
		<motion.div
			initial="initial"
			animate="enter"
			exit="exit"
			variants={variants}
			transition={{ duration: 0.35, ease: 'easeOut' }}
		>
			{children}
		</motion.div>
	);
}


