import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  FileInput,
  Input,
  Select,
  TextArea,
} from "../../components/InputFields";
import { Heading2 } from "../../components/Typography";
import { uploadImage } from "../../service/cloudinaryService";
import { addDoc, collection, doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { image } from "framer-motion/client";
import { Button } from "../../components/Button";
import Loader from "../../components/Loader";
import { showSuccess } from "../../components/Toast";

export default function AddProducts() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const { state } = useLocation();
  console.log(state);
  const { id } = useParams();
  const [previewImage, setPreviewImage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const selectedImage = watch("image");
  const navigate = useNavigate();
  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      let imageUrl = product?.image || "";

      // Upload a new image only if one was selected
      if (data.image && data.image.length > 0) {
        imageUrl = await uploadImage(data.image[0]);
      }

      const productData = {
        name: data.name,
        quantity: Number(data.quantity),
        price: Number(data.price),
        stock: data.stock,
        description: data.description,
        image: imageUrl,
      };

      if (id) {
        // Edit existing product
        const productRef = doc(db, "products", id);

        await updateDoc(productRef, productData);
        showSuccess("Product Updated Successfully!");
        navigate("/products");
      } else {
        // Add new product
        await addDoc(collection(db, "products"), {
          ...productData,
          createdAt: new Date(),
        });
        showSuccess("Product Added Successfully!");
        navigate("/products");
        
      }

      reset();
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };
  const product = state?.product;
  useEffect(() => {
    if (id && product) {
      reset({
        name: product.name,
        quantity: product.quantity,
        price: product.price,
        stock: product.stock,
        description: product.description,
      });
      setPreviewImage(product.image);
    }
  }, [id, product, reset]);
  useEffect(() => {
    if (selectedImage && selectedImage.length > 0) {
      const file = selectedImage[0];

      const imageUrl = URL.createObjectURL(file);

      setPreviewImage(imageUrl);

      return () => URL.revokeObjectURL(imageUrl);
    }
  }, [selectedImage]);
  return (
    <div className="p-6">
      <Heading2 text={id ? "EDIT PRODUCT" : "ADD PRODUCT"} />
      <div className="relative">
        {isLoading && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center rounded-xl z-50">
            <Loader />
          </div>
        )}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white rounded-xl shadow-lg p-6 mt-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div>
              <label className="block mb-2 font-medium">Product Name</label>
              <Input
                placeholder="Enter product name"
                type="text"
                register={register}
                name="name"
                options={{ required: "Product name is required" }}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Quantity */}
            <div>
              <label className="block mb-2 font-medium">Quantity</label>
              <Input
                placeholder="Enter quantity"
                type="number"
                register={register}
                name="quantity"
                options={{ required: "Quantity is required" }}
              />
              {errors.quantity && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.quantity.message}
                </p>
              )}
            </div>

            {/* Price */}
            <div>
              <label className="block mb-2 font-medium">Price</label>
              <Input
                placeholder="Enter price"
                type="number"
                register={register}
                name="price"
                options={{ required: "Price is required" }}
              />
              {errors.price && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.price.message}
                </p>
              )}
            </div>

            {/* Stock */}
            <div>
              <label className="block mb-2 font-medium">Stock</label>
              <Select
                register={register}
                name="stock"
                options={{
                  required: "Stock status is required",
                }}
              >
                <option value="">Select Stock</option>
                <option value="In Stock">In Stock</option>
                <option value="Low Stock">Low Stock</option>
                <option value="Out of Stock">Out of Stock</option>
              </Select>

              {errors.stock && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.stock.message}
                </p>
              )}
            </div>
          </div>
          {/* Product Image */}
          <div className="space-y-4 bg-gray-50 p-4 rounded-xl mt-4 mb-4">
            {previewImage ? (
              <div className=" rounded-xl p-3 inline-block">
                <img
                  src={previewImage}
                  alt="Preview"
                  className="w-48 h-48 object-cover rounded-lg"
                />
              </div>
            ) : (
              <div className="w-48 h-48 border-2 border-dashed rounded-xl flex items-center justify-center text-gray-400">
                No Image Selected
              </div>
            )}

            <FileInput register={register} name="image" />

            <p className="text-sm text-gray-500">
              {id
                ? "Choose another image only if you want to replace the existing one."
                : "Select an image for the product."}
            </p>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Product Description
            </label>
            <TextArea
              placeholder="Enter product description..."
              register={register}
              name="description"
              options={{
                required: "Description is required",
              }}
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 mt-8">
            <button
              type="button"
              onClick={() => reset()}
              className="px-6 py-2 rounded-lg border border-gray-400 hover:bg-gray-100"
            >
              Reset
            </button>
            <Button title={id ? "Update Product" : "Add Product"} color='primary' />
          </div>
        </form>
      </div>
    </div>
  );
}
