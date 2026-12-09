import { api } from "../../../app/api/Api.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const musicBaseQuery = fetchBaseQuery({
  baseUrl: "https://itunes.apple.com",
});

export const musicApi = api.injectEndpoints({
  endpoints: (build) => ({
    searchMusic: build.query({
      queryFn: async (search, api, extraOptions) => {
        const result = await musicBaseQuery(
          {
            url: "/search",
            params: {
              term: search,
              media: "music",
              entity: "song",
              limit: 30,
            },
          },
          api,
          extraOptions,
        );

        if (result.error) {
          return { error: result.error };
        }

        return { data: result.data.results || [] };
      },
    }),
  }),
});

export const { useSearchMusicQuery } = musicApi;
