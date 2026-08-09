import React from 'react';
import ProductCard from './ProductCard';
import EmptyState from './EmptyState';
import { PackageX } from 'lucide-react';

const ProductGrid = ({ products, emptyMessage = 'No products found.' }) => {
  if (!products || products.length === 0) {
    return (
      <EmptyState
        icon={PackageX}
        title="No Products Available"
        description={emptyMessage}
      />
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductGrid;
