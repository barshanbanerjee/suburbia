import { CartProvider } from "@/app/context/CartContext";
import { Footer } from "@/components/Footer";
// import { HeaderServer } from "@/components/Header";
import { HeaderServer } from "@/components/HeaderServer";

type Props = {
  children: React.ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <>
    <CartProvider>
      <HeaderServer />
      {children}
      <Footer />
      </CartProvider>
    </>
  );
}
