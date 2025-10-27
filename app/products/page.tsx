'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ProductFilters from '@/components/ProductFilters';
import ProductTable from '@/components/ProductTable';
import Pagination from '@/components/Pagination';
import { Product, ProductStatus } from '@/lib/types';
import { getProducts, changeProductStatus, deleteProduct } from '@/lib/api';
import { isAuthenticated, getUserRole, canEdit } from '@/lib/auth';

export default function ProductsPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const pageSize = 10;

  useEffect(() => {
    if (!isAuthenticated()) {
      router.push('/login');
      return;
    }
  }, [router]);

  useEffect(() => {
    loadProducts();
  }, [search, category, status, currentPage]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const response = await getProducts({
        search: search || undefined,
        category: category || undefined,
        status: status as ProductStatus || undefined,
        page: currentPage,
        pageSize,
      });
      setProducts(response.data);
      setTotalPages(response.totalPages);
      setTotal(response.total);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: ProductStatus) => {
    try {
      await changeProductStatus(id, newStatus);
      await loadProducts();
    } catch (error) {
      console.error('Failed to change status:', error);
      alert('Failed to change product status');
    }
  };

  const handleView = (id: string) => {
    router.push(`/products/${id}`);
  };

  const handleEdit = (id: string) => {
    router.push(`/products/${id}/edit`);
  };

  const handleCreate = () => {
    router.push('/products/new');
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      console.error('Failed to delete product:', error);
      alert('Failed to delete product');
    }
  };

  const userRole = getUserRole();
  const canUserEdit = canEdit(userRole);

  if (!isAuthenticated()) {
    return null;
  }

  return (
  <div className="min-h-screen bg-gray-50 dark:bg-gray-900 dark:text-gray-100">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Products</h2>
            <p className="text-gray-600 mt-1">
              {total} product{total !== 1 ? 's' : ''} found
            </p>
          </div>
          {canUserEdit && (
            <button
              onClick={handleCreate}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition duration-200"
            >
              + Create Product
            </button>
          )}
        </div>

        <ProductFilters
          search={search}
          category={category}
          status={status}
          onSearchChange={(value) => {
            setSearch(value);
            setCurrentPage(1);
          }}
          onCategoryChange={(value) => {
            setCategory(value);
            setCurrentPage(1);
          }}
          onStatusChange={(value) => {
            setStatus(value);
            setCurrentPage(1);
          }}
        />

        {loading ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-gray-600">Loading products...</div>
          </div>
        ) : (
          <>
            <ProductTable
              products={products}
              userRole={userRole}
              onEdit={handleEdit}
              onView={handleView}
              onStatusChange={handleStatusChange}
              onDelete={handleDelete}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>
    </div>
  );
}
