import type { Metadata } from "next";
import AncestraHelp from "../AncestraHelp";
export const metadata: Metadata = { title: "Ancestra - Suporte / Support", description: "Ajuda para criar sua árvore, adicionar familiares, editar memórias e entrar em contato com o desenvolvedor do Ancestra.", alternates: { canonical: "https://juansev.dev/ancestra/support" } };
export default function Page() { return <AncestraHelp kind="support" />; }
