"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";

export default function CareerActions({
  id,
}: {
  id: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this BDI vacancy?"
    );

    if (!confirmed) return;

    setLoading(true);

    try {
      const supabase = createClient();

      const { error, data } = await supabase
        .from("careers")
        .delete()
        .eq("id", id)
        .eq("job_source", "internal")
        .select("id")
        .maybeSingle();

      if (error || !data) {
        window.alert(
          error?.message ||
          "Unable to delete the vacancy."
        );

        return;
      }

      router.refresh();
    } catch {
      window.alert("Unable to delete this vacancy.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      aria-label="Delete BDI vacancy"
      className="rounded-md p-2 text-red-500 transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}