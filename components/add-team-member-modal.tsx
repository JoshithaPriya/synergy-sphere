// components/add-team-member-modal.tsx

'use client'; // This is a Next.js App Router directive

import { useState } from 'react';
import { addTeamMember } from '@/lib/api'; // Make sure this path is correct

interface AddTeamMemberModalProps {
  onClose: () => void;
}

export default function AddTeamMemberModal({ onClose }: AddTeamMemberModalProps) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      await addTeamMember(email, role);
      console.log('Team member added successfully.');
      onClose(); // Close the modal on success
    } catch (err) {
      console.error('Failed to add team member:', err);
      setError('Failed to add team member. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>Add Team Member</h2>
          <button onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="boileague@company.com"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Role</label>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select role</option>
              <option value="admin">Admin</option>
              <option value="member">Member</option>
            </select>
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Sending Invitation...' : 'Send Invitation'}
          </button>
        </form>
      </div>
    </div>
  );
}