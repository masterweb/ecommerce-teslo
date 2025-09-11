'use server'

export const deleteUserAddress = async (userId: string) => {
    try {
        const deleteAddress = await prisma?.userAddress.delete({
            where: {userId}
        })

        return{
            ok: true,
        }
    } catch (error) {
        return{
            ok: false,
            message: 'One error ocurred'
        }
    }
}