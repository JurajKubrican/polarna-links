"use client";

import { useQuery } from "@apollo/client";
import { GET_LINKS } from "../lib/queries";

interface LinkData {
	documentId: string;
	label: string;
	url: string;
	publishedAt: string;
}

interface LinksResponse {
	links: LinkData[];
}

export default function LinksList() {
	const { loading, error, data } = useQuery<LinksResponse>(GET_LINKS);

	if (loading) return <div className="loading">Loading...</div>;
	if (error)
		return <div className="error">Error: {error.message}</div>;
	if (!data?.links?.length) return <div className="no-links">No links found</div>;

	const linkData = data.links;

	return (
		<div className="links-container">
			<h2 className="links-title">Links</h2>
			<ul className="links-list">
				{linkData.map((link) => {
					return (
						<li key={link.documentId} className="link-item">
							<a
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								className="link"
							>
								<div className="link-title">{link.label}</div>
								<div className="link-url">{link.url}</div>
							</a>
						</li>
					);
				})}
			</ul>
		</div>
	);
}
