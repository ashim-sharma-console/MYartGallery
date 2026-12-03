import { Product } from "../models/productModel.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/dataUri.js";


//add product:=
export const addProduct = async (req, res) => {
  try {
    const { productName, productDesc, productPrice, category, brand } = req.body;
    const userId = req.id;
    console.log(userId)

    if (!productName || !productDesc || !productPrice || !category || !brand) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    // Handle multiple image uploads
    let productImg = [];

    if (req.files && req.files.length > 0) {
      for (let file of req.files) {
        const fileUri = getDataUri(file);

        const result = await cloudinary.uploader.upload(fileUri, {
          folder: "mern_products"  //cloudinary folder name
        });

        productImg.push({
          url: result.secure_url,
          public_id: result.public_id
        });
      }
    }

    // Create product
    const newProduct = await Product.create({
      userId,
      productName,
      productDesc,
      productPrice,
      category,
      brand,
      productImg
    });

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product: newProduct
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// Get all products:=
export const getAllProduct = async (_, res) => {
  try {
    const products = await Product.find();

    if (!products) {
      return res.status(404).json({
        success: false,
        message: "No product available",
        products: []
      })
    }

    return res.status(200).json({
      success: true,
      products
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


//delete product:-
export const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId)
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not Found"
      })
    }

    //Delete image from cloudanary:
    if (product.productImg && product.productImg.length > 0) {
      for (let img of product.productImg) {
        const result = await cloudinary.uploader.destroy(img.public_id);

      }
    }

    //Delete Product From MongoDb:=
    await Product.findByIdAndDelete(productId);

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully"
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}


//upDateProduct:=
export const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { productName, productDesc, productPrice, category, brand, existingImges } = req.body;

    const product = await Product.findById(productId)
    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product Not found"
      })
    }

    let updateImages = []

    //keep selected old images
    if (existingImges) {
      const keepIds = JSON.parse(existingImges);
      updateImages = product.productImg.filter((img) =>
        keepIds.includs(img.public_id)
      );

      //delete only remove image
      const removedImages = product.productImg.filter(
        (img) => !keepIds.includs(img.public_id)
      );
      for (let img of removedImages) {
        await cloudinary.uploader.destroy(img.public_id)
      }
    } else {
      updateImages = product.productImg //keep all if nothing enst
    }


    //upload new images of any
    if(req.files && req.files.length>0){
      for(let file of req.files){
        const fileUri=getDataUri(file)
        const result=await cloudinary.uploader.upload(fileUri,{folder:"mern_products"})
        updateImages.push({
          url:result.secure_url,
          public_id:result.public_id
        })
      }
    }

    //update Product:
    product.productName=productName || product.productName
    product.productDesc=productDesc || product.productDesc
    product.productPrice=productPrice || product.productPrice
    product.category=category || product.productcategory
    product.brand=brand || product.productbrand
    product.productImg=updateImages

    await product.save()

    return res.status(200).json({
      success:true,
      message:"Product updated successfully",
      product
    })

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
}
