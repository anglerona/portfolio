"use client";

import React from "react";
import { useIsStyled } from "@/components/styled/StyledContext";
import styled from "@/components/styled/pages.module.css";

interface ProjectSectionProps {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

/** Case-study section: a small label, a heading, then the content. */
export default function ProjectSection({ eyebrow, title, children, className = "" }: ProjectSectionProps) {
  if (useIsStyled()) {
    return (
      <section className={styled.section}>
        {eyebrow && <p className={styled.eyebrow}>{eyebrow}</p>}
        <h2>{title}</h2>
        {children}
      </section>
    );
  }

  return (
    <section className={["pt-16", className].join(" ")}>
      <div className="mb-6">
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="section-heading">{title}</h2>
      </div>
      {children}
    </section>
  );
}
