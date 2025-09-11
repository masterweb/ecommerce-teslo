
import Title from '@/components/ui/title/Title';
import { AddressForm } from './ui/AddressForm';
import { getCountries } from '@/actions/country/get-countries';
import { auth } from '@/auth.config';
import { getUserAdrress } from '@/actions/address/get-user-address';

export default async function AddressPage () {

  const countries = await getCountries() ?? []

  const session = await auth();

  const userAddressRaw = await getUserAdrress(session!.user.id)
  const userAddress = userAddressRaw
    ? { ...userAddressRaw, address2: userAddressRaw.address2 ?? undefined }
    : undefined;

  return (
    <div className="flex flex-col sm:justify-center sm:items-center mb-72 px-10 sm:px-0">

      <div className="w-full  xl:w-[1000px] flex flex-col justify-center text-left">
        
        <Title title="Dirección" subtitle="Dirección de entrega" />

        <AddressForm countries={countries} userStoredAddress={userAddress}/>

      </div>
    </div>
  );
}