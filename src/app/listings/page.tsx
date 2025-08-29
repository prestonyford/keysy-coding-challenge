"use client";

import { api } from "~/trpc/react";

export default function Listings() {
	const { data, isLoading, error } = api.listings.list.useQuery();

	return (
		<main className="h-screen w-screen flex bg-gray-900 text-white">
			<div className="m-auto">
				{isLoading && <div>Loading...</div>}
				{error && <div>Error: {error.message}</div>}
				{data && <>
					<h1>Listings</h1>
					<ul className="list-disc">
						{data.map(l => (
							<li key={l.id}>{l.year} {l.make} {l.model}: ${l.price}</li>
						))}
					</ul>
				</>}
			</div>
		</main>
	);
}
