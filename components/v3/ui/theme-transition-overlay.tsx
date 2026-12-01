"use client";

import { useTheme } from "@/lib/v3/theme";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface TransitionState {
	x: number;
	y: number;
	targetTheme: "light" | "dark";
}

export default function ThemeTransitionOverlay() {
	const { setMode } = useTheme();
	const [transition, setTransition] = useState<TransitionState | null>(null);
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted) return;

		const handleTransition = (e: Event) => {
			const event = e as CustomEvent<TransitionState>;
			setTransition(event.detail);

			// Switch the theme once the solid circle covers the screen
			setTimeout(() => {
				setMode(event.detail.targetTheme);
			}, 480);

			// Fade out the curtain after the theme has switched underneath
			setTimeout(() => {
				setTransition(null);
			}, 760);
		};

		window.addEventListener("theme-transition", handleTransition);
		return () =>
			window.removeEventListener("theme-transition", handleTransition);
	}, [mounted, setMode]);

	return (
		<AnimatePresence>
			{transition && (
				<motion.div
					className="fixed inset-0 z-[99999] pointer-events-none overflow-hidden"
					initial={{ opacity: 1 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					transition={{ duration: 0.22, ease: "easeOut" }}
				>
					<motion.div
						className="absolute rounded-full will-change-transform"
						style={{
							left: transition.x,
							top: transition.y,
							width: "260vmax",
							height: "260vmax",
							backgroundColor:
								transition.targetTheme === "light" ? "#f0f6ff" : "#040b15",
						}}
						initial={{ x: "-50%", y: "-50%", scale: 0 }}
						animate={{ x: "-50%", y: "-50%", scale: 1 }}
						transition={{ duration: 0.72, ease: [0.4, 0, 0.2, 1] }}
					/>
				</motion.div>
			)}
		</AnimatePresence>
	);
}
