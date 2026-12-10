import { useEffect, useState } from 'react';
import { productService, type Product, type ProductGender } from '@/services/productService';
import { collectionService, type Collection } from '@/services/collectionService';
import { ProductCard } from '@/components/products/ProductCard';

type GenderFilter = ProductGender | '';

const GENDER_FILTERS: { value: GenderFilter; label: string }[] = [
  { value: '', label: 'Todos' },
  { value: 'female', label: 'Feminino' },
  { value: 'male', label: 'Masculino' },
];

export default function Catalog() {
  const [products, setProducts] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [gender, setGender] = useState<GenderFilter>('');
  const [collectionId, setCollectionId] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadCollections() {
      try {
        const list = await collectionService.getAllPublic({ isActive: true });
        setCollections(list);
      } catch (err) {
        console.error(err);
      }
    }
    loadCollections();
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError('');
        const filters: Parameters<typeof productService.getAllPublic>[0] = {
          status: 'available',
        };
        if (gender) filters.gender = gender;
        if (collectionId) filters.collectionId = collectionId;
        const productList = await productService.getAllPublic(filters);
        setProducts(productList);
      } catch (err) {
        console.error(err);
        setError('Não foi possível carregar os produtos no momento.');
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, [gender, collectionId]);

  return (
    <main className="pt-16 lg:pt-20 min-h-screen bg-white">
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-sm font-semibold text-madriGold tracking-widest uppercase mb-4">Nossa Coleção</p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-serif text-gray-900 mb-6">
              Vestidos & <span className="text-madriGold">Trajes</span>
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Explore nossas coleções e encontre o traje perfeito para o seu grande dia.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por público">
              {GENDER_FILTERS.map((filter) => (
                <button
                  key={filter.label}
                  onClick={() => setGender(filter.value)}
                  aria-pressed={gender === filter.value}
                  className={`px-5 py-2.5 rounded-full text-sm font-semibold border-2 transition-all ${
                    gender === filter.value
                      ? 'bg-madriGold text-white border-madriGold'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-madriGold hover:text-madriGold'
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>

            {collections.length > 0 && (
              <div className="flex items-center gap-2">
                <label htmlFor="collection-filter" className="text-sm font-medium text-gray-600 whitespace-nowrap">
                  Coleção:
                </label>
                <select
                  id="collection-filter"
                  value={collectionId}
                  onChange={(e) => setCollectionId(e.target.value)}
                  className="px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-700 outline-none focus:ring-2 focus:ring-madriGold/40 focus:border-madriGold"
                >
                  <option value="">Todas as coleções</option>
                  {collections.map((collection) => (
                    <option key={collection.id} value={collection.id}>
                      {collection.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {error && (
            <div className="mx-auto max-w-lg rounded-lg bg-red-50 p-4 text-center text-red-600 border border-red-100 mb-8">
              {error}
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="flex flex-col overflow-hidden rounded-xl bg-white shadow-md border border-gray-100 animate-pulse">
                  <div className="aspect-[3/4] w-full bg-gray-200" />
                  <div className="p-5 space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                    <div className="h-6 bg-gray-200 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 && !error ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">Nenhum produto encontrado para os filtros selecionados.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
