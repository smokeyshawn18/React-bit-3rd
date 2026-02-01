import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Mail, Lock } from "lucide-react";

const Login = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.email === data.email && user?.password === data.password) {
      toast.success("Login successful 🚀");
    } else {
      toast.error("Invalid email or password");
    }
  };

  return (
    <Card className="w-[380px]">
      <CardHeader>
        <CardTitle className="text-center">Login</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Email</Label>
            <div className="relative">
              <Mail className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input className="pl-8" {...register("email")} />
            </div>
          </div>

          <div>
            <Label>Password</Label>
            <div className="relative">
              <Lock className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="password"
                className="pl-8"
                {...register("password")}
              />
            </div>
          </div>

          <Button className="w-full">Login</Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Login;
