import { Skeleton } from "@/components/ui/skeleton";

const AppLoader = () => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-87.5 space-y-4">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-1/2 mx-auto" />
      </div>
    </div>
  );
};

export default AppLoader;
