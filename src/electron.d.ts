import type { Basket } from "./utils/basketStorage";

export interface AppInfo {
  name: string;
  version: string;
  platform: string;
}

export type MenuRoute = "catalog" | "basket";

export interface ElectronAPI {
  versions: {
    chrome: string;
    node: string;
    electron: string;
  };
  getAppInfo: () => Promise<AppInfo>;
  loadBasket: () => Promise<Basket>;
  saveBasket: (basket: Basket) => Promise<boolean>;
  notifyBasketAdded: (name: string, quantity: number) => Promise<boolean>;
  onMenuNavigate: (callback: (route: MenuRoute) => void) => () => void;
  onMenuEmptyBasket: (callback: () => void) => () => void;
}

declare global {
  interface Window {
    electronAPI?: ElectronAPI;
  }
}
