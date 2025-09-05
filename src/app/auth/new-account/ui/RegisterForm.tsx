"use client";

import { login } from "@/actions/auth/login";
import { registerUser } from "@/actions/auth/register";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";

type FormInputs = {
  name: string;
  email: string;
  password: string;
};

export const RegisterForm = () => {

  const router = useRouter();

  const { register, handleSubmit, formState: {errors} } = useForm<FormInputs>();

  const onSubmit: SubmitHandler<FormInputs> = async (data) => {
    const {name, email, password} = data

    // server action
    const res = await registerUser(name, email, password)

    await login(email.toLowerCase(), password)
    window.location.replace('/');
  }

  return (
    <form onSubmit={ handleSubmit(onSubmit) } className="flex flex-col">
      <label htmlFor="email">Nombre completo</label>
      <input
        className={clsx(
            "px-5 py-2 border bg-gray-200 rounded mb-2",
            {
                "border-red-500": errors.name
            }
        )}
        type="text"
        {...register('name', {required: true})}
      />
      {errors.name && <span className="text-sm text-red-500">This field is required</span>}

      <label htmlFor="email" className="mt-3">Correo electrónico</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-2 mt-2"
        type="email"
        {...register('email', {required: true, pattern: /\S+@\S+\.\S+/})}
      />
      {errors.email && <span className="text-sm text-red-500">This field is required</span>}

      <label htmlFor="email" className="mt-3">Contraseña</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-2 mt-2"
        type="password"
        {...register('password', {required: true, minLength: 8})}
      />

      <button className="btn-primary flex w-full sm:w-1/2 justify-center bg-blue-700 px-4 py-3 text-white rounded hover:bg-blue-800">
        Crear cuenta
      </button>

      {/* divisor l ine */}
      <div className="flex items-center my-5">
        <div className="flex-1 border-t border-gray-500"></div>
        <div className="px-2 text-gray-800">O</div>
        <div className="flex-1 border-t border-gray-500"></div>
      </div>

      <Link
        href="/auth/login"
        className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-4 rounded transition-all text-center"
      >
        Ingresar
      </Link>
    </form>
  );
};
