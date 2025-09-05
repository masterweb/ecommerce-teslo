'use server'

export const getStockBySlug = async (slug: string): Promise<number> => {
    try {
        const stock = await prisma?.product.findFirst({
            select: {
                inStock: true
            },
            where: {
                slug: slug
            }
        })

        return stock ? stock.inStock : 0;

    } catch (error) {
        throw new Error('Error fetching stock by slug');
    }

    
}