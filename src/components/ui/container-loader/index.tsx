import { clsx } from "clsx";
import { Loader } from "lucide-react";

interface ContainerLoaderProps {
  className?: string;
}

export function ContainerLoader({ className }: ContainerLoaderProps) {
  return (
    <div className="flex h-full flex-1 items-center justify-center">
      <Loader
        className={clsx("h-8 w-8 animate-spin", className)}
        aria-label="Loading"
      />
    </div>
  );
}
