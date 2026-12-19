import { useDesign } from "@/hooks/useDesign";
import SupportMessenger from "@/components/support/SupportMessenger";

// The customer support chat button at the bottom right (디자인 > 플로팅 버튼).
const FloatingButtons = () => {
  const { header } = useDesign();
  return header.floating ? <SupportMessenger /> : null;
};

export default FloatingButtons;
