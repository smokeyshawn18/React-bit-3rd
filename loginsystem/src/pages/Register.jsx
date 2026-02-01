import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

import { User, Mail, Lock } from "lucide-react";
import { toast } from "sonner";

const Register = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    reset,
  } = useForm();

  const password = watch("password");

  const onSubmit = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    toast.success("Registration successful 🎉");
    reset();
  };

  return (
    <Card className="w-95">
      <CardHeader>
        <CardTitle className="text-center">Create Account</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label>Username</Label>
            <div className="relative">
              <User className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                className="pl-8"
                {...register("username", { required: "Username required" })}
              />
            </div>
            <p className="text-sm text-red-500">{errors.username?.message}</p>
          </div>

          <div>
            <Label>Email</Label>
            <div className="relative">
              <Mail className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                className="pl-8"
                {...register("email", {
                  required: "Email required",
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: "Invalid email",
                  },
                })}
              />
            </div>
            <p className="text-sm text-red-500">{errors.email?.message}</p>
          </div>

          <div>
            <Label>Password</Label>
            <div className="relative">
              <Lock className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                type="password"
                className="pl-8"
                {...register("password", {
                  required: "Password required",
                  minLength: {
                    value: 6,
                    message: "Min 6 characters",
                  },
                })}
              />
            </div>
            <p className="text-sm text-red-500">{errors.password?.message}</p>
          </div>

          <div>
            <Label>Confirm Password</Label>
            <Input
              type="password"
              {...register("confirmPassword", {
                validate: (v) => v === password || "Passwords do not match",
              })}
            />
            <p className="text-sm text-red-500">
              {errors.confirmPassword?.message}
            </p>
          </div>

          <Button className="w-full">Register</Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default Register;
