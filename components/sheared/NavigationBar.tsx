"use client";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useIsMobile } from "@/hooks/use-mobile";
import { useContactInfo } from "@/hooks/useContactInfo";
import { MenuIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import * as React from "react";
import { AiFillTikTok, AiOutlineFacebook } from "react-icons/ai";
import { FaInstagram } from "react-icons/fa";

export function NavigationBar() {
  const [open, setOpen] = React.useState<boolean>(false);
  const isMobile = useIsMobile();

  const pathname = usePathname();

  const isActive = (href: string) => pathname === href;

  const route = useRouter();

  const { data } = useContactInfo();

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={setOpen}>
        <div className="flex justify-between py-2">
          <SheetTrigger
            className="bg-primary text-white border-primary cursor-pointer"
            asChild
          >
            <Button variant="outline" size="icon">
              <MenuIcon className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <Button
            onClick={() => route.push("/contact-us")}
            className="flex md:hidden"
            variant={"secondary"}
          >
            Contact Us
          </Button>
        </div>
        <SheetContent side="left" className="w-[300px]  px-4 overflow-y-scroll">
          <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
          <nav className="flex flex-col space-y-2 mt-8 ">
            <Link
              href="/"
              className={` text-sm   px-2 py-2 rounded-sm hover:underline  font-semibold ${
                isActive("/")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Home
            </Link>
            <hr />
            <Link
              href="/about-us"
              className={` text-sm   px-2  py-2 rounded-sm hover:underline  font-semibold ${
                isActive("/about-us")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              About Us
            </Link>
            <hr />
            <Link
              href="/alumni"
              className={` text-sm  px-2  py-2  rounded-sm hover:underline  font-semibold ${
                isActive("/alumni")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Alumni
            </Link>

            <hr />
            <Link
              href="/facilities"
              className={` text-sm  px-2  py-2  rounded-sm hover:underline  font-semibold ${
                isActive("/facilities")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Facilities
            </Link>

            <hr />
            <Link
              href="/blogs"
              className={` text-sm px-2  py-2  rounded-sm hover:underline  font-semibold ${
                isActive("/blogs")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Blogs
            </Link>
            <hr />

            <hr />
            <Link
              href="/collaboration"
              className={` text-sm  px-2  py-2  rounded-sm hover:underline  font-semibold ${
                isActive("/collaboration")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Collaboration
            </Link>
            <hr />
            <Link
              href="/gallery"
              className={` text-sm  px-2  py-2  rounded-sm hover:underline  font-semibold ${
                isActive("/gallery")
                  ? "bg-orange-500 text-white"
                  : "hover:bg-orange-500 hover:text-white"
              }`}
              onClick={() => setOpen(false)}
            >
              Gallery
            </Link>
            <hr />
          </nav>
          <div className=" items-center gap-4 flex px-2">
            <Link
              href={`${data?.facebookLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-600 transition"
            >
              <AiOutlineFacebook size={20} />
            </Link>

            <Link
              href={`${data?.instaLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-600 transition"
            >
              <FaInstagram size={20} />
            </Link>

            <Link
              href={`${data?.tiktokLink}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-red-600 transition"
            >
              <AiFillTikTok size={20} />
            </Link>

            <Button className="md:flex hidden" variant="secondary">
              <Link href="/contact-us">Contact Us</Link>
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div className="flex justify-between items-center sm:pl-4">
      <button className="cursor-pointer" onClick={()=> route.push("/")}>
        <Image
          src="/toplogo.png"
          alt="School Logo"
          width={50}
          height={50}
          className=""
        />
      </button>
      <NavigationMenu className="z-10" viewport={isMobile}>
        <NavigationMenuList className="flex-wrap ">
          <NavigationMenuItem className="">
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${isActive("/") ? "bg-orange-500 text-white" : ""}`}
                href="/"
              >
                Home
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem className="">
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/about-us") ? "bg-orange-500 text-white" : ""
                }`}
                href="/about-us"
              >
                About Us
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem className="">
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/alumni") ? "bg-orange-500 text-white" : ""
                }`}
                href="/alumni"
              >
                Alumni
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem className="">
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/facilities") ? "bg-orange-500 text-white" : ""
                }`}
                href="/facilities"
              >
                Facilities
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>

          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/blogs") ? "bg-orange-500 text-white" : ""
                }`}
                href="/blogs"
              >
                Blogs
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          {/* <NavigationMenuItem className="">
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/events-&-projects")
                    ? "bg-orange-500 text-white"
                    : ""
                }`}
                href="/events-&-projects"
              >
                Events & Projects
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem> */}
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/collaboration") ? "bg-orange-500 text-white" : ""
                }`}
                href="/collaboration"
              >
                Collaboration
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link
                className={`  ${
                  isActive("/gallery") ? "bg-orange-500 text-white" : ""
                }`}
                href="/gallery"
              >
                Gallery
              </Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}

function ListItem({
  title,
  children,
  href,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
