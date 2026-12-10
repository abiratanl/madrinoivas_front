import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productService, type Product } from '@/services/productService';
import { ProductCard } from '@/components/products/ProductCard';
import { ShoppingBag } from 'lucide-react';

export function Collection() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      let productList = await productService.getAllPublic({ isFeatured: true });
      if (productList.length === 0) {
        productList = await productService.getAllPublic({ status: 'available' });
      }
      setProducts(productList.slice(0, 8));
    } catch (err) {
      console.error(err);
      setError('Não foi possível carregar a coleção no momento.');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <section id="colecao" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-sm font-semibold text-madriGold tracking-widest uppercase mb-4">Nossa Coleção</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-gray-900 mb-6">
              Vestidos & <span className="text-madriGold">Trajes</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="group relative flex flex-col overflow-hidden rounded-xl bg-white shadow-md border border-gray-100 animate-pulse">
                <div className="aspect-[3/4] w-full bg-gray-200" />
                <div className="p-5 flex flex-col flex-grow space-y-4">
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-6 bg-gray-200 rounded w-1/2" />
                  <div className="h-8 bg-gray-200 rounded w-1/3" />
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                    <div className="h-10 w-10 rounded-full bg-gray-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="colecao" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-4">
          <div>
            <p className="text-sm font-semibold text-madriGold tracking-widest uppercase mb-4">Nossa Coleção</p>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-gray-900">
              Vestidos & <span className="text-madriGold">Trajes</span>
            </h2>
          </div>
          <Link
            to="/colecao"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-gray-900 bg-white border-2 border-gray-200 rounded-full hover:border-madriGold hover:bg-madriGold/5 hover:text-madriGold transition-all"
          >
            Ver Toda a Coleção
            <ShoppingBag className="w-5 h-5" aria-hidden="true" />
          </Link>
        </div>

        {error && (
          <div className="mx-auto max-w-lg rounded-lg bg-red-50 p-4 text-center text-red-600 border border-red-100 mb-8">
            {error}
          </div>
        )}

        {!loading && products.length === 0 && !error && (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">Nenhum produto disponível no momento.</p>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {products.length > 0 && (
          <div className="text-center mt-12">
            <Link
              to="/colecao"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold text-white bg-madriGold rounded-full hover:bg-madriGold/90 hover:shadow-xl transition-all"
            >
              Ver Todos os Produtos
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
