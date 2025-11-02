import { createClient } from "@/prismicio";
import Header from "./Header";

export async function HeaderServer() {
  const client = createClient();
  const settings = await client.getSingle("settings");
  return <Header settings={settings} />;
}