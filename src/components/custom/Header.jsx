import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Link2, LinkIcon, LogOut, LogOutIcon } from "lucide-react";
import { UrlState } from "../../store/Context";
import useFetch from "../../hooks/useFetch";
import { logout } from "../../db/apiAuth";
import { BarLoader } from "react-spinners";

const Header = () => {
  const navigate = useNavigate();

  const { user, fetchUser } = UrlState();

  const { loading, fn: logoutFn } = useFetch(logout);

  return (
    <>
      <nav className="flex justify-between items-center py-4">
        <Link to="/">
          <p className="text-3xl text-zinc-300 uppercase">Capsule</p>
        </Link>

        <div>
          {!user ? (
            <Button onClick={() => navigate("/auth")}>Login</Button>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger className="w-10 rounded-full overflow-hidden">
                <Avatar className="rounded-lg">
                  <AvatarImage
                    className="object-contain"
                    src={user?.user_metadata?.profile_picture}
                    alt={user?.user_metadata?.name}
                  />
                  <AvatarFallback>ER</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>
                  {user?.user_metadata?.name}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <Link to="/dashboard" className="flex">
                    <LinkIcon className="mr-1 w-5 h-5" />
                    My Links
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem className="text-red-400">
                  <LogOut className="mr-1 h-5 w-5" />
                  <span
                    onClick={() => {
                      logoutFn().then(() => {
                        fetchUser();
                        navigate("/");
                      });
                    }}
                  >
                    Logout
                  </span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </nav>
      {loading && <BarLoader color="#36d7b7" width={"100%"} className="mb-4" />}
    </>
  );
};

export default Header;
