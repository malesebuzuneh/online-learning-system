'use client';

import { useState } from 'react';
import { uploadAssignment } from '@/services/api';

interface AssignmentUploaderProps {
  assignmentId: number;
  onSuccess?: () => void;
}

export default function AssignmentUploader({ assignmentId, onSuccess }: AssignmentUploaderProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('assignment_id', assignmentId.toString());
      formData.append('file', file);

      await uploadAssignment(formData);
      alert('Assignment submitted successfully!');
      setFile(null);
      onSuccess?.();
    } catch (error) {
      alert('Failed to submit assignment');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-4">Submit Assignment</h3>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 mb-2">Upload File</label>
          <input
            type="file"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:bg-gray-400"
        >
          {uploading ? 'Uploading...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
