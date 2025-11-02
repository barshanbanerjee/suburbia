"use client";

import { useCart } from "@/app/context/CartContext";
// import { ButtonLink } from "@/components/ButtonLink";
import toast from "react-hot-toast";

type Props = {
  id: string;
  title: string;
  image: string;
  price: number;

};

export default function AddToCartButton({ id, title, image, price }: Props) {
  const { addToCart } = useCart();

  const handleAdd = () => {
    addToCart({
      id,
      title,
      price,
      quantity: 1,
      image,
    });
    toast.success(`${title} added to cart! ✅`);
  };

  return (
    <button
      onClick={handleAdd}
      className="bg-lime-500 text-black px-4 py-3 rounded-md font-bold hover:bg-lime-400 transition"
    >
      Add to cart
    </button>
  );
}
