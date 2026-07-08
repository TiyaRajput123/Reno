import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';
import Button from './Button';

/**
 * Reusable form component for creating and editing notices.
 * Handles both create (POST) and update (PUT) operations.
 * Includes client-side validation and image URL preview.
 */
export default function NoticeForm({ initialData = null, isEditing = false }) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    body: '',
    category: 'General',
    priority: 'Normal',
    publishDate: new Date().toISOString().split('T')[0],
    image: '',
  });

  // Pre-fill form with existing data for edit mode
  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        body: initialData.body || '',
        category: initialData.category || 'General',
        priority: initialData.priority || 'Normal',
        publishDate: initialData.publishDate
          ? new Date(initialData.publishDate).toISOString().split('T')[0]
          : new Date().toISOString().split('T')[0],
        image: initialData.image || '',
      });
      if (initialData.image) {
        setImagePreview(initialData.image);
      }
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }

    // Update image preview
    if (name === 'image') {
      setImagePreview(value);
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.body.trim()) newErrors.body = 'Body is required';
    if (!formData.publishDate) newErrors.publishDate = 'Publish date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const url = isEditing ? `/api/notices/${initialData.id}` : '/api/notices';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
        }
        toast.error(data.error || 'Something went wrong');
        return;
      }

      toast.success(isEditing ? 'Notice updated successfully!' : 'Notice created successfully!');
      router.push('/');
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass = "w-full px-4 py-3 rounded-xl border bg-slate-950/60 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:bg-slate-950 transition-all duration-300";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Title */}
      <div>
        <label htmlFor="title" className="block text-sm font-semibold text-slate-350 mb-2">
          Title <span className="text-rose-500">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="e.g. Annual Sports Meet 2026"
          className={`${inputBaseClass} ${
            errors.title
              ? 'border-rose-500/40 focus:ring-rose-500/40 focus:border-rose-500'
              : 'border-slate-800 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700'
          }`}
        />
        {errors.title && <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errors.title}
        </p>}
      </div>

      {/* Body */}
      <div>
        <label htmlFor="body" className="block text-sm font-semibold text-slate-350 mb-2">
          Body <span className="text-rose-500">*</span>
        </label>
        <textarea
          id="body"
          name="body"
          value={formData.body}
          onChange={handleChange}
          placeholder="Provide detailed description of the notice..."
          rows={6}
          className={`${inputBaseClass} resize-y ${
            errors.body
              ? 'border-rose-500/40 focus:ring-rose-500/40 focus:border-rose-500'
              : 'border-slate-800 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700'
          }`}
        />
        {errors.body && <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errors.body}
        </p>}
      </div>

      {/* Category and Priority Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category */}
        <div>
          <label htmlFor="category" className="block text-sm font-semibold text-slate-350 mb-2">
            Category
          </label>
          <div className="relative">
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-950/60 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700 transition-all duration-300 cursor-pointer appearance-none"
            >
              <option value="General">General</option>
              <option value="Exam">Exam</option>
              <option value="Event">Event</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Priority */}
        <div>
          <label htmlFor="priority" className="block text-sm font-semibold text-slate-350 mb-2">
            Priority
          </label>
          <div className="relative">
            <select
              id="priority"
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl border border-slate-800 bg-slate-950/60 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700 transition-all duration-300 cursor-pointer appearance-none"
            >
              <option value="Normal">Normal</option>
              <option value="Urgent">Urgent</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Publish Date */}
      <div>
        <label htmlFor="publishDate" className="block text-sm font-semibold text-slate-350 mb-2">
          Publish Date <span className="text-rose-500">*</span>
        </label>
        <input
          type="date"
          id="publishDate"
          name="publishDate"
          value={formData.publishDate}
          onChange={handleChange}
          className={`${inputBaseClass} border-slate-800 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700 [color-scheme:dark]`}
        />
        {errors.publishDate && <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errors.publishDate}
        </p>}
      </div>

      {/* Image URL */}
      <div>
        <label htmlFor="image" className="block text-sm font-semibold text-slate-350 mb-2">
          Image URL <span className="text-slate-500 font-normal">(Optional)</span>
        </label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4"
          className={`${inputBaseClass} border-slate-800 focus:ring-indigo-500/40 focus:border-indigo-500 hover:border-slate-700`}
        />
        {errors.image && <p className="mt-2 text-xs text-rose-400 font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          {errors.image}
        </p>}

        {/* Image Preview */}
        {imagePreview && (
          <div className="mt-4 relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950/60 p-2">
            <div className="text-xs text-slate-500 font-semibold mb-2 px-1">Image Preview:</div>
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-48 object-cover rounded-xl"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="hidden items-center justify-center h-48 bg-slate-900/40 border border-dashed border-slate-800 text-slate-500 text-sm rounded-xl">
              Unable to load image URL preview
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        <Button type="submit" variant="primary" size="lg" className="flex-1" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              {isEditing ? 'Updating...' : 'Creating...'}
            </>
          ) : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              {isEditing ? 'Update Notice' : 'Create Notice'}
            </>
          )}
        </Button>
        <Button
          type="button"
          variant="secondary"
          size="lg"
          className="flex-1"
          onClick={() => router.push('/')}
          disabled={isSubmitting}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}
