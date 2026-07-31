import type { MatchWithHandle } from "@/types/breadCrumbs";
import { useMatches } from "react-router-dom";

export const useBreadcrumbData = () => {
  const matches = useMatches() as MatchWithHandle[];

  const filtered = matches.filter((match) => match.handle?.title);

  const crumbs = filtered
    .map((match) => ({
      title: match.handle.title!,
      path: match.pathname,
    }))
    .filter((crumb, index, arr) => {
      if (index === 0) return true;
      return crumb.title !== arr[index - 1].title;
    });

  const lastMatch = filtered[filtered.length - 1];

  return {
    crumbs,
    subtitle: lastMatch?.handle?.subtitle,
  };
};
