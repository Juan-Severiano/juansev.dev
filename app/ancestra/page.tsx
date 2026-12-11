import type { Metadata } from "next";
import AncestraHelp from "./AncestraHelp";
export const metadata: Metadata = { title: "Ancestra - Pessoas, memórias e gerações", description: "Conheça o Ancestra, encontre suporte e leia a política de privacidade do aplicativo para iPhone e iPad.", alternates: { canonical: "https://juansev.dev/ancestra" } };
export default function Page() { return <AncestraHelp kind="home" />; }
