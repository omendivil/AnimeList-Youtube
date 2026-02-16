
export default function Slot({ anime }) {
	if (!anime) {
		return (
			<div>
				<div className="aspect-2/3 rounded-sm bg-[#19222E] mb-2">
				</div>
				<div className="w-25 h-4 rounded-sm bg-[#19222E]">
				</div>
			</div>
		)
	}
	return (
		<div>
			<img
				src={anime.images.jpg.image_url}
				alt="anime images"
				className="aspect-2/3 rounded-sm mb-2 ">
			</img>
			<p className="line-clamp-2 font-medium text-xs lg:text-sm  text-[#A2ADBC]">{anime.title_english}</p>
		</div>
	)

}
