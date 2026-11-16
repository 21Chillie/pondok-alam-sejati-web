"use client";

import { ArrowRight } from "lucide-react";

import { toast } from "@/components/ui/toast";

export default function ButtonToast({
  buttonMessage,
  buttonTitleMessage,
  buttonText,
}: {
  buttonTitleMessage: string;
  buttonText: string;
  buttonMessage: string;
}) {
  return (
    <button
      type="button"
      onClick={() =>
        toast.add({
          type: "warning",
          title: buttonTitleMessage,
          description: buttonMessage,
        })
      }

      className="group flex cursor-pointer items-center gap-3 transition-colors hover:text-accent">
      <span className="text-sm sm:text-base">{buttonText}</span>
      <ArrowRight className="size-4 transition-transform group-hover:-rotate-45" />
    </button>
  );
}
