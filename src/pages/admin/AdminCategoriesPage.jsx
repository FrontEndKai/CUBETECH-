import React, { useState } from 'react';
import { Plus, Edit, Trash2, X, FolderTree, AlertCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import ConfirmationModal from '../../components/ConfirmationModal';

const AdminCategoriesPage = () => {
  const { categories, products, addCategory, updateCategory, deleteCategory } = useStore();
  const { showToast } = useToast();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  // Warning Alert Modal State
  const [warningMessage, setWarningMessage] = useState(null);

  // Delete confirmation
  const [deletingCategoryId, setDeletingCategoryId] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
  });

  const [formErrors, setFormErrors] = useState({});

  const handleOpenAddModal = () => {
    setEditingCategory(null);
    setFormData({ name: '', description: '' });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (cat) => {
    setEditingCategory(cat);
    setFormData({ name: cat.name, description: cat.description || '' });
    setFormErrors({});
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setFormErrors({ name: 'Category Name is required.' });
      return;
    }

    if (editingCategory) {
      updateCategory(editingCategory.id, formData);
      showToast(`Category "${formData.name}" updated successfully.`, 'success');
    } else {
      addCategory(formData);
      showToast(`Category "${formData.name}" added successfully.`, 'success');
    }

    setIsModalOpen(false);
  };

  const handleDeleteAttempt = (categoryId) => {
    const res = deleteCategory(categoryId);
    if (!res.success) {
      setWarningMessage(res.message);
    } else {
      showToast(res.message, 'success');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 700 }}>Categories ({categories.length})</h2>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Manage store product classification taxonomy</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAddModal}>
          <Plus size={18} /> Add Category
        </button>
      </div>

      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th>Category Name</th>
              <th>Description</th>
              <th>Assigned Products</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {categories.map((category) => {
              const assignedCount = products.filter(
                (p) => p.category.toLowerCase() === category.name.toLowerCase()
              ).length;

              return (
                <tr key={category.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <FolderTree size={18} style={{ color: 'var(--color-primary)' }} />
                      <strong style={{ fontSize: '0.95rem' }}>{category.name}</strong>
                    </div>
                  </td>
                  <td style={{ color: 'var(--color-text-muted)' }}>
                    {category.description || 'No description provided.'}
                  </td>
                  <td>
                    <span className="badge badge-active">
                      {assignedCount} product{assignedCount !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        onClick={() => handleOpenEditModal(category)}
                      >
                        <Edit size={15} /> Edit
                      </button>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteAttempt(category.id)}
                      >
                        <Trash2 size={15} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Category Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} style={{ color: 'var(--color-text-light)' }}>
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Category Name *</label>
                  <input
                    type="text"
                    className={`form-control ${formErrors.name ? 'is-invalid' : ''}`}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Smart Wearables"
                  />
                  {formErrors.name && <div className="invalid-feedback">{formErrors.name}</div>}
                </div>

                <div className="form-group">
                  <label className="form-label">Description</label>
                  <textarea
                    rows={3}
                    className="form-control"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Short summary of products under this category..."
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingCategory ? 'Save Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category Deletion Warning Modal */}
      {warningMessage && (
        <div className="modal-overlay" onClick={() => setWarningMessage(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <AlertCircle size={22} style={{ color: 'var(--color-danger)' }} />
                <h3 className="modal-title">Category Cannot Be Deleted</h3>
              </div>
              <button onClick={() => setWarningMessage(null)} style={{ color: 'var(--color-text-light)' }}>
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <p style={{ color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
                {warningMessage}
              </p>
            </div>

            <div className="modal-footer">
              <button className="btn btn-primary" onClick={() => setWarningMessage(null)}>
                Understood
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategoriesPage;
