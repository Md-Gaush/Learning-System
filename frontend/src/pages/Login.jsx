import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "@/features/api/authApi";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
 
  const navigate = useNavigate()

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });
  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [
    registerUser,
    {
      data: registerData,
      error: registerError,
      isLoading: registerIsLoading,
      isSuccess: registerIsSuccess,
    },
  ] = useRegisterUserMutation();
  const [
    loginUser,
    {
      data: loginData,
      error: loginError,
      isLoading: loginIsLoading,
      isSuccess: loginIsSuccess,
    },
  ] = useLoginUserMutation();

  const changeHandler = (e, type) => {
    const { name, value } = e.target;
    if (type === "signup") {
      setSignupInput({ ...signupInput, [name]: value });
    } else {
      setLoginInput({ ...loginInput, [name]: value });
    }
  };

  const handleRegister = (e, type) => {
    e.preventDefault();
    const inputData = type === "signup" ? signupInput : loginInput;
    const action = type === "signup" ? registerUser : loginUser
     action(inputData)
   

    
    if (type === "signup") {
      setSignupInput({
        name: "",
        email: "",
        password: "",
      });
    } else {
      setLoginInput({
        email: "",
        password: "",
      });
    }
  };

// ✅ Handles REGISTER only
useEffect(() => {
  if (registerIsSuccess && registerData) {
    toast.success(registerData?.message || "Signup Successfully");
  }
  if (registerError) {
    toast.error(registerError?.data?.message || "Signup failed");
  }
}, [registerIsSuccess, registerData, registerError]);

// ✅ Handles LOGIN only
useEffect(() => {
  if (loginIsSuccess && loginData) {
    toast.success(loginData?.message || "Login Successfully");
    navigate('/')
  }
  
  if (loginError) {
    toast.error(loginError?.data?.message || "Login error");
  }
}, [loginIsSuccess, loginData, loginError]);

  return (
    <div className="flex items-center w-full justify-center mt-25">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Tabs defaultValue="signup">
          <TabsList className="w-full ">
            <TabsTrigger value="signup">Signup</TabsTrigger>
            <TabsTrigger value="login">Login</TabsTrigger>
          </TabsList>
          <TabsContent value="signup">
            <Card>
              <CardHeader>
                <CardTitle>Signup</CardTitle>
                <CardDescription>
                  Make changes to your account here. Click save when you&apos;re
                  done.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-name">Name</Label>
                  <Input
                    id="tabs-demo-name"
                    placeholder="Pedro Duarte"
                    type="text"
                    name="name"
                    value={signupInput.name}
                    onChange={(e) => changeHandler(e, "signup")}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-username">Email</Label>
                  <Input
                    id="tabs-demo-username"
                    placeholder="email123@gmail.com"
                    type="text"
                    name="email"
                    value={signupInput.email}
                    onChange={(e) => changeHandler(e, "signup")}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    placeholder="password"
                    type="password"
                    name="password"
                    value={signupInput.password}
                    onChange={(e) => changeHandler(e, "signup")}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={(e) => handleRegister(e, "signup")} disabled={registerIsLoading}>
                 {
                   
                    registerIsLoading ? (
                    <> 
                    <Loader2 className="mr-2 h-4 w-4 animate-spin"/>please wait...
                    </>
                  ) : (
                    <>
                    Signup
                    </>
                  )
                   
                 }
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
          <TabsContent value="login">
            <Card>
              <CardHeader>
                <CardTitle>Login</CardTitle>
                <CardDescription>
                  Change your password here. After saving, you&apos;ll be logged
                  out.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-current">Email</Label>
                  <Input
                    id="tabs-demo-current"
                    type="email"
                    placeholder="email123@gmail.com"
                    name="email"
                    value={loginInput.email}
                    onChange={(e) => changeHandler(e, "login")}
                    required
                  />
                </div>
                <div className="grid gap-3">
                  <Label htmlFor="tabs-demo-new">Password</Label>
                  <Input
                    id="tabs-demo-new"
                    type="password"
                    placeholder="password"
                    name="password"
                    value={loginInput.password}
                    onChange={(e) => changeHandler(e, "login")}
                    required
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button onClick={(e) => handleRegister(e, "login")} disabled={loginIsLoading}>
                 {
                  loginIsLoading ? (
                  <> 
                  <Loader2 className="mr-2 h-4 w-4 animate-spin"/>please wait...
                  </>
                ) : (
                  <>
                  Login
                  </>
                )
                 }
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Login;
