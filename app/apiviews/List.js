'use client'


import { useEffect, useState, useCallback, useRef } from 'react';
import Slot from "@/app/apiviews/Slot"


export default function List() {
	const [prev, setPrev] = useState([]);
	const [page, setPage] = useState(1);

	const observer = useRef(null);
	const isObsLoading = useRef(false);

	const [isStateloading, setStateLoading] = useState(false);
	const slotcount = 12;
	const rendercount = prev.length + (isStateloading ? slotcount : 0);

	const lastAnime = useCallback((node) => {
		if (!node || isObsLoading.current) return;
		if (observer.current) observer.current.disconnect();
		observer.current = new IntersectionObserver((entry) => {
			if (entry[0].isIntersecting && !isObsLoading.current) {
				isObsLoading.current = true;
				setStateLoading(true);
				setPage(page => page + 1);

				observer.current.disconnect();
			}
		}
		)
		observer.current.observe(node);
	}, [])



	useEffect(() => {
		async function getData() {
			const response = await fetch(`https://api.jikan.moe/v4/top/anime?page=${page}`);
			const anime = await response.json();
			console.log(anime)
			isObsLoading.current = false;
			setStateLoading(false);
			setPrev((prev) => [...prev, ...anime.data])
		}
		getData();
	}, [page])

	return (
		<section className="pt-5">
			<div className="grid grid-cols-3 gap-4 auto-rows-[14rem] lg:gap-6 lg:auto-rows-[20rem] lg:grid-cols-5">
				{Array.from({ length: rendercount }).map((_, index) => {
					const anime = prev[index];
					return (
						<div key={anime ? anime.mal_id : `slot-${index}`} ref={index === prev.length - 1 ? lastAnime : null}>
							<Slot anime={anime} />
						</div>

					)
				})}
			</div>
		</section>
	)

}


