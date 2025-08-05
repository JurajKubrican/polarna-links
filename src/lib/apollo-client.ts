import { ApolloClient, InMemoryCache, createHttpLink } from "@apollo/client";
// Import Strapi types - adjust the path based on your Strapi types structure
// import type { Api } from '@/types/strapi/contentTypes';

const TOKEN = '710483e8fb26f2384333af25e76f32de2c52731acca331114b01e0697660a58d7d372e3d5274ddbd0602d3d89871a1842895cca7a17cffe3f7dd11244a59e9cbd97311d49d2803868818cbbec100d14b292556ac4fd22d50991a3e02fd48bcc81ab004ece3a4b909d2237fe313ae62c7094483ac4a5d43f6fab7be62ca51c9e0'

const httpLink = createHttpLink({
	uri:  "https://strapi.polarna.sk/graphql",
	headers: {
		Authorization: `Bearer ${TOKEN}`,
	},
});

const client = new ApolloClient({
	link: httpLink,
	cache: new InMemoryCache(),
});

export default client;
