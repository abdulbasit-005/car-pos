import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle2, AlertCircle } from "lucide-react";

export function FormMessage({
  message,
  type = "success",
}: {
  message: string;
  type?: "success" | "error";
}) {
  if (!message) return null;

  return (
    <Alert variant={type === "error" ? "destructive" : "default"}>
      {type === "error" ? (
        <AlertCircle className="size-4" />
      ) : (
        <CheckCircle2 className="size-4" />
      )}
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
