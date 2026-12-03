
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import userlogo from "../../assets/userlogo.png"
import { RiDeleteBinLine } from "react-icons/ri"
import { Link, useNavigate } from 'react-router-dom'
import { BsCartX } from "react-icons/bs"
import axios from 'axios'
import { setCart } from '../../reudx/productSlice'
import { toast } from 'react-toastify'

const Cart = () => {

    const { cart } = useSelector(store => store.product)

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const API = "http://localhost:8000/api/v1/cart"
    const accessToken = localStorage.getItem("accessToken")

    // Price Calculation
    const subtotal = cart?.totalPrice || 0
    const shipping = subtotal > 299 ? 0 : 10
    const tax = subtotal * 0.05
    const total = subtotal + shipping + tax

    // Load Cart
    const loadCart = async () => {
        try {
            const res = await axios.get(API, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            })

            if (res.data.success) {
                dispatch(setCart(res.data.cart))
            }

        } catch (error) {
            console.log(error)
        }
    }

    // Update Quantity
    const handelUpdateQuantity = async (productId, type) => {
        try {
            const res = await axios.put(
                `${API}/update`,
                { productId, type },
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`
                    }
                }
            )

            if (res.data.success) {
                dispatch(setCart(res.data.cart))
            }

        } catch (error) {
            console.log(error)
            toast.error("Failed to update quantity")
        }
    }

    // Remove Product
    const handelRemove = async (productId) => {
        try {
            const res = await axios.delete(`${API}/remove`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                },
                data: {
                    productId
                }
            })

            if (res.data.success) {
                dispatch(setCart(res.data.cart))
                toast.success("Product removed from cart")
            }

        } catch (error) {
            console.log(error)
            toast.error("Failed to remove product")
        }
    }

    useEffect(() => {
        loadCart()
    }, [dispatch])

    return (
        <div className='pt-20 bg-gray-50 min-h-screen'>

            {cart?.items?.length > 0 ? (

                <div className='max-w-7xl mx-auto px-5 pb-10'>

                    <h1 className='text-2xl font-bold text-gray-800 mb-7'>
                        Shopping Cart
                    </h1>

                    {/* Main Layout */}
                    <div className='flex flex-col lg:flex-row gap-8 items-start'>

                        {/* LEFT SIDE - PRODUCT LIST */}
                        <div className='flex-1 w-full space-y-5'>

                            {cart?.items?.map((product, index) => (

                                <div
                                    key={product?._id || index}
                                    className='bg-white border border-gray-200 rounded-xl shadow-sm p-5'
                                >

                                    <div className='flex flex-wrap justify-between items-center gap-5'>

                                        {/* Product Details */}
                                        <div className='flex items-center gap-4 w-full sm:w-[350px]'>

                                            <img
                                                className='w-20 h-20 object-contain'
                                                src={
                                                    product?.productId?.productImg?.[0]?.url ||
                                                    userlogo
                                                }
                                                alt={product?.productId?.productName || 'Product'}
                                            />

                                            <div className='min-w-0'>

                                                <h1 className='font-semibold text-gray-900 truncate'>
                                                    {product?.productId?.productName}
                                                </h1>

                                                <p className='text-gray-600 mt-1'>
                                                    ₹{product?.price}
                                                </p>

                                            </div>

                                        </div>

                                        {/* Quantity */}
                                        <div className='flex gap-4 items-center'>

                                            <button
                                                className='w-8 h-8 border rounded hover:bg-gray-100'
                                                onClick={() =>
                                                    handelUpdateQuantity(
                                                        product.productId._id,
                                                        "increase"
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                            <span className='font-semibold'>
                                                {product?.quantity}
                                            </span>

                                            <button
                                                className='w-8 h-8 border rounded hover:bg-gray-100'
                                                onClick={() =>
                                                    handelUpdateQuantity(
                                                        product.productId._id,
                                                        "decrease"
                                                    )
                                                }
                                            >
                                                -
                                            </button>

                                        </div>

                                        {/* Total Price */}
                                        <div className='font-semibold text-gray-800'>
                                            ₹{(product?.price || 0) * (product?.quantity || 0)}
                                        </div>

                                        {/* Remove */}
                                        <button
                                            onClick={() =>
                                                handelRemove(product?.productId?._id)
                                            }
                                            className='flex text-red-500 items-center gap-1 hover:text-red-700'
                                        >
                                            <RiDeleteBinLine className='w-5 h-5' />
                                            Remove
                                        </button>

                                    </div>

                                </div>

                            ))}

                        </div>


                        {/* RIGHT SIDE - ORDER SUMMARY */}
                        <div className='w-full lg:w-[350px] shrink-0 bg-white border border-gray-200 rounded-xl shadow-sm p-6 lg:sticky lg:top-24'>

                            <h2 className='text-xl font-bold text-gray-800 mb-6'>
                                Order Summary
                            </h2>

                            <div className='space-y-4'>

                                {/* Subtotal */}
                                <div className='flex justify-between text-gray-600'>

                                    <span>
                                        Subtotal (
                                        {cart?.items?.reduce(
                                            (sum, item) => sum + item.quantity,
                                            0
                                        )} items)
                                    </span>

                                    <span className='font-semibold text-gray-800'>
                                        ₹{subtotal.toLocaleString('en-IN')}
                                    </span>

                                </div>

                                {/* Shipping */}
                                <div className='flex justify-between text-gray-600'>
                                    <span>Shipping</span>

                                    <span>
                                        {shipping === 0 ? "Free" : `₹${shipping}`}
                                    </span>
                                </div>

                                {/* Tax */}
                                <div className='flex justify-between text-gray-600'>
                                    <span>Tax (5%)</span>

                                    <span>
                                        ₹{tax.toFixed(2)}
                                    </span>
                                </div>

                                {/* Total */}
                                <div className='border-t pt-4 flex justify-between'>

                                    <span className='font-bold text-gray-800'>
                                        Total Amount
                                    </span>

                                    <span className='font-bold text-xl'>
                                        ₹{total.toLocaleString('en-IN', {
                                            maximumFractionDigits: 2
                                        })}
                                    </span>

                                </div>

                                {/* Promo Code */}
                                <div className='space-y-3 pt-1'>

                                    <div className='flex gap-2'>

                                        <input
                                            type="text"
                                            placeholder="Promo Code"
                                            className='w-full min-w-0 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-gray-300'
                                        />

                                        <button className='bg-gray-200 px-4 rounded-lg hover:bg-gray-300'>
                                            Apply
                                        </button>

                                    </div>

                                </div>

                                {/* Checkout */}
                                <button
                                    onClick={() => navigate('/checkout')}
                                    className='w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800 transition'
                                >
                                    Proceed to Checkout
                                </button>

                                {/* Continue Shopping */}
                                <Link
                                    to="/product"
                                    className='block text-center border border-gray-300 py-3 rounded-lg hover:bg-gray-100 transition'
                                >
                                    Continue Shopping
                                </Link>

                                {/* Policies */}
                                <div className='text-sm text-gray-500 space-y-2 pt-2'>

                                    <p>* Free shipping on orders over ₹299</p>

                                    <p>* 30-days return policy</p>

                                    <p>* Secure Checkout with SSL encryption</p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            ) : (

                // Empty Cart
                <div className='flex flex-col items-center justify-center min-h-[60vh] p-6 text-center'>

                    <div className='bg-pink-100 p-6 rounded-full'>

                        <BsCartX className='w-16 h-16 text-pink-600' />

                    </div>

                    <h2 className='mt-6 text-2xl font-bold text-gray-800'>
                        Your Cart is Empty
                    </h2>

                    <p className='mt-2 text-gray-600'>
                        Looks like you haven't added anything to your cart yet.
                    </p>

                    <button
                        onClick={() => navigate('/product')}
                        className='mt-6 cursor-pointer bg-pink-600 text-white py-3 px-6 rounded-lg hover:bg-pink-700'
                    >
                        Start Shopping
                    </button>

                </div>

            )}

        </div>
    )
}

export default Cart
