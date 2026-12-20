import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { userLoggedIn, userLoggOut } from '../authSlice'


const USER_API = "https://learning-system-97mn.onrender.com/user/"

export const authApi = createApi({
    reducerPath :"authApi",
    baseQuery:fetchBaseQuery({baseUrl : USER_API , credentials : 'include' }),
    endpoints: (builder)=> ({
        registerUser: builder.mutation({
            query : (inputData) => ({
                url : "register",
                method:"POST",
                body:inputData
            })
        }),
        loginUser: builder.mutation({
            query : (inputData) => ({
                url : "login",
                method:"POST",
                body:inputData
            }),
            async onQueryStarted(arg,{queryFulfilled,dispatch}){
                try {
                    const result = await queryFulfilled;
                    dispatch(userLoggedIn({user:result.data.user}))
                } catch (error) {
                    console.log(error)
                }
            }
        }),
         logoutUser:builder.mutation({
           query : () =>({
            url : "logout",
            method:"GET"
           }),
           async onQueryStarted(arg,{queryFulfilled,dispatch}){
            try {
              await queryFulfilled;
                dispatch(userLoggOut())
                persistor.purge(); // 💥 clears all persisted data
            } catch (error) {
                console.log(error)
            }
        }

         }),

        loadUser:builder.query({
            query : ()=>({
                url : "profile",
                method:"GET",
            }),
           
        }),
        updateUser: builder.mutation({
            query: (formData) => ({
             url: "profile/update",
              method: "PUT",
              body: formData,
            }),
          }),
    })
})

export const {
    useRegisterUserMutation,
    useLoginUserMutation,
    useLoadUserQuery,
    useUpdateUserMutation,
    useLogoutUserMutation
} = authApi