"use client";

import Link from "next/link";
import { ButtonLink } from "./ButtonLink";
import { Logo } from "./Logo";
import { PrismicNextLink } from "@prismicio/next";
import { useCart } from "@/app/context/CartContext";
import { LinkField } from "@prismicio/client";

// Define proper types using Prismic's types
interface NavigationItem {
  link: LinkField;
}

interface HeaderSettings {
  data: {
    navigation: NavigationItem[];
  };
}

export default function Header({ settings }: { settings: HeaderSettings }) {
  const { cartItems } = useCart();

  return (
    <header className="header absolute left-0 right-0 top-0 z-50 ~h-32/48 ~px-4/6 ~py-4/6 hd:h-32">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[auto,auto] items-center gap-6 md:grid-cols-[1fr,auto,1fr]">

        <Link href="/" className="justify-self-start">
          <Logo className="text-brand-purple ~h-12/20" />
        </Link>

        <nav
          aria-label="Main"
          className="col-span-full row-start-2 md:col-span-1 md:col-start-2 md:row-start-1"
        >
          <ul className="flex flex-wrap items-center justify-center gap-8">
            {settings.data.navigation.map((item: NavigationItem, index: number) => (
              <li key={index}>
                <PrismicNextLink field={item.link} className="~text-lg/xl" />
              </li>
            ))}
          </ul>
        </nav>

        <div className="justify-self-end">
          <ButtonLink href="/cart" icon="cart" color="purple" aria-label="Cart">
            <span className="md:hidden">{cartItems.length}</span>
            <span className="hidden md:inline">Cart ({cartItems.length})</span>
          </ButtonLink>
        </div>

      </div>
    </header>
  );
}