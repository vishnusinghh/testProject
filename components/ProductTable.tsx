'use client';

import { Product, ProductStatus, UserRole } from '@/lib/types';
import { canEdit, canChangeStatus, isAdmin } from '@/lib/auth';

interface ProductTableProps {
  products: Product[];
  userRole: UserRole | null;
  onEdit: (id: string) => void;
  onView: (id: string) => void;
  onStatusChange: (id: string, status: ProductStatus) => void;
  onDelete: (id: string) => void;
}

const statusColors = {
  draft: 'bg-yellow-100 text-yellow-800',
  published: 'bg-green-100 text-green-800',
  archived: 'bg-gray-100 text-gray-800',
};

export default function ProductTable({
  products,
  userRole,
  onEdit,
  onView,
  onStatusChange,
  onDelete,
}: ProductTableProps) {
  const canUserEdit = canEdit(userRole);
  const canUserChangeStatus = canChangeStatus(userRole);
  const canUserDelete = isAdmin(userRole);

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
        No products found
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-900 rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Category
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Version
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
            {products.map((product) => (
              <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{product.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500 dark:text-gray-300">{product.category}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 dark:text-gray-100">
                    {product.currency} {product.price.toFixed(2)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500 dark:text-gray-300">{product.sku}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[product.status]} dark:bg-gray-800 dark:text-gray-200`}>
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500 dark:text-gray-300">v{product.version}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <button
                    onClick={() => onView(product.id)}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    View
                  </button>
                  {canUserEdit && product.status !== 'archived' && (
                    <button
                      onClick={() => onEdit(product.id)}
                      className="text-indigo-600 hover:text-indigo-900"
                    >
                      Edit
                    </button>
                  )}
                  {canUserChangeStatus && (
                    <>
                      {product.status === 'draft' && (
                        <button
                          onClick={() => onStatusChange(product.id, 'published')}
                          className="text-green-600 hover:text-green-900"
                        >
                          Publish
                        </button>
                      )}
                      {product.status === 'published' && (
                        <button
                          onClick={() => onStatusChange(product.id, 'archived')}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          Archive
                        </button>
                      )}
                    </>
                  )}
                  {canUserDelete && (
                    <button
                      onClick={() => {
                        if (!confirm('Are you sure you want to delete this product?')) return;
                        onDelete(product.id);
                      }}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
