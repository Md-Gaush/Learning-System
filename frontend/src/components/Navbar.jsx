import { Menu, School } from "lucide-react";
import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import DarkMode from "@/DarkMode";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Link, useNavigate } from "react-router-dom";
import { useLogoutUserMutation } from "@/features/api/authApi";
import { toast } from "sonner";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);

  const [logoutUser, { data, isSuccess }] = useLogoutUserMutation();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    await logoutUser();
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Log Out");
      navigate("/login");
    }
  }, [isSuccess, data, navigate]);

console.log("dekho",user)

  return (
    <div className="h-16 dark:bg-[#0A0A0A] bg-white border-b dark:border-b-gray-800 border-b-gray-200 fixed top-0 left-0 right-0 duration-300 z-10">
      <div className=" max-w-7xl mx-auto hidden md:flex items-center justify-between mt-5">
        {/* desktop k liye */}
        <div className="flex items-center gap-7">
          <School size="24px" />
        <Link to='/'>  <h1 className="hidden md:block font-extrabold text-2xl">
            E-Learning
          </h1>
          </Link>  
        </div>
        <div className="flex items-center gap-4">
          {/* user icon k liye */}
          {user ? (
            <>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-10 w-10">
                    <AvatarImage
                      src={user?.photoUrl}
                    />
                    <AvatarFallback>CN</AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="start">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuGroup>
                    <DropdownMenuItem>
                      <Link to="my-learning">My Learning </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Link to="profile">Edit Profile </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={logoutHandler}>
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuGroup>

                  {user.role === "instructor" && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem>
                        <Button onClick={()=>navigate('/admin/dashboard')}>Dashboard</Button>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button onClick={() => navigate("/login")}>Signup</Button>
            </div>
          )}
          <DarkMode />
        </div>
      </div>
      {/* Mobile device */}
      <div className=" flex md:hidden items-center justify-between px-4 py-4 h-full">
        <h1 className="font-extrabold text-2xl">E-learning</h1>
        <MobileNavbar />
      </div>
    </div>
  );
};

export default Navbar;

const MobileNavbar = () => {
  const role = "instructor";
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="rounded-full bg-gray-200 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700"
        >
          <Menu />
        </Button>
      </SheetTrigger>

      <SheetContent>
        <div className="max-w-3xl mx-auto flex items-center justify-between mt-10 gap-15">
          <SheetTitle className="text-2xl font-semibold">E-Learning</SheetTitle>
          <DarkMode />
        </div>

        <nav className="flex flex-col space-y-4 ml-5 mt-10 items-center cursor-pointer">
          <span>My Learning</span>
          <span>Edit Profile</span>
          <span>Log Out</span>
        </nav>
        {role === "instructor" && (
          <>
            <div className="w-[50%] mx-auto flex flex-col gap-4 ">
              <Button type="submit" className="cursor-pointer">
                Deshbord
              </Button>
              <SheetClose asChild>
                <Button variant="outline" className="cursor-pointer">
                  Close
                </Button>
              </SheetClose>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
