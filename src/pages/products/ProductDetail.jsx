import React, { useEffect, useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { Heading2 } from "../../components/Typography";
import { Button } from "../../components/Button";
import { useNavigate, useParams } from "react-router-dom";
import { deleteDoc, doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase/firebase";
import Loader from "../../components/Loader";
import { showError, showSuccess } from "../../components/Toast";

export default function ProductDetail() {
  const [product, setProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchProduct = async () => {
    setSelectedVariant(null);
    try {
      const docRef = doc(db, "products", id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = { id: docSnap.id, ...docSnap.data() };
        setProduct(data);

        // Only auto-select a variant if it actually has a name and price
        const firstValid = data.variants?.find(
          (v) => v.name?.trim() && v.price,
        );
        if (firstValid) {
          setSelectedVariant(firstValid);
        }
      } else {
        console.log("Product not found");
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!confirmDelete) return;

    try {
      await deleteDoc(doc(db, "products", id));
      showSuccess("Product deleted successfully!");
      navigate("/products");
      fetchProduct();
    } catch (error) {
      console.log(error);
      showError("Failed to delete product.");
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Loader />
      </div>
    );
  }

  if (!product) {
    return <div className="p-6 text-center">Product not found.</div>;
  }

  // Filter out empty/placeholder variants (e.g. blank rows saved from the form)
  const validVariants = (product.variants || []).filter(
    (v) => v.name?.trim() && v.price,
  );

  // Use selected variant's price/quantity if available, otherwise fall back to base product
  const displayPrice = selectedVariant?.price ?? product.price;
  const displayQuantity = selectedVariant?.quantity ?? product.quantity;

  return (
    <div className="p-6">
      <Heading2 text="PRODUCT DETAILS" />

      <div className="bg-white rounded-2xl shadow-lg mt-6 overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-10 p-8">
          {/* Product Image */}
          <div className="">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[420px] object-contain rounded-xl  p-14 border border-border"
            />
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                {product.name}
              </h1>

              <p className="text-2xl font-semibold text-blue-600 mt-3">
                Rs {displayPrice}
              </p>

              <span
                className={`inline-block mt-4 px-4 py-2 rounded-full text-sm font-semibold ${
                  product.stock === "In Stock"
                    ? "bg-green-100 text-green-700"
                    : product.stock === "Low Stock"
                      ? "bg-yellow-100 text-yellow-700"
                      : "bg-red-100 text-red-700"
                }`}
              >
                {product.stock}
              </span>

              {/* Variants */}
              {validVariants.length > 0 && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Select Variant
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {validVariants.map((variant, index) => {
                      const isSelected =
                        selectedVariant &&
                        selectedVariant.name === variant.name;

                      return (
                        <button
                          key={index}
                          onClick={() => setSelectedVariant(variant)}
                          className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
                            isSelected
                              ? "bg-primary text-white "
                              : "bg-gray-50 text-gray-700 border-gray-300 hover:border-primary"
                          }`}
                        >
                          {variant.name} — {variant.quantity}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div className="mt-8 space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <InfoCard title="Quantity" value={product.quantity} />
                  <InfoCard title="Category" value={product.category} />
                  <InfoCard
                    title="Created"
                    value={
                      product.createdAt
                        ? new Date(
                            product.createdAt.seconds * 1000,
                          ).toLocaleDateString()
                        : "-"
                    }
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-gray-700 mb-2">
                    Description
                  </h3>

                  <p className="text-gray-600 leading-7">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 mt-10 ">
              <Button
                onClick={() => {
                  navigate(`/editproduct/${product.id}`, {
                    state: { product },
                  });
                }}
                color="primary"
                title={
                  <span className="flex items-center gap-2">
                    <FiEdit />
                    Edit Product
                  </span>
                }
              />
              <Button
                color="primary"
                title={
                  <span className="flex items-center gap-2">
                    <FiTrash2 />
                    Delete
                  </span>
                }
                onClick={() => deleteProduct(product.id)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoCard({ title, value }) {
  return (
    <div className="bg-gray-50 rounded-xl p-4 ">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-lg font-semibold text-gray-800 mt-1">{value}</p>
    </div>
  );
}