"use client";

import { useParams } from "next/navigation";
import { asImageSrc } from "@prismicio/client";
import { createClient } from "@/prismicio";
import React from "react";

export default function DeckView() {
  const params = useParams();
  const selectedUid = params.uid as string;

  const client = createClient();
  const [deck, setDeck] = React.useState<any>(null);

  React.useEffect(() => {
    async function fetchDeck() {
      const customizerSettings = await client.getSingle("board_customizer");
      const { decks } = customizerSettings.data;
      const foundDeck = decks.find((d: any) => d.uid === selectedUid);
      setDeck(foundDeck ?? null);
    }
    fetchDeck();
  }, [selectedUid]);

  if (deck === null) {
    return <div className="text-red-500 p-8 text-xl">Deck not found ❌</div>;
  }

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-bold mb-4 capitalize">{deck.uid}</h1>

      <img
        src={asImageSrc(deck.texture) ?? ""}
        alt={deck.texture?.alt ?? deck.uid}
        className="w-full max-w-md mx-auto rounded-lg shadow-lg"
      />

      <p className="mt-4 text-gray-300">Deck loaded successfully ✅</p>
    </div>
  );
}