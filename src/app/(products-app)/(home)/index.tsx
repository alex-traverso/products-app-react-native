import ProductList from "@/presentation/products/components/ProductList";
import useProducts from "@/presentation/products/hooks/useProducts";
import { useTheme } from "@/presentation/theme/hooks/use-theme";
import React from "react";
import { ActivityIndicator, View } from "react-native";

const HomeScreen = () => {
  const primary = useTheme().primary;

  const { productsQuery, loadNextPage } = useProducts();

  if (productsQuery.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator color={primary} size={30} />
      </View>
    );
  }

  return (
    <View>
      <ProductList
        products={productsQuery.data?.pages.flatMap((page) => page) ?? []}
        loadNextPage={loadNextPage}
      />
    </View>
  );
};

export default HomeScreen;
