import { getProducts } from "@/core/products/actions/get-products.action";
import { useInfiniteQuery } from "@tanstack/react-query";

const useProducts = () => {
  const productsQuery = useInfiniteQuery({
    queryKey: ["products", "infinite"],
    queryFn: ({ pageParam }) => getProducts(20, pageParam * 20),
    staleTime: 1000 * 60 * 60, // 1 hour
    initialPageParam: 0,
    getNextPageParam: (lastPage, allPages) => allPages.length, // Use the length of allPages as the next page parameter
  });

  // AllPages = [[prod1, prod2, prod3], [prod4, prod5, prod6], [prod7, prod8, prod9]] (array of arrays)

  return {
    productsQuery,

    // Methods
    loadNextPage: productsQuery.fetchNextPage,
  };
};

export default useProducts;
