import { api } from "../../../app/api/Api.js";
import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const tvmazeBaseQuery = fetchBaseQuery({
  baseUrl: "https://api.tvmaze.com",
});

const tvmazeRequest = async (url, api, extraOptions) => {
  const result = await tvmazeBaseQuery(url, api, extraOptions);

  if (result.error) {
    return { error: result.error };
  }

  return { data: result.data };
};

export const seriesApi = api.injectEndpoints({
  endpoints: (build) => ({
    // Сериалдардын тизмеси
    getSeries: build.query({
      queryFn: ({ page = 0 } = {}, api, extraOptions) =>
        tvmazeRequest({ url: "/shows", params: { page } }, api, extraOptions),
    }),

    // Сериалдарды издөө
    searchSeries: build.query({
      queryFn: (search, api, extraOptions) =>
        tvmazeRequest(
          {
            url: "/search/shows",
            params: { q: search },
          },
          api,
          extraOptions,
        ),
    }),

    // Сериалдын толук маалыматы
    getSeriesDetails: build.query({
      queryFn: (id, api, extraOptions) =>
        tvmazeRequest(`/shows/${id}`, api, extraOptions),
    }),

    // Сериалдын сезондору
    getSeriesSeasons: build.query({
      queryFn: (id, api, extraOptions) =>
        tvmazeRequest(`/shows/${id}/seasons`, api, extraOptions),
    }),

    // Тандалган сезондун эпизоддору
    getSeasonEpisodes: build.query({
      queryFn: (seasonId, api, extraOptions) =>
        tvmazeRequest(`/seasons/${seasonId}/episodes`, api, extraOptions),
    }),
  }),
});

export const {
  useGetSeriesQuery,
  useSearchSeriesQuery,
  useGetSeriesDetailsQuery,
  useGetSeriesSeasonsQuery,
  useGetSeasonEpisodesQuery,
} = seriesApi;
