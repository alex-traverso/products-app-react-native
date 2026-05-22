import { API_URL, productsApi } from "@/core/api/productsApi";
import { Gender, Product } from "../interfaces/product.interface";

const emptyProduct: Product = {
  id: "",
  title: "Nuevo Producto",
  description: "",
  price: 0,
  images: [],
  slug: "",
  gender: Gender.Unisex,
  sizes: [],
  stock: 0,
  tags: [],
};

export const getProductById = async (id: string): Promise<Product> => {
  console.log({ id });

  if (id === "new") return emptyProduct;

  try {
    const { data } = await productsApi.get<Product>(`/products/${id}`, {
      params: {
        id: id,
      },
    });

    return {
      ...data,
      images: data.images.map((image) => `${API_URL}/files/product/${image}`),
    };
  } catch (error) {
    throw new Error(`Error fetching product with ID ${id}.`);
  }
};
