import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "react-router-dom";
import SignInPage from "./SignIn";

const HomeSection = () => {
  return (
    <div className="flex items-center align-center">
      <SignInPage />
      <Tabs defaultValue="account" className="w-100 gap-3.5">
        <TabsList>
          <TabsTrigger value="account">
            <Link to="/login">Login</Link>
          </TabsTrigger>
          <TabsTrigger value="password">
            <Link to="/register">Register</Link>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </div>
  );
};

export default HomeSection;
