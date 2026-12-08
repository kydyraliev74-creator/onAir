
import { api } from "../../../app/api/Api.js";

export const movieApi = api.injectEndpoints({
  endpoints: (build) => ({
    getMovies: build.query({
      query: ({
        search,
        genre,
        year,
        featured,
        sort,
        page = 1,
        limit = 20,
      } = {}) => ({
        url: "/movies",
        params: {
          ...(search && { search }),
          ...(genre && { genre }),
          ...(year && { year }),
          ...(featured !== undefined && { featured }),
          ...(sort && { sort }),
          page,
          limit,
        },
      }),
      providesTags: ["Movie"],
    }),

    getMovieById: build.query({
      query: (idOrSlug) => `/movies/${idOrSlug}`,
      providesTags: ["Movie"],
    }),

    viewMovie: build.mutation({
      query: (id) => ({
        url: `/movies/${id}/view`,
        method: "POST",
      }),
      invalidatesTags: ["Movie"],
    }),

    searchMovies: build.query({
      query: (text) => ({
        url: "/movies",
        params: {
          search: text,
          page: 1,
          limit: 20,
        },
      }),
      providesTags: ["Movie"],
    }),

    getGenres: build.query({
      query: () => "/genres",
      providesTags: ["Movie"],
    }),
  }),
});

export const {
  useGetMoviesQuery,
  useGetMovieByIdQuery,
  useViewMovieMutation,
  useSearchMoviesQuery,
  useGetGenresQuery,
} = movieApi;
