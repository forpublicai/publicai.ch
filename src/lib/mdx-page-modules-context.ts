// Context exposing the compiled MDX page module map to MDX components
// without creating circular imports back into `virtual:mdx-page-modules`.
import { createContext, useContext } from "react";
import type { ReactElement } from "react";
import type { Locale } from "~/lib/config";

export type MdxSectionComponent = (props: { children?: never }) => ReactElement | null;
export type MdxPageModuleMap = Record<string, Record<string, unknown>>;

export const MdxPageModulesContext = createContext<MdxPageModuleMap>({});

export function useMdxPageSection(slug: string, locale: Locale): MdxSectionComponent | null {
  const modules = useContext(MdxPageModulesContext);
  const mod = modules[slug];
  if (!mod) return null;
  const candidate = mod[`Mdx${locale.toUpperCase()}`];
  return typeof candidate === "function" ? (candidate as MdxSectionComponent) : null;
}
