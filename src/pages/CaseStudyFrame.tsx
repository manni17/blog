import EssayDocument from "@/components/EssayDocument";
import { getPage } from "@/lib/site";
import caseStudyHtml from "./ai-governance-case-study.html?raw";

const page = getPage("aiGovernance");

const CaseStudyFrame = () => (
  <EssayDocument
    html={caseStudyHtml}
    meta={page}
    back={page.backHref ? { href: page.backHref, label: page.backLabel || "← Home" } : undefined}
  />
);

export default CaseStudyFrame;
