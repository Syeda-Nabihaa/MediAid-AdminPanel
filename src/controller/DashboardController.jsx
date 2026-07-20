import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
} from "firebase/firestore";
import { auth, db } from "../firebase/firebase";

export const getDashboardData = async () => {
  try {
    // Products
    // Products
    const productSnapshot = await getDocs(collection(db, "products"));

    let totalProducts = 0;
   let inStock = 0;
let lowStock = 0;
let outOfStock = 0;

    const categories = new Set();

    productSnapshot.forEach((doc) => {
      totalProducts++;

      const product = doc.data();

      // Count unique categories
      if (product.category) {
        categories.add(product.category);
      }

     switch (product.stock) {
    case "In Stock":
      inStock++;
      break;

    case "Low Stock":
      lowStock++;
      break;

    case "Out of Stock":
      outOfStock++;
      break;

    default:
      break;
  }
    });

    // Orders
    const orderSnapshot = await getDocs(collection(db, "Orders"));

    let totalOrders = 0;
    let pendingOrders = 0;
    let deliveredOrders = 0;
    let cancelledOrders = 0;
    let revenue = 0;

    orderSnapshot.forEach((doc) => {
      totalOrders++;

      const order = doc.data();

      revenue += Number(order.totalAmount || 0);

      switch (order.status) {
        case "Pending":
          pendingOrders++;
          break;

        case "Delivered":
          deliveredOrders++;
          break;

        case "Cancelled":
          cancelledOrders++;
          break;
      }
    });
    return {
      totalProducts,
      totalOrders,

      pendingOrders,
      deliveredOrders,
      cancelledOrders,

      revenue,

      totalCategories: categories.size,
      outOfStock,
      lowStock,
      inStock,
    };
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const getRecentOrders = async () => {
  try {
    const q = query(
      collection(db, "Orders"),
      where("status", "in", ["Pending", "Delivered"]),
      orderBy("createdAt", "desc"),
      limit(5),
    );
    const snapshot = await getDocs(q);
    const orders = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    return orders;
  } catch (error) {
    console.log(error);
    return [];
  }
};
