"use client";

import { useParams } from "next/navigation";
import { asImageSrc, KeyTextField, ImageField } from "@prismicio/client";
import { createClient } from "@/prismicio";
import React from "react";
import Image from "next/image";

// Use Prismic's actual types
interface DeckItem {
  uid: KeyTextField;
  texture: ImageField;
}

export default function DeckView() {
  const params = useParams();
  const selectedUid = params.uid as string;

  const client = createClient();
  const [deck, setDeck] = React.useState<DeckItem | null>(null);

  React.useEffect(() => {
    async function fetchDeck() {
      const customizerSettings = await client.getSingle("board_customizer");
      const { decks } = customizerSettings.data;
      const foundDeck = decks.find((d) => d.uid === selectedUid);
      setDeck(foundDeck ?? null);
    }
    fetchDeck();
  }, [selectedUid, client]);

  if (deck === null) {
    return <div className="text-red-500 p-8 text-xl">Deck not found ❌</div>;
  }

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4 capitalize">{deck.uid}</h1>

      <Image
        src={asImageSrc(deck.texture) ?? ""}
        alt={deck.texture?.alt ?? deck.uid ?? "Deck"}
        width={600}
        height={400}
        className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover"
      />

      <p className="mt-4 text-gray-300">Deck loaded successfully ✅</p>
    </div>
  );
}