'use server';
 
import { signIn } from '@/auth.config';
import { AuthError } from 'next-auth';
import { success } from 'zod';
 
// ...
 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    // await sleep(2);
    await signIn('credentials', {
      ...Object.fromEntries(formData),
      redirect: false
    });

    return 'Success'

  } catch (error) {
    console.log(error)
    return 'CredentialsSignin';

  }
}

export const login = async ( email: string, password: string ) => {
  try {
    await signIn('credentials', {email, password})
    return {ok: true}
  } catch (error) {
    return {
      ok: false,
      message: 'No se pudo iniciar sesion'
    }
  }
}