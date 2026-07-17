"use client";

import dynamic from "next/dynamic";

const MarkdownPreviewClient = dynamic(
  () => import("./markdown-preview-client"),
  {
    ssr: false,
    loading: () => (
      <div className="h-[700px] animate-pulse rounded-md bg-muted border py-4" />
    ),
  }
);

const CoverLetterPreview = ({ content }) => {
  return <MarkdownPreviewClient content={content} />;
};

export default CoverLetterPreview;
