import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const COURSE_API = "https://learning-system-97mn.onrender.com/course";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["Refetch_Creator_Course", "Refetch_Lecture"],
  baseQuery: fetchBaseQuery({ baseUrl: COURSE_API, credentials: "include" }),
  endpoints: (builder) => ({
    createCourse: builder.mutation({
      query: ({ courseTitle, category }) => ({
        url: "createCourse",
        method: "POST",
        body: { courseTitle, category },
      }),
      invalidatesTags: ["Refetch_Creator_Course"], // ✅ invalidate the tag
    }),
    getCreatorCourses: builder.query({
      query: () => ({
        url: "getcreatorCourses",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"], // ✅ provide the tag
    }),
    getPublishedCourse: builder.query({
      query: () => ({
        url: "publishedcourse",
        method: "GET",
      }),
    }),
    editCourse: builder.mutation({
      query: ({ allData, id }) => ({
        url: `/${id}`,
        method: "PUT",
        body: allData,
      }),
      invalidatesTags: ["Refetch_Creator_Course"], // ✅ invalidate the tag
    }),
    getCourseById: builder.query({
      query: (id) => ({
        url: `/${id}`,
        method: "get",
      }),
    }),
    // lecture
    createLecture: builder.mutation({
      query: ({ lectureTitle, courseId }) => ({
        url: `/${courseId}/lecture`,
        method: "POST",
        body: { lectureTitle },
      }),
    }),
    getCourseLecture: builder.query({
      query: (courseId) => ({
        url: `/${courseId}/lecture`,
        method: "get",
      }),
      providesTags: ["Refetch_Lecture"],
    }),
    editLecture: builder.mutation({
      query: ({
        courseId,
        lectureId,
        lectureTitle,
        isPreviewFree,
        videoInfo,
      }) => ({
        url: `/${courseId}/lecture/${lectureId}/edit`,
        method: "POST",
        body: { lectureTitle, isPreviewFree, videoInfo },
      }),
    }),
    removeLecture: builder.mutation({
      query: (lectureId) => ({
        url: `/lecture/${lectureId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Refetch_Lecture"],
    }),

    getLectureById: builder.query({
      query: (lectureId) => ({
        url: `/lecture/${lectureId}`,
        method: "GET",
      }),
    }),
    publishCourse: builder.mutation({
      query: ({ courseId, query }) => ({
        url: `/${courseId}/publish?publish=${query}`,
        method: "PUT",
      }),
    }),
    getSearchCourse: builder.query({
      query: ({ query, categories, sortByPrice }) => {
        //Build query string
        let queryString = `/search?query=${encodeURIComponent(query)}`;
        // append catogry
        if (categories && categories.length > 0) {
          const categoriesString = categories.map(encodeURIComponent).join(",");
          queryString += `&categories=${encodeURIComponent(categoriesString)}`;
        }
        // Append sortbyprice is available
        if (sortByPrice) {
          queryString += `&sortByPrice=${encodeURIComponent(sortByPrice)}`;
        }
        return {
          url: queryString,
          method: "GET",
        };
      },
    }),
    deleteCourse: builder.mutation({
      query: (courseId) => ({
        url: `/${courseId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCreatorCoursesQuery,
  useGetPublishedCourseQuery,
  useEditCourseMutation,
  useGetCourseLectureQuery,
  useGetCourseByIdQuery,
  useCreateLectureMutation,
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery,
  usePublishCourseMutation,
  useGetSearchCourseQuery,
  useDeleteCourseMutation
} = courseApi;
