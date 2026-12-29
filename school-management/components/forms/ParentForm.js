"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import InputField from "../InputField";
import { parentSchema } from "@/lib/formValidationSchemas";
import { createParent, updateParent } from "@/lib/actions";

const ParentForm = ({ type, data, setOpen }) => {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isPending, startTransition] = useTransition();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(parentSchema),
    defaultValues: {
      id: data?.id || "",
      username: data?.username || "",
      name: data?.name || "",
      surname: data?.surname || "",
      email: data?.email || "",
      phone: data?.phone || "",
      address: data?.address || "",
    },
  });

  const onSubmit = handleSubmit((formData) => {
    setServerError("");

    startTransition(async () => {
      const result =
        type === "create"
          ? await createParent(formData)
          : await updateParent({ ...formData, id: data?.id });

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
        {type === "create" ? "Create a new parent" : "Update parent"}
      </h1>

      <div className="flex justify-between flex-wrap gap-4">
        <InputField
          label="Username"
          name="username"
          register={register}
          error={errors?.username}
        />
        <InputField
          label="First Name"
          name="name"
          register={register}
          error={errors?.name}
        />
        <InputField
          label="Last Name"
          name="surname"
          register={register}
          error={errors?.surname}
        />
        <InputField
          label="Email (optional)"
          name="email"
          register={register}
          error={errors?.email}
        />
        <InputField
          label="Phone"
          name="phone"
          register={register}
          error={errors?.phone}
        />
        <InputField
          label="Address"
          name="address"
          register={register}
          error={errors?.address}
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

export default ParentForm;
