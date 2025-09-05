"use client";

import { authenticate } from "@/actions/auth/login";
import clsx from "clsx";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { useFormState } from "react-dom";
import { IoInformationOutline } from "react-icons/io5";

export const LoginForm = () => {
  const [ errorMessage, formAction, isPending ] = useActionState(authenticate, undefined);
  const router = useRouter()
  console.log(errorMessage);

  useEffect(() => {
    if(errorMessage === 'Success'){
      //router.replace('/')
      window.location.replace('/')
    }
  }, [errorMessage])
  
  return (
    <form action={formAction} className="flex flex-col">
      <label htmlFor="email">Correo electrónico</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-5"
        type="email"
        name="email"
      />

      <label htmlFor="email">Contraseña</label>
      <input
        className="px-5 py-2 border bg-gray-200 rounded mb-5"
        type="password"
        name="password"
      />

      <button
        aria-disabled={isPending}
        type="submit"
        className={clsx({
          "btn-primary flex w-full sm:w-1/2 justify-center bg-blue-700 px-4 py-3 text-white rounded hover:bg-blue-800": !isPending,
          "btn-primary flex w-full sm:w-1/2 justify-center bg-gray-400 px-4 py-3 text-white rounded": isPending,
        })}
      >
        Ingresar
      </button>
      <div
          className="flex h-8 items-end space-x-1"
          aria-live="polite"
          aria-atomic="true"
        >
          {errorMessage === 'CredentialsSignin' && (
            <>
              <IoInformationOutline className="h-5 w-5 text-red-500" />
              <p className="text-sm text-red-500">{errorMessage}</p>
            </>
          )}
        </div>

      {/* divisor l ine */}
      <div className="flex items-center my-5">
        <div className="flex-1 border-t border-gray-500"></div>
        <div className="px-2 text-gray-800">O</div>
        <div className="flex-1 border-t border-gray-500"></div>
      </div>

      <Link
        href="/auth/new-account"
        className="bg-gray-300 hover:bg-gray-400 text-black py-2 px-4 rounded transition-all text-center"
      >
        Crear una nueva cuenta
      </Link>
    </form>
  );
};
