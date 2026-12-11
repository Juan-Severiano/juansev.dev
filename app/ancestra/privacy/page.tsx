import type { Metadata } from "next";
import AncestraHelp from "../AncestraHelp";
export const metadata: Metadata = { title: "Ancestra - Política de privacidade / Privacy policy", description: "Como o Ancestra armazena e protege as informações da sua família. Ancestra privacy policy.", alternates: { canonical: "https://juansev.dev/ancestra/privacy" } };
export default function Page() { return <AncestraHelp kind="privacy" />; }
