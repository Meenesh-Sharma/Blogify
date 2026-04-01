// "use client";

// import Link from "next/link";
// import { useTheme } from "next-themes";
// import { useEffect, useState } from "react";
// import { useRouter } from "next/navigation";
// import { Search, Bell, Plus, Sun, Moon } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";

// export default function Header() {
//   const { theme, setTheme } = useTheme();
//   const router = useRouter();

 
//   const [mounted, setMounted] = useState(false);


//   const [isLoggedIn, setIsLoggedIn] = useState(false);

//   const [user, setUser] = useState<any>(null);


//   const notificationCount = 0;

//   useEffect(() => {
//     setMounted(true);

//     const checkAuth = () => {
//       const token = localStorage.getItem("token");
//       const storedUser = localStorage.getItem("user");

//       setIsLoggedIn(!!token);
//       setUser(storedUser ? JSON.parse(storedUser) : null);
//     };

//     checkAuth();

//     window.addEventListener("auth-changed", checkAuth);
//     window.addEventListener("storage", checkAuth);

//     return () => {
//       window.removeEventListener("auth-changed", checkAuth);
//       window.removeEventListener("storage", checkAuth);
//     };
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");

//     window.dispatchEvent(new Event("auth-changed"));
//     router.push("/login");
//   };

//   if (!mounted) return null;

//   return (
//     <header className="w-full border-b bg-background mb-3">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

//         {/* LEFT: Brand */}
//         <Link
//           href="/"
//           className="text-xl font-semibold italic tracking-tight md:text-2xl"
//         >
//           Blogify
//         </Link>

//         {/* CENTER: Search */}
        

//         {/* RIGHT: Actions */}
//         <div className="flex items-center gap-2">

//           {/* 🌙 Theme Toggle */}
//           <Button
//             variant="ghost"
//             size="icon"
//             onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
//           >
//             {theme === "dark" ? (
//               <Sun className="h-5 w-5" />
//             ) : (
//               <Moon className="h-5 w-5" />
//             )}
//           </Button>

//           {/* AUTH UI */}
//           {!isLoggedIn ? (
//             <>
//               <Button variant="ghost" asChild>
//                 <Link href="/login">Login</Link>
//               </Button>
//               <Button asChild>
//                 <Link href="/register">Register</Link>
//               </Button>
//             </>
//           ) : (
//             <>
//               <Button className="hidden md:flex gap-2" asChild>
//                 <Link href="/article/create">
//                   <Plus className="h-4 w-4" />
//                   Add Article
//                 </Link>
//               </Button>

//               <Button variant="ghost" size="icon" className="relative" asChild>
//                 <Link href="/notification">
//                   <Bell className="h-5 w-5" />

//                   {notificationCount > 0 && (
//                     <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center">
//                       {notificationCount}
//                     </Badge>
//                   )}
//                 </Link>
//               </Button>

//               <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                   <Avatar className="h-9 w-9 cursor-pointer">
//                     <AvatarImage
//                       src={user?.avatar || "/avatar.png"}
//                       alt={user?.name || "User"}
//                     />
//                     <AvatarFallback>
//                       {user
//                         ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
//                         : "U"}
//                     </AvatarFallback>
//                   </Avatar>
//                 </DropdownMenuTrigger>

//                 <DropdownMenuContent align="end" className="w-44">
//                   <DropdownMenuItem asChild>
//                     <Link href="/profile">Profile</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuItem asChild>
//                     <Link href="/dashboard">Dashboard</Link>
//                   </DropdownMenuItem>
//                   <DropdownMenuItem
//                     className="text-red-500 cursor-pointer"
//                     onClick={handleLogout}
//                   >
//                     Logout
//                   </DropdownMenuItem>
//                 </DropdownMenuContent>
//               </DropdownMenu>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Mobile Search */}
//       <div className="border-t px-4 py-2 md:hidden">
//         <div className="relative">
//           <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
//           <Input placeholder="Search articles..." className="pl-10" />
//         </div>
//       </div>
//     </header>
//   );
// }






"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Bell, Plus, Sun, Moon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any>(null);

  //  SEARCH STATE
  const [query, setQuery] = useState("");


  useEffect(() => {
    setMounted(true);

    const checkAuth = () => {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("user");

      setIsLoggedIn(!!token);
      setUser(storedUser ? JSON.parse(storedUser) : null);
    };

    checkAuth();

    window.addEventListener("auth-changed", checkAuth);
    window.addEventListener("storage", checkAuth);

    return () => {
      window.removeEventListener("auth-changed", checkAuth);
      window.removeEventListener("storage", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("auth-changed"));
    router.push("/login");
  };

  //  HANDLE SEARCH NAVIGATION
  const handleSearch = (e: any) => {
    if (e.key === "Enter") {
      if (query.trim()) {
        router.push(`/?q=${query}`);
      } else {
        router.push("/");
      }
    }
  };

  if (!mounted) return null;

  return (
    <header className="w-full border-b bg-background mb-3">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* LEFT: Brand */}
        <Link
          href="/"
          className="text-xl font-semibold italic tracking-tight md:text-2xl"
        >
          Blogify
        </Link>

        {/*  CENTER: SEARCH */}
        <div className="hidden md:flex relative w-full max-w-md mx-6">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="Search articles or users..."
            className="pl-10"
          />
        </div>

        {/* RIGHT: Actions */}
        <div className="flex items-center gap-2">

          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </Button>

          {!isLoggedIn ? (
            <>
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </>
          ) : (
            <>
              <Button className="hidden md:flex gap-2" asChild>
                <Link href="/article/create">
                  <Plus className="h-4 w-4" />
                  Add Article
                </Link>
              </Button>


              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Avatar className="h-9 w-9 cursor-pointer">
                    <AvatarImage
                      src={user?.avatar || "/avatar.png"}
                      alt={user?.name || "User"}
                    />
                    <AvatarFallback>
                      {user
                        ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
                        : "U"}
                    </AvatarFallback>
                  </Avatar>
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem asChild>
                    <Link href="/profile">Profile</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-500 cursor-pointer"
                    onClick={handleLogout}
                  >
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          )}
        </div>
      </div>

      {/*  MOBILE SEARCH */}
      <div className="border-t px-4 py-2 md:hidden">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleSearch}
            placeholder="Search articles..."
            className="pl-10"
          />
        </div>
      </div>
    </header>
  );
}