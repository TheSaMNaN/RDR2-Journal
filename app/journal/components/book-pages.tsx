import { ReactNode } from "react";
import { cn } from "@sglara/cn";

export default function BookPages() {
	return (
		<div
			className={cn(
				"relative w-full h-full flex justify-center items-center",
				"rounded-lg overflow-hidden"
			)}
		>
			{/* Book spread container */}
			<div className="relative w-[98%] h-[96%] flex bg-[#e8decf] rounded-lg shadow-xl">
				{/* Left Page */}
				<div className="relative w-1/2 h-full bg-[url('/textures/old-paper.jpg')] bg-cover bg-center overflow-auto">
					<div className="relative z-10 p-10 text-gray-900 font-serif">
						{/* {left} */}
					</div>
				</div>

				{/* Right Page */}
				<div className="relative w-1/2 h-full bg-[url('/textures/old-paper.jpg')] bg-cover bg-center overflow-auto">
					<div className="relative z-10 p-10 text-gray-900 font-serif">
						{/* {right} */}
					</div>
				</div>

				{/* Center fold shadow */}
				<div className="absolute top-0 bottom-0 left-1/2 w-[2px] bg-black/20 shadow-inner pointer-events-none" />
				{/* <div className="absolute inset-0 bg-[url('/textures/fold-crease.jpg')] bg-cover opacity-50 mix-blend-multiply rounded-lg" /> */}
				<div className="absolute inset-0 bg-[url('/textures/page-crease-2.jpg')] bg-cover opacity-80 mix-blend-multiply rounded-lg" />
			</div>
		</div>
	);
}
