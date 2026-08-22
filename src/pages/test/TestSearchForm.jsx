import React, { useState } from 'react';
import axios from 'axios';

const TestSearchForm = () => {
  // Initialize state matching the backend MyTestSearchRequest object structure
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

  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handles standard text, number, and date changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value === '' ? '' : name === 'noOfQuestions' ? parseInt(value, 10) : value
    });
  };

  // Converts comma-separated input values into clean, trimmed string arrays
  const handleArrayChange = (e) => {
    const { name, value } = e.target;
    const arrayValues = value.split(',').map(item => item.trim()).filter(item => item !== '');
    setFormData({
      ...formData,
      [name]: arrayValues
    });
  };

  // Submit Handler
  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Format the date parameter cleanly into standard LocalDateTime format (ISO-8601) if present
    const payload = {
      ...formData,
      date: formData.date ? new Date(formData.date).toISOString().split('.')[0] : null,
      noOfQuestions: formData.noOfQuestions ? Number(formData.noOfQuestions) : null
    };

    try {
      // Replace URL with your exact Spring Boot endpoint mapping
      const response = await axios.post('http://localhost:8080/api/tests/search', payload);
      setSearchResults(response.data);
    } catch (err) {
      console.error("Search API Error:", err);
      setError('Failed to fetch search results. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '20px auto', padding: '20px', fontFamily: 'Arial' }}>
      <h2>Test Filter Engine</h2>
      
      <form onSubmit={handleSearchSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        {/* Row 1: Text Filters */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="text" name="name" placeholder="Search by name..." 
            value={formData.name} onChange={handleInputChange} style={inputStyle} 
          />
          <input 
            type="text" name="testType" placeholder="Test Type (e.g. MCQ)" 
            value={formData.testType} onChange={handleInputChange} style={inputStyle} 
          />
        </div>

        {/* Row 2: List Configurations (Comma Separated) */}
        <div>
          <label style={labelStyle}>Categories (comma-separated)</label>
          <input 
            type="text" name="categories" placeholder="Java, Python, Cloud" 
            onChange={handleArrayChange} style={inputStyle} 
          />
        </div>

        <div>
          <label style={labelStyle}>Skills (comma-separated)</label>
          <input 
            type="text" name="skills" placeholder="Backend, Frontend, Devops" 
            onChange={handleArrayChange} style={inputStyle} 
          />
        </div>

        <div>
          <label style={labelStyle}>Priorities & Difficulty Levels (comma-separated)</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input 
              type="text" name="priorities" placeholder="HIGH, MEDIUM" 
              onChange={handleArrayChange} style={inputStyle} 
            />
            <input 
              type="text" name="levels" placeholder="EASY, HARD" 
              onChange={handleArrayChange} style={inputStyle} 
            />
          </div>
        </div>

        {/* Row 3: Quantitative & Dates */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <input 
            type="number" name="noOfQuestions" placeholder="No. of Questions" 
            value={formData.noOfQuestions} onChange={handleInputChange} style={inputStyle} 
          />
          <input 
            type="datetime-local" name="date" 
            value={formData.date} onChange={handleInputChange} style={inputStyle} 
          />
        </div>

        <textarea 
          name="comments" placeholder="Additional comments search..." 
          value={formData.comments} onChange={handleInputChange} style={{ ...inputStyle, height: '60px' }} 
        />

        <button type="submit" disabled={loading} style={buttonStyle}>
          {loading ? 'Searching...' : 'Execute Query'}
        </button>
      </form>

      {error && <p style={{ color: 'red', marginTop: '15px' }}>{error}</p>}

      {/* Render Area for incoming Backend Data array */}
      <div style={{ marginTop: '30px' }}>
        <h3>Results ({searchResults.length})</h3>
        {searchResults.length === 0 ? (
          <p style={{ color: '#666' }}>No data matching search criteria.</p>
        ) : (
          <ul style={{ padding: 0 }}>
            {searchResults.map((test, index) => (
              <li key={test.id || index} style={itemStyle}>
                <strong>{test.name}</strong> - {test.testType} ({test.noOfQuestions} Qs)
                <p style={{ margin: '5px 0 0', fontSize: '14px', color: '#555' }}>{test.comments}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

// Inline minimal styles for demonstration layout
const inputStyle = { width: '100%', padding: '10px', boxSizing: 'border-box', border: '1px solid #ccc', borderRadius: '4px' };
const labelStyle = { display: 'block', marginBottom: '4px', fontSize: '12px', fontWeight: 'bold', color: '#555' };
const buttonStyle = { padding: '12px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' };
const itemStyle = { listStyleType: 'none', borderBottom: '1px solid #eee', padding: '12px 0' };

export default TestSearchForm;
