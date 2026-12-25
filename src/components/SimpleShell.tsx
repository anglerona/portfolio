import type { ReactNode } from "react";
import ModeStage from "@/components/ModeStage";
import SiteFooter from "@/components/SiteFooter";
import SiteNav from "@/components/SiteNav";

type Props = {
  children: ReactNode;
  /** For the page shown when an address doesn't exist. */
  notFound?: boolean;
};

/** Wraps every page: the Simple nav and footer, plus the switch to Styled mode. */
export default function SimpleShell({ children, notFound }: Props) {
  return (
    <ModeStage notFound={notFound}>
      <SiteNav />
      <div className="flex flex-1 flex-col">{children}</div>
      <SiteFooter />
    </ModeStage>
  );
}
