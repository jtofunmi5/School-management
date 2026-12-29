"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import InputField from "../InputField";
import { assignmentSchema } from "@/lib/formValidationSchemas";
import { createAssignment, updateAssignment } from "@/lib/actions";

const AssignmentForm = ({ type, data, setOpen }) => {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      id: data?.id || undefined,
      title: data?.title || "",
      startDate: data?.startDate
        ? new Date(data.startDate).toISOString().split("T")[0]
        : new Date().toISOString().split("T")[0],
      dueDate: data?.dueDate
        ? new Date(data.dueDate).toISOString().split("T")[0]
        : "",
      lessonId: data?.lessonId ?? "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    setServerError("");

    startTransition(async () => {
      const result =
        type === "create"
          ? await createAssignment(formData)
          : await updateAssignment({ ...formData, id: data?.id });

      if (result?.success) {
        setOpen?.(false);
        router.refresh();
      } else {
        setServerError(result?.message || "Something went wrong.");
      }
    });
  });

  return (
    <form className="flex flex-col gap-6" onSubmit={onSubmit}>
      <h1 className="text-xl font-semibold">
        {type === "create" ? "Create a new assignment" : "Update assignment"}
      </h1>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Title"
          name="title"
          register={register}
          error={errors?.title}
        />
        <InputField
          label="Start Date"
          name="startDate"
          type="date"
          register={register}
          error={errors?.startDate}
        />
        <InputField
          label="Due Date"
          name="dueDate"
          type="date"
          register={register}
          error={errors?.dueDate}
        />
        <InputField
          label="Lesson ID (e.g. 1)"
          name="lessonId"
          type="number"
          register={register}
          error={errors?.lessonId}
        />
      </div>

      {serverError && <p className="text-sm text-red-500">{serverError}</p>}

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isPending
          ? type === "create"
            ? "Creating..."
            : "Updating..."
          : type === "create"
          ? "Create"
          : "Update"}
      </button>
    </form>
  );
};

export default AssignmentForm;
