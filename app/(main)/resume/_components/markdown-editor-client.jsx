"use client";

import MDEditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";

/**
 * Isolated client chunk for @uiw/react-md-editor (large). Loaded via next/dynamic.
 */
export default function MarkdownEditorClient({
  previewContent,
  onChange,
  resumeMode,
}) {
  return (
    <>
      <div className="border rounded-lg">
        <MDEditor
          value={previewContent}
          onChange={onChange}
          height={800}
          preview={resumeMode}
        />
      </div>
      <div className="hidden">
        <div id="resume-pdf">
          <MDEditor.Markdown
            source={previewContent}
            style={{
              background: "white",
              color: "black",
            }}
          />
        </div>
      </div>
    </>
  );
}
