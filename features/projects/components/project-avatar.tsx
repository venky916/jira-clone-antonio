import { cn, getAppwriteFileUrl } from "@/lib/utils";

import Image from "next/image";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
interface ProjectAvatarProps {
  image?: string;
  name: string;
  className?: string;
  fallbackClassName?: string;
}

export const ProjectAvatar = ({
  image,
  name,
  className,
  fallbackClassName,
}: ProjectAvatarProps) => {
  if (image) {
    return (
      <div
        className={cn("size-7 relative rounded-md overflow-hidden", className)}
      >
        <Image
          src={getAppwriteFileUrl(image)}
          alt={name}
          fill
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <Avatar className={cn("size-7", className)}>
      <AvatarFallback
        className={cn(
          "text-white bg-blue-500 font-semibold text-lg uppercase",
          fallbackClassName,
        )}
      >
        {name[0]}
      </AvatarFallback>
    </Avatar>
  );
};
