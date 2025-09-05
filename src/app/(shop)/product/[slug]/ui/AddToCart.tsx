'use client';

import { QuantitySelector } from "@/components/product/quantity-selector/QuantitySelector";
import { SizeSelector } from "@/components/product/size-selector/SizeSelector";
import { inter } from "@/config/fonts";
import { CartProduct, Product, Size } from "@/interfaces/product.interface";
import { useCartStore } from "@/store/cart/cart-store";
import React, { useState } from "react";

interface AddToCartProps {
    product: Product;
}

export const AddToCart = ({product}: AddToCartProps) => {

    const addProductToCart = useCartStore(state => state.addProductToCart)

    const [size, setSize] = useState<Size | undefined>()
    const [quantity, setQuantity] = useState<number>(1);
    const [posted, setPosted] = useState<boolean>(false);

    const addToCart = () => {
        setPosted(true);

        if (!size) return;

        const cartProduct: CartProduct = {
            id: product.id,
            slug: product.slug,
            title: product.title,
            price: product.price,
            quantity: quantity,
            size: size,
            image: product.images[0]
        };
        addProductToCart(cartProduct);
    }

    return (
        <>
        {
            posted && !size && (
                <span className="mt-2 text-red-500">Debe seleccionar una talla*</span>
            )
        }
        <SizeSelector
            selectedSize={size}
            avaliableSizes={product?.sizes ?? []}
            onSizeChanged={setSize}
        />
        <QuantitySelector 
            quantity={quantity} 
            onQuantityChanged = {setQuantity}
        />
        <button 
        onClick={addToCart}
        className="btn-primary my-5">Agregar al carrito</button>
        </>
    );
};
