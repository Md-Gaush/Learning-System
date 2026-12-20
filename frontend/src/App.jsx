import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Login from "./pages/Login";
import HeroSection from "./pages/student/HeroSection";
import MainLayout from "./layout/MainLayout";
import Courses from "./pages/student/Courses";
import MyLearning from "./pages/student/MyLearning";
import Profile from "./pages/student/Profile";
import Sidebar from "./pages/admin/Sidebar";
import Dashboard from "./pages/admin/Dashboard";
import CourseTable from "./pages/admin/course/CourseTable";
import AdminLayout from "./pages/admin/AdminLayout";
import AddCourse from "./pages/admin/course/AddCourse";
import EditCourse from "./pages/admin/course/EditCourse";
import CreateLecture from "./pages/admin/lecture/CreateLecture";
import EditLecture from "./pages/admin/lecture/EditLecture";
import CourseDetail from "./pages/student/CourseDetail";
import CourseProgress from "./pages/student/CourseProgress";
import Search from "./pages/student/Search";
import { AdminRoute, AuthenticatedUser, ProtectedRoute } from "./components/ProtectedRoute";
import PurchaseCourseProtectedRoute from "./components/PurchaseCourseProtectedRoute";
import ErrorPage from "./ErrorPage";


const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage/>,
    children: [
      {
        path: "/",
        element: (
          <>
            <HeroSection />
           <Courses/>
          </>
        ),
      },
      {
        path :"/login",
        element: <AuthenticatedUser><Login/></AuthenticatedUser> 
      },
      {
        path :"/my-learning",
        element:<ProtectedRoute> <MyLearning/></ProtectedRoute>
      },
      {
        path :"/profile",
        element:<ProtectedRoute> <Profile/></ProtectedRoute>
       
      },
      {
        path :"course/search",
        element:<ProtectedRoute>  <Search/> </ProtectedRoute>
       
      },
      {
        path :"/courseDetails/:courseId",
        element:<ProtectedRoute> <CourseDetail/></ProtectedRoute>
       
      },
      {
        path :"/course-progress/:courseId",
        element: <ProtectedRoute>
          <PurchaseCourseProtectedRoute> <CourseProgress/> </PurchaseCourseProtectedRoute>
          </ProtectedRoute>
        
      },
      // admin routes start from here 
       {
        path:"admin",
        element: <AdminRoute><AdminLayout/></AdminRoute>,
        children:[
          {
           path:'dashboard',
           element : <Dashboard/>
          },
          {
            path:'course',
            element : <CourseTable/>
           },
           {
            path:'course/create',
            element : <AddCourse/>
           },
           {
            path:'course/:id',
            element : <EditCourse/>
           },
           {
            path:'course/:id/lecture',
            element : <CreateLecture/>
           },
           {
            path:'course/:id/lecture/:lectureId/edit',
            element : <EditLecture/>
           },
        ]
       },

    ],
   
  },
]);

function App() {
  
  return (
    <main>
     <RouterProvider router={appRouter}/>
    </main>
  );
}

export default App;
