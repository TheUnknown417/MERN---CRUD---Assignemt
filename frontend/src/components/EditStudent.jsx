import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Pencil, User, Mail, Calendar, BookOpen, ArrowLeft, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api';

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    age: '',
    course: '',
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const { data } = await api.get(`/students/${id}`);
        setForm({
          name: data.name,
          email: data.email,
          age: data.age.toString(),
          course: data.course,
        });
      } catch (err) {
        const errorMsg = err.response?.data?.message || 'Failed to load student';
        toast.error(errorMsg);
        navigate('/');
      } finally {
        setLoading(false);
      }
    };

    fetchStudent();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!form.age) newErrors.age = 'Age is required';
    else if (Number(form.age) < 1 || Number(form.age) > 150) {
      newErrors.age = 'Age must be between 1 and 150';
    }
    if (!form.course.trim()) newErrors.course = 'Course is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setSaving(true);
    try {
      await api.put(`/students/${id}`, { ...form, age: Number(form.age) });
      toast.success('Student updated successfully!');
      navigate('/');
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Failed to update student';
      toast.error(errorMsg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="text-indigo-600 animate-spin" size={48} />
          <p className="text-slate-600">Loading student data...</p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-md mx-auto"
    >
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4 transition-colors"
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back to Students</span>
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
            <Pencil className="text-indigo-600" size={24} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">Edit Student</h1>
            <p className="text-slate-500 text-sm">Update student information</p>
          </div>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <User size={16} className="text-slate-400" />
              Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus-ring transition-colors ${
                errors.name
                  ? 'border-red-300 bg-red-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
              placeholder="Enter student name"
            />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
          </div>

          {/* Email Field */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <Mail size={16} className="text-slate-400" />
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus-ring transition-colors ${
                errors.email
                  ? 'border-red-300 bg-red-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
              placeholder="student@example.com"
            />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
          </div>

          {/* Age Field */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <Calendar size={16} className="text-slate-400" />
              Age
            </label>
            <input
              type="number"
              name="age"
              value={form.age}
              onChange={handleChange}
              min="1"
              max="150"
              className={`w-full px-4 py-3 border rounded-lg focus-ring transition-colors ${
                errors.age
                  ? 'border-red-300 bg-red-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
              placeholder="Enter age"
            />
            {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
          </div>

          {/* Course Field */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-2">
              <BookOpen size={16} className="text-slate-400" />
              Course
            </label>
            <input
              type="text"
              name="course"
              value={form.course}
              onChange={handleChange}
              className={`w-full px-4 py-3 border rounded-lg focus-ring transition-colors ${
                errors.course
                  ? 'border-red-300 bg-red-50'
                  : 'border-slate-300 bg-white hover:border-slate-400'
              }`}
              placeholder="Enter course name"
            />
            {errors.course && <p className="mt-1 text-sm text-red-600">{errors.course}</p>}
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="flex-1 px-4 py-3 text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg font-medium transition-colors active:scale-95"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="flex-1 px-4 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {saving ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span>Updating...</span>
                </>
              ) : (
                <>
                  <Pencil size={18} />
                  <span>Update Student</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
};

export default EditStudent;


