import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import {
  SelectItem,
  SelectGroup,
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent
} from "@/components/ui/select";
import type { TaskStatus } from "@/types/Task";
import type { ValidationErrorDetail, ValidationErrorResponse } from "@/types/ValidationError";
import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "./ui/toast";

export function TaskCreateForm() {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorDetails, setErrorDetails] = useState<ValidationErrorDetail[]>([]);
  const [submitError, setSubmitError] = useState(false);
  const queryClient = useQueryClient();

  const getFieldError = (field: string) =>
    errorDetails.find((detail) => detail.loc[detail.loc.length - 1] === field)?.msg;

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement, SubmitEvent>) => {
    e.preventDefault();

    // Get field data
    const formElement = e.currentTarget;
    const formData = new FormData(formElement);
    const title = formData.get("title") as string;
    const description = formData.get("description") as string;
    const status = formData.get("status") as string;

    try {
      setIsLoading(true);
      setErrorDetails([]);
      setSubmitError(false);

      // Send data
      const API_URL = import.meta.env.VITE_API_URL;
      const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, status })
      });

      // Error handling
      if (res.status === 422) {
        const errorResponse: ValidationErrorResponse = await res.json();
        setErrorDetails(errorResponse.detail);
        return;
      }

      if (!res.ok) {
        throw new Error(`Request failed: ${res.status}`);
      }

      // Success
      // Reset form
      setOpen(false);
      formElement.reset();
      setErrorDetails([]);
      setSubmitError(false);

      // Feedback
      queryClient.invalidateQueries({ queryKey: ["tasks-list"] });
      queryClient.invalidateQueries({ queryKey: ["tasks-stats"] });
      toast.add({
        type: "success",
        description: "New task successfully created."
      });
    } catch (err) {
      console.error("Failed to create task:", err);
      setSubmitError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button>
            <Plus className="size-5" />
            Create new task
          </Button>
        }
      ></DialogTrigger>

      <DialogContent className="sm:max-w-sm">
        <form id="task-create-form" onSubmit={(e) => handleSubmit(e)}>
          <DialogHeader>
            <DialogTitle>Create new task</DialogTitle>
          </DialogHeader>

          <FieldGroup className="py-4">
            {/* Title */}
            <Field>
              <Label htmlFor="title-create">
                Judul <span className="text-destructive">*</span>
              </Label>
              <Input id="title-create" name="title" placeholder="contoh: Tugas pertama" required />
              {getFieldError("title") && (
                <p className="text-sm text-destructive">{getFieldError("title")}</p>
              )}
            </Field>

            {/* Desc */}
            <Field>
              <Label htmlFor="description-create">Deskripsi</Label>
              <Input
                id="description-create"
                name="description"
                placeholder="contoh: Melakukan setup proyek"
              />
            </Field>

            {/* Status */}
            <Field className="w-full max-w-xs">
              <FieldLabel>Status</FieldLabel>

              <Select name="status" defaultValue={statusField[0].value}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {statusField.map((status) => (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>

            {submitError && (
              <p className="text-sm text-destructive">Server failed to submit the form</p>
            )}
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={<Button variant="outline">Batal</Button>} />
            <Button type="submit" form="task-create-form" disabled={isLoading}>
              {isLoading ? "Menambahkan..." : "Tambah"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type StatusField = {
  label: TaskStatus;
  value: TaskStatus;
};

const statusField: StatusField[] = [
  { label: "Todo", value: "Todo" },
  { label: "In Progress", value: "In Progress" },
  { label: "Done", value: "Done" }
];
