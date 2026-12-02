import { api } from "../../../app/api/Api";

export const movieApi = api.injectEndpoints({
  endpoints: (build) => ({
    getMovies: build.query({
      query: () => "/movies",
      providesTags: ["Movie"],
    }),
    getMovieById: build.query({
      query: (id) => `/movies/${id}`,
    }),
    searchMovies: build.query({
      query: (text) => ({
        url: "/movies/search",
        params: { query: text },
      }),
    }),
  }),
});

export const { useGetMoviesQuery, useGetMovieByIdQuery, useSearchMoviesQuery } =
  movieApi;
