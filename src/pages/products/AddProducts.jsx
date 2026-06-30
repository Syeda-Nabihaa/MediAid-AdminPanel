import React from "react";
import { useForm } from "react-hook-form";
import {
  FileInput,
  Input,
  Select,
  TextArea,
} from "../../components/InputFields";
import { Heading2 } from "../../components/Typography";

export default function AddProducts() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <div className="p-6">
      <Heading2 text="ADD PRODUCT" />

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
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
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

          {/* Product Image */}
          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">Product Image</label>

            <FileInput register={register} name="image" />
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

          <button
            type="submit"
            className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
}
