'use server'

export const getUserAdrress = async (userId: string) => {
    try {
        const address = await prisma?.userAddress.findUnique({
            where: {userId}
        })
        if(!address) return null; 

        const { countryId, ...rest } = address
        return {
            ...rest,
            country: countryId,
            city: 'Quito'
        }
    } catch (error) {
        console.log(error)
        return null;
    }
}