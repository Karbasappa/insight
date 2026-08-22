import { useState } from 'react';
import axios from 'axios';
import apiService from '../../services/api'; 

const CreateTest = () => {
  const [formData, setFormData] = useState({
    name: '',
    testType: '',
    categories: [],
    subCategories: [],
    skills: [],
    subSkills: [],
    priorities: [],
    levels: [],
    noOfQuestions: '',
    date: '',
    comments: ''
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' }); // 'success' or 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleArrayChange = (e) => {
    const { name, value } = e.target;
    const arrayValues = value.split(',').map(item => item.trim()).filter(item => item !== '');
    setFormData((prev) => ({ ...prev, [name]: arrayValues }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', text: '' });

    try {
      const response = await apiService.post('/test/save', formData);
      console.log('Response:', response.data);
      setStatus({ type: 'success', text: '🎉 Test configuration created successfully!' });
      // Reset form
      setFormData({
        name: '', testType: '', categories: [], subCategories: [],
        skills: [], subSkills: [], priorities: [], levels: [],
        noOfQuestions: '', date: '', comments: ''
      });
    } catch (error) {
      console.error('API Error:', error);
      setStatus({ type: 'error', text: '❌ Failed to save test configuration. Please check your network connection.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Create Test Configuration</h2>
          <p style={styles.subtitle}>Define parameters and properties for the assessment evaluation engine.</p>
        </div>

        {status.text && (
          <div style={{ ...styles.alert, ...(status.type === 'success' ? styles.alertSuccess : styles.alertError) }}>
            {status.text}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Section 1: Primary Meta Information */}
          <h3 style={styles.sectionTitle}>Primary Information</h3>
          <div style={styles.grid2Col}>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="name">Test Name</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="e.g., Senior Frontend Evaluation" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="testType">Test Type</label>
              <input type="text" id="testType" name="testType" value={formData.testType} onChange={handleChange} placeholder="e.g., Technical Assessment" style={styles.input} />
            </div>
          </div>

          {/* Section 2: Scoping Matrices */}
          <h3 style={styles.sectionTitle}>Classification & Tags <span style={styles.badge}>Comma Separated</span></h3>
          <div style={styles.grid2Col}>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="categories">Categories</label>
              <input type="text" id="categories" name="categories" value={formData.categories.join(', ')} onChange={handleArrayChange} placeholder="Engineering, Product" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="subCategories">Sub-Categories</label>
              <input type="text" id="subCategories" name="subCategories" value={formData.subCategories.join(', ')} onChange={handleArrayChange} placeholder="Frontend, Cloud" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="skills">Target Skills</label>
              <input type="text" id="skills" name="skills" value={formData.skills.join(', ')} onChange={handleArrayChange} placeholder="React, JavaScript, CSS" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="subSkills">Sub-Skills</label>
              <input type="text" id="subSkills" name="subSkills" value={formData.subSkills.join(', ')} onChange={handleArrayChange} placeholder="Hooks, State Management" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="priorities">Priorities</label>
              <input type="text" id="priorities" name="priorities" value={formData.priorities.join(', ')} onChange={handleArrayChange} placeholder="High, Urgent" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="levels">Complexity Levels</label>
              <input type="text" id="levels" name="levels" value={formData.levels.join(', ')} onChange={handleArrayChange} placeholder="Intermediate, Expert" style={styles.input} />
            </div>
          </div>

          {/* Section 3: Criteria & Schedules */}
          <h3 style={styles.sectionTitle}>Constraints & Scheduling</h3>
          <div style={styles.grid2Col}>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="noOfQuestions">Total Questions</label>
              <input type="number" id="noOfQuestions" name="noOfQuestions" min="1" value={formData.noOfQuestions} onChange={handleChange} placeholder="30" style={styles.input} />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label} htmlFor="date">Deployment Date</label>
              <input type="datetime-local" id="date" name="date" value={formData.date} onChange={handleChange} style={styles.input} />
            </div>
          </div>

          {/* Section 4: Textarea block */}
          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="comments">Additional Context / Comments</label>
            <textarea id="comments" name="comments" rows="3" value={formData.comments} onChange={handleChange} placeholder="Provide structural setup details or test window descriptions..." style={{ ...styles.input, ...styles.textarea }} />
          </div>

          <button type="submit" disabled={loading} style={{ ...styles.submitBtn, ...(loading ? styles.submitBtnDisabled : {}) }}>
            {loading ? 'Processing System Config...' : 'Deploy Test Matrix'}
          </button>
        </form>
      </div>
    </div>
  );
};

// 💡 Modern, Scannable Minimal Dashboard Theme Object
const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    padding: '40px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  card: {
    width: '100%',
    maxWidth: '720px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
    padding: '40px',
    boxSizing: 'border-box',
  },
  header: {
    borderBottom: '1px solid #f1f5f9',
    paddingBottom: '24px',
    marginBottom: '32px',
  },
  title: {
    fontSize: '24px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 8px 0',
  },
  subtitle: {
    fontSize: '14px',
    color: '#64748b',
    margin: '0',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    margin: '12px 0 4px 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  badge: {
    fontSize: '11px',
    backgroundColor: '#f1f5f9',
    color: '#64748b',
    padding: '2px 8px',
    borderRadius: '12px',
    textTransform: 'none',
    letterSpacing: 'normal',
  },
  grid2Col: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#334155',
  },
  input: {
    padding: '10px 14px',
    fontSize: '14px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#ffffff',
    color: '#0f172a',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  },
  textarea: {
    resize: 'vertical',
    minHeight: '80px',
  },
  alert: {
    padding: '14px 16px',
    borderRadius: '8px',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '24px',
  },
  alertSuccess: {
    backgroundColor: '#f0fdf4',
    color: '#16a34a',
    border: '1px solid #bbf7d0',
  },
  alertError: {
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    border: '1px solid #fecaca',
  },
  submitBtn: {
    marginTop: '12px',
    padding: '14px',
    fontSize: '15px',
    fontWeight: '600',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  submitBtnDisabled: {
    backgroundColor: '#93c5fd',
    cursor: 'not-allowed',
  },
};

export default CreateTest;
