
import React from "react";
import { RiLuggageCartFill } from "react-icons/ri";
import { Link, useNavigate } from "react-router-dom";
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { setCart } from "../../reudx/productSlice";

const ProductCard = ({ product, loading }) => {
  const { productImg, productPrice, productName } = product;
  const accessToken = localStorage.getItem('accessToken')
  const dispatch = useDispatch()
  const navigate = useNavigate()



  const addToCart = async (productId) => {
    try {
      const res = await axios.post(`http://localhost:8000/api/v1/cart/add`, { productId },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          }
        })
      if (res.data.success) {
        toast.success('Product added to Cart')
        dispatch(setCart(res.data.cart))
      }
    } catch (error) {
      console.log("Cart Error:", error.response?.data);
      toast.error(error.response?.data?.message || "Failed to add cart");
    }
  }
  return (

    <div className="shadow-lg rounded-lg overflow-hidden h-max ">

      {/* imgTag */}
      <div className="w-full aspect-square overflow-hidden">
        {
          loading ? <Skeleton className="w-full h-full rounded-lg" /> :
            < img
              src={productImg?.[0]?.url}
              alt=""
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
        }

      </div>


      {/* productNameTag */}
      {
        loading
          ?
          <div className="px-2 space-y-2 my-2">
            <div className="shadow-lg rounded-lg overflow-hidden h-max ">
              <Skeleton className="w-[100px] h-4" />
              <Skeleton className="w-[150px] h-4" />
            </div>
          </div>
          :
          <div className="px-2 space-y-1">
            <h1 className="font-semibold h-12 line-clamp-2">
              {productName}
            </h1>

            {/* productPrice */}
            <h2 className="font-bold">
              ₹{productPrice}
            </h2>


            {/* Cart */}
            <button
              onClick={() => addToCart(product._id)}
              className="bg-pink-600 mb-3 px-9 text-white font-semibold"
            >
              Add to Cart
            </button>
          </div>
      }

    </div>


  );
};

export default ProductCard;

