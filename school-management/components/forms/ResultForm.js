"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import InputField from "../InputField";
import { resultSchema } from "@/lib/formValidationSchemas";
import { createResult, updateResult } from "@/lib/actions";

const ResultForm = ({ type, data, setOpen }) => {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resultSchema),
    defaultValues: {
      id: data?.id || undefined,
      score: data?.score ?? "",
      studentId: data?.studentId || "",
      examId: data?.examId ?? "",
      assignmentId: data?.assignmentId ?? "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    setServerError("");

    startTransition(async () => {
      const result =
        type === "create"
          ? await createResult(formData)
          : await updateResult({ ...formData, id: data?.id });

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
        {type === "create" ? "Create a new result" : "Update result"}
      </h1>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Score (0–100)"
          name="score"
          type="number"
          register={register}
          error={errors?.score}
        />
        <InputField
          label="Student ID (e.g. student1)"
          name="studentId"
          register={register}
          error={errors?.studentId}
        />
        <InputField
          label="Exam ID (optional)"
          name="examId"
          type="number"
          register={register}
          error={errors?.examId}
        />
        <InputField
          label="Assignment ID (optional)"
          name="assignmentId"
          type="number"
          register={register}
          error={errors?.assignmentId}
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

export default ResultForm;
