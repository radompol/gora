import { PropsWithChildren } from "react";

import { SectionHeading } from "@/components/ui";

export function SharedUIMain(props: PropsWithChildren<{ eyebrow?: string; title: string; description?: string }>) {
  return (
    <section className="section">
      <div className="container stack">
        <SectionHeading eyebrow={props.eyebrow} title={props.title} description={props.description} />
        {props.children}
      </div>
    </section>
  );
}

export default SharedUIMain;
