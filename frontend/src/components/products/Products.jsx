import React, { useEffect, useState } from 'react'
import FilterSideBar from '../filterSideBar/FilterSideBar'
import ProductCard from '../productCard/ProductCard'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux';
import { setProducts } from '../../reudx/productSlice'




const Products = () => {
  const { products } = useSelector(store => store.product)
  const [allProducts, setAllProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("ALL")
  const [brand, setBrand] = useState("ALL")
  const [priceRange, setPriceRange] = useState([0, 99999])
  const [sortOrder, setSortOrder] = useState("")
  const dispatch = useDispatch()

  const getAllProducts = async () => {
    try {
      setLoading(true)
      const res = await axios.get(`http://localhost:8000/api/v1/product/getallproducts`);
      if (res.data.success) {
        setAllProducts(res.data.products)
        dispatch(setProducts(res.data.products))

      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message)
    } finally {
      setLoading(false)
    }

  }

  useEffect(() => {
    if (allProducts.length === 0)return;
      

    let filtered = [...allProducts]

    if (search.trim() !== "") {
      filtered = filtered.filter(p => p.productName?.toLowerCase().includes(search.toLowerCase()))
    }
    if (category !== "ALL") {
      filtered = filtered.filter(p => p.category === category)
    }
    if (brand !== "ALL") {
      filtered = filtered.filter(p => p.brand === brand)
    }

    filtered = filtered.filter(p => p.productPrice >= priceRange[0] && p.productPrice <= priceRange[1])

    if (sortOrder === "lowToHigh") {
      filtered.sort((a, b) => a.productPrice - b.productPrice)
    } else if (sortOrder === "highToLow") {
      filtered.sort((a, b) => b.productPrice - a.productPrice)
    }
    dispatch(setProducts(filtered))
  }, [search, category, brand, sortOrder, priceRange, allProducts, dispatch])



  useEffect(() => {
    getAllProducts()
  }, [])

  // console.log(allProducts)
  return (
    <div className='pt-10 pb-10'>
      <div className='max-w-7xl mx-auto flex gap-7'>
        {/* sidebar */}
        <FilterSideBar
          search={search}
          setSearch={setSearch}
          brand={brand}
          setBrand={setBrand}
          category={category}
          setCategory={setCategory}
          allProducts={allProducts}
          priceRange={priceRange}
          setPriceRange={setPriceRange}

        />

        {/* main product section */}
        <div className='flex flex-col flex-1'>
          <div className='flex justify-end mb-4'>
            <div className="w-64">
              <select
               onVolumeChange={(value)=>setSortOrder(value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5
                   text-sm text-gray-700 outline-none
                   focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Short By Price</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
              </select>
            </div>
          </div>
          {/* product gride */}
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-7'>
            {
              products.map((product) => {
                return (
                  <ProductCard
                    key={product._id}
                    product={product}
                    loading={loading}
                  />
                );
              })
            }
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
