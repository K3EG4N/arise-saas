import type { IMenu, IMenuItem } from "@/interfaces/IMenu";

const collectUrls = (items: IMenuItem[]): string[] =>
  items.flatMap((item) => [item.url, ...collectUrls(item.children ?? [])]);

export const hasMenuAccess = (menu: IMenu[], pathname: string) =>
  menu
    .flatMap((group) => collectUrls(group.items ?? []))
    .some((url) => pathname === `/${url}` || pathname.startsWith(`/${url}/`));
