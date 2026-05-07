import { Bell, Mail } from "lucide-react";

type Props = {
  className?: string;
  extra?: boolean;
};

function Profile({ className, extra=true }: Props) {
  return (
    <div className={`flex gap-2 items-center justify-between w-full ${className}`}>
      <div className="flex gap-5 items-center">
        <img
          src="https://i.pinimg.com/1200x/7a/11/38/7a1138494fc1abf237fc26e8266ae791.jpg"
          className="w-14 h-14 rounded-full object-cover"
          alt=""
        />
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold">John Doe</h1>
          <span className="text-sm text-zinc-400">Software Engineer</span>
        </div>
      </div>
      {extra && (
        <div className="flex gap-2">
          <Bell className="cursor-pointer" />
          <Mail className="cursor-pointer" />
        </div>
      )}
    </div>
  );
}

export default Profile;
