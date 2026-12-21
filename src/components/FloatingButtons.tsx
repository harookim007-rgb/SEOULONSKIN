import { useLocation } from "react-router-dom";
import { useDesign } from "@/hooks/useDesign";
import SupportMessenger from "@/components/support/SupportMessenger";

// Pages that show the round support chat button at the bottom right (디자인 > 플로팅 버튼).
const LAUNCHER_PAGES = ["/", "/contact"];

// Kept for the pages that place it; the chat itself is mounted once for the whole store by
// GlobalSupport, so buttons on any page (cart, My Page) can open it.
const FloatingButtons = () => null;

export const GlobalSupport = () => {
  const { pathname } = useLocation();
  const { header } = useDesign();
  if (pathname.startsWith("/admin")) return null;
  return <SupportMessenger showLauncher={header.floating && LAUNCHER_PAGES.includes(pathname)} />;
};

export default FloatingButtons;
