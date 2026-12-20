import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import Course from "./Course";
import {
  useLoadUserQuery,
  useUpdateUserMutation,
} from "@/features/api/authApi";
import { toast } from "sonner";

const Profile = () => {
  const { data, isLoading, refetch ,isError } = useLoadUserQuery();
 

  const [
    updateUser,
    {
      data: updateUserData,
      isSuccess,
      isError: IsError,
      error,
      isLoading: updateUserIsLoading,
    },
  ] = useUpdateUserMutation();

  const [name, setName] = useState({ name: "" });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const nameHandler = (e) => {
    const { name, value } = e.target;
    setName((prev) => ({ ...prev, [name]: value }));
  };
  const profileHandler = (e) => {
    const file = e.target.files?.[0];
    setProfilePhoto(file);
  };

  const updateUserHandler = async () => {
    const formData = new FormData();
    formData.append("name", name.name);
    formData.append("profilePhoto", profilePhoto);
    await updateUser(formData);
  };
  useEffect(() => {
    if (isSuccess) {
      refetch()
      toast.success(updateUserData?.message || "Profile updated successfully!");
      setIsDialogOpen(false);
    }

    if (IsError) {
      console.log("error",error)
      toast.error(error?.data?.message || "Something went wrong");
    }
  }, [isSuccess, IsError, error, updateUserData]);

  if (isLoading) return <h1>Profile Loading...</h1>;
  if (isError || !data?.user) return <h1>Failed to load profile</h1>;

  const { user } = data;

 

  return (
    <div className="max-w-4xl mx-auto py-25 ">
      <h1 className="font-bold text-2xl text-center md:text-left">PROFILE</h1>
      <div className="flex flex-col md:flex-row items-center md:items-start gap-8 my-5">
        <div className="flex flex-col items-center">
          <Avatar className="h-24 w-24 md:h-32 md:w-32 mb-4">
            <AvatarImage
              src={user.photoUrl || "https://github.com/shadcn.png"}
            />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
        </div>
        <div>
          <div className="mb-2">
            <h1 className="font-semibold text-gray-900 dark:text-gray-200 ">
              Name:
              <span className="font-semibold text-gray-700 dark:text-gray-300 ml-2">
                {user?.name?.toUpperCase()}
              </span>
            </h1>
          </div>
          <div className="mb-2">
            <h1 className="font-semibold text-gray-900 dark:text-gray-200 ">
              Email:
              <span className="font-normal text-gray-700 dark:text-gray-300 ml-2">
                {user?.email}
              </span>
            </h1>
          </div>
          <div className="mb-2">
            <h1 className="font-semibold text-gray-900 dark:text-gray-200 ">
              Role:
              <span className="font-normal text-gray-700 dark:text-gray-300 ml-2">
                {user?.role?.toUpperCase()}
              </span>
            </h1>
          </div>
          <div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <form>
                <DialogTrigger asChild>
                  <Button>Edit Profile</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                  <DialogHeader>
                    <DialogTitle>Edit profile</DialogTitle>
                    <DialogDescription>
                      Make changes to your profile here. Click save when
                      you&apos;re done.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4">
                    <div className="grid gap-3">
                      <Label htmlFor="name-1">Name</Label>
                      <Input
                        id="name"
                        name="name"
                        placeholder="Enter name"
                        type="text"
                        value={name.name}
                        onChange={nameHandler}
                      />
                    </div>
                    <div className="grid gap-3">
                      <Label htmlFor="username-1">Profile Photo</Label>
                      <Input
                        id="username-1"
                        type="file"
                        name="photoUrl"
                        onChange={profileHandler}
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button disabled={updateUserIsLoading} onClick={updateUserHandler}>
                      {updateUserIsLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                          Please Wait..
                        </>
                      ) : (
                        "Update"
                      )}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </form>
            </Dialog>
          </div>
        </div>
      </div>
      <div>
        <h1 className="font-medium text-lg">Courses you're enrolled in </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 my-5">
          {user?.enrolledCourses.length === 0 ? (
            <h1>You haven't enrolled yet</h1>
          ) : (
            user?.enrolledCourses.map((i) => <Course key={i} />)
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
