import Image from "next/image";
import List from "@/app/apiviews/List"
import Header from "@/app/apiviews/Header"

export default function Home() {
	return (
		<div className="w-full bg-[#0D1621]">
			<main className="mx-auto max-w-sm lg:max-w-5xl">

				<Header />
				<List />
			</main>
		</div>
	);
}
