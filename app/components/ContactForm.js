"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Validation
const contactSchema = yup.object().shape({
  name: yup
    .string()
    .required("Le nom est obligatoire")
    .min(4, "Minimum 4 caractères"),

  email: yup
    .string()
    .required("Email obligatoire")
    .email("Email invalide"),

  telephone: yup
    .string()
    .required("Téléphone obligatoire")
    .matches(/^\d{8}$/, "8 chiffres exactement"),

  message: yup
    .string()
    .required("Message obligatoire")
    .max(30, "Max 30 caractères"),
});

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(contactSchema),
  });

  const onSubmit = (data) => {
    alert("Message envoyé !");
    console.log(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

      <input
        placeholder="Nom"
        {...register("name")}
        className="w-full border p-2 rounded"
      />
      <p className="text-red-500 text-xs">{errors.name?.message}</p>

      <input
        placeholder="Email"
        {...register("email")}
        className="w-full border p-2 rounded"
      />
      <p className="text-red-500 text-xs">{errors.email?.message}</p>

      <input
        placeholder="Téléphone"
        {...register("telephone")}
        className="w-full border p-2 rounded"
      />
      <p className="text-red-500 text-xs">{errors.telephone?.message}</p>

      <textarea
        placeholder="Message"
        {...register("message")}
        className="w-full border p-2 rounded"
      />
      <p className="text-red-500 text-xs">{errors.message?.message}</p>

      <button
        type="submit"
        className="w-full bg-cyan-500 text-white p-2 rounded"
      >
        Envoyer
      </button>
    </form>
  );
}