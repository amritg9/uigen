"use client";

import { Loader2 } from "lucide-react";

interface ToolCallBadgeProps {
  toolName: string;
  args: Record<string, unknown>;
  state: "partial-call" | "call" | "result";
  result?: unknown;
}

function getLabel(toolName: string, args: Record<string, unknown>): string {
  const path = typeof args.path === "string" ? args.path : "";
  const filename = path ? path.split("/").pop() || path : "";
  const suffix = filename ? ` ${filename}` : "";
  const command = args.command;

  if (toolName === "str_replace_editor") {
    switch (command) {
      case "create":
        return `Creating${suffix}`;
      case "str_replace":
      case "insert":
        return `Editing${suffix}`;
      case "view":
        return `Reading${suffix}`;
      case "undo_edit":
        return `Reverting${suffix}`;
      default:
        return filename ? `Editing${suffix}` : "Editing file";
    }
  }

  if (toolName === "file_manager") {
    switch (command) {
      case "rename":
        return `Renaming${suffix}`;
      case "delete":
        return `Deleting${suffix}`;
      default:
        return filename ? `Managing${suffix}` : "Managing file";
    }
  }

  return toolName;
}

export function ToolCallBadge({ toolName, args, state, result }: ToolCallBadgeProps) {
  const isDone = state === "result" && result != null;
  const label = getLabel(toolName, args);

  return (
    <div className="inline-flex items-center gap-2 mt-2 px-3 py-1.5 bg-neutral-50 rounded-lg text-xs font-mono border border-neutral-200">
      {isDone ? (
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
      ) : (
        <Loader2 className="w-3 h-3 animate-spin text-blue-600" />
      )}
      <span className="text-neutral-700">{label}</span>
    </div>
  );
}
