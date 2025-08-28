import { ReactNode } from "react";
import { cn } from "@sglara/cn";

export default function BookCover({ children }: { children: ReactNode }) {
	return (
		<div
			className={cn(
				"absolute inset-0 bg-[url('/textures/leather-brown.jpg')]",
				"bg-repeat bg-opacity-80 flex items-center justify-center my-10 mx-32 rounded-lg",
				"shadow-[0_4px_8px_rgba(0,0,0,0.4),0_8px_16px_rgba(0,0,0,0.3),0_12px_24px_rgba(0,0,0,0.2)]",
				"border border-[#23160b]"
			)}
		>
			{/* Wrinkle overlay */}
			<div className="absolute inset-0 bg-[url('/textures/wrinkle.jpg')] bg-repeat opacity-40 mix-blend-multiply rounded-lg" />
			{/* Center fold shadow */}
			<div className="absolute inset-0 bg-[url('/textures/fold-crease.jpg')] bg-cover opacity-40 mix-blend-multiply rounded-lg" />

			{children}
		</div>
	);
}
