export type RouteHandle = {
  title?: string;
  subtitle?: string;
};

export type MatchWithHandle = {
  pathname: string;
  handle: RouteHandle;
};
