import type { Metadata } from "next";
import AutomationClient from "./AutomationClient";

export const metadata: Metadata = {
  title: "Automation Lab — HijiBusy",
  description:
    "Production-ready AI automation products — n8n workflow packs, AI agent templates, LangGraph starter kits, MCP server templates, and business automation blueprints.",
};

export default function AutomationPage() {
  return <AutomationClient />;
}
