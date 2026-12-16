"use client";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { Menu, XIcon } from "lucide-react";

import React from "react";

import { Button } from "@/components/ui/button";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import Container from "../../container";

const pages = [
  { name: "Cómo funciona", href: "/#modelo" },
  { name: "Audits", href: "/audit-marca" },
  { name: "Planes", href: "/#planes" },
  { name: "Casos", href: "/#casos" },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);
  const scrollRafRef = React.useRef<number | null>(null);

  const handleScroll = React.useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      setIsScrolled(window.scrollY > 24);
    });
  }, []);

  React.useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, [handleScroll]);

  const closeSheet = React.useCallback(() => setIsOpen(false), []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full transition-[padding,background-color,border-color] duration-300",
        isScrolled
          ? "border-b border-white/10 bg-black/80 py-4 backdrop-blur-md"
          : "border-b border-transparent pt-6 md:pt-10"
      )}>
      <Container className="flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2 xl:w-[35%] md:w-[30%] w-fit">
          <span className="h-[21px] w-[87px] text-white text-2xl font-bold leading-[21px] tracking-tight">LEVA</span>
        </Link>

        {/* <!-- Mobile --> */}
        <div className="flex items-center gap-2 lg:hidden">

          <Sheet
            open={isOpen}
            onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <button aria-label="Abrir menú"
                className="cursor-pointer lg:hidden text-white h-11 w-11 flex items-center justify-center">
                <Menu
                  className="w-6 h-6"
                />
              </button>
            </SheetTrigger>

            <SheetContent
              className="flex flex-col justify-between bg-black border-foreground"
            >
              <div className="h-full flex flex-col">
                <SheetHeader className="flex flex-row justify-between border-b border-foreground">
                  <SheetTitle className="flex items-center">
                    <Link to="/" className="flex items-center" onClick={closeSheet}>
                      <span className="text-white font-bold tracking-tight">LEVA</span>
                    </Link>
                  </SheetTitle>
                  <div className="flex items-center gap-2">
                    <SheetPrimitive.Close
                      className="h-11 w-11 flex items-center justify-center data-[state=open]:bg-white right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 disabled:pointer-events-none">
                      <XIcon className="size-5 text-white" />
                      <span className="sr-only">Cerrar</span>
                    </SheetPrimitive.Close>
                  </div>
                </SheetHeader>
                <div className="px-5 py-6 flex flex-col h-full justify-between flex-1 overflow-y-auto">
                  <div className="flex flex-col gap-2">
                    {pages.map((page) => (
                      <Link key={page.href} to={page.href} onClick={closeSheet} className="block py-2 text-muted hover:text-primary transition-colors">
                        {page.name}
                      </Link>
                    ))}
                    <Button asChild variant="gray" size="default" className="mt-4 w-full">
                      <Link to="/audit-marca" onClick={closeSheet}>Auditar mi marca</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* <!-- Desktop --> */}
        <NavigationMenu className="hidden lg:block mx-auto">
          <NavigationMenuList className="gap-1">
            {pages.map((page) => (
              <NavigationMenuItem key={page.href}>
                <NavigationMenuLink asChild>
                  <Link to={page.href} className="px-4 py-2 text-white hover:text-primary transition-colors">
                    {page.name}
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden lg:flex gap-2 items-center xl:w-[35%] md:w-[30%] w-fit justify-end">
          <Button asChild variant="gray" size="default"><Link to="/audit-marca">Auditar mi marca</Link></Button>
        </div>
      </Container>
    </header>
  );
};

export default Navbar;
