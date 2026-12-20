import React, { useRef, useEffect } from "react";

const toolbarButtons = [
  { cmd: "bold", icon: "𝐁" },
  { cmd: "italic", icon: "𝑰" },
  { cmd: "underline", icon: "U̲" },
  { cmd: "strikeThrough", icon: "S̶" },
  { cmd: "insertOrderedList", icon: "1." },
  { cmd: "insertUnorderedList", icon: "•" },
  { cmd: "justifyLeft", icon: "⯇" },
  { cmd: "justifyCenter", icon: "≡" },
  { cmd: "justifyRight", icon: "⯈" },
  { cmd: "undo", icon: "↶" },
  { cmd: "redo", icon: "↷" },
];

const RichTextEditor = ({ value = "", onChange, placeholder = "Write here..." }) => {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value;
    }
  }, [value]);

  const handleCommand = (cmd) => {
    document.execCommand(cmd, false, null);
    if (onChange) onChange(editorRef.current.innerHTML);
    editorRef.current.focus();
  };

  const handleInput = () => {
    if (onChange) onChange(editorRef.current.innerHTML);
  };

  return (
    <div className="w-full border rounded-md shadow-sm dark:text-gray-900">
      {/* Toolbar */}
      <div className="flex flex-wrap gap-1 border-b p-2 bg-gray-50  dark:bg-gray-200">
        {toolbarButtons.map((btn) => (
          <button
            key={btn.cmd}
            onClick={() => handleCommand(btn.cmd)}
            type="button"
            className="px-2 py-1 border rounded hover:bg-gray-200 transition text-sm"
          >
            {btn.icon}
          </button>
        ))}
      </div>

      {/* Editable Content */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="min-h-[150px] p-3 focus:outline-none text-left"
        style={{ direction: "ltr" }}
        data-placeholder={placeholder}
      ></div>
    </div>
  );
};

export default RichTextEditor;
