import { useState, useEffect } from 'react';
import apiService from '../../services/api';

const TestGrid = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // 🔄 Fetch test configuration payload records from backend on mount
  useEffect(() => {
    const fetchTests = async () => {
      try {
        setLoading(true);
        // Swap this endpoint path with your actual Spring Boot GET mapping if available
        const response = await apiService.get('/insight/api/v1/test/list');
        setTests(response.data);
      } catch (err) {
        console.error('Failed to load grid matrix entries:', err);
        setError('Could not connect to service engine. Displaying runtime mock data configurations.');
        
        // 🧪 Fallback Mock Data matching your exact schema layout matrix
        setTests([
          { id: 1, name: "Senior Frontend Evaluation", testType: "Technical Assessment", categories: ["Engineering"], skills: ["React", "JavaScript"], noOfQuestions: 30, date: "2026-08-25T10:00:00" },
          { id: 2, name: "Cloud Architect Validation", testType: "Infrastructure Assessment", categories: ["DevOps"], skills: ["AWS", "Docker"], noOfQuestions: 50, date: "2026-09-01T14:30:00" },
          { id: 3, name: "QA Automation Matrix", testType: "Technical Assessment", categories: ["Quality Assurance"], skills: ["Selenium", "Java"], noOfQuestions: 25, date: "2026-08-28T09:00:00" }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  // 🔍 Filter items dynamically by name or type row records
  const filteredTests = tests.filter(test => 
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper function to extract and read human-friendly string formats from LocalDateTime strings
  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    const dateObj = new Date(isoString.split('T')[0] + ' ' + (isoString.split('T')[1] || '00:00'));
    return dateObj.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div style={styles.gridContainer}>
      <div style={styles.gridHeaderRow}>
        <div>
          <h3 style={styles.gridTitle}>Active Test Matrices</h3>
          <p style={styles.gridSubtitle}>A unified grid log overviewing currently cataloged assessment engine states.</p>
        </div>
        {/* Dynamic Search Input Bar */}
        <input 
          type="text" 
          placeholder="Filter by name or test type..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchBar}
        />
      </div>

      {error && <div style={styles.inlineWarning}>{error}</div>}

      {loading ? (
        <div style={styles.loadingBox}>Synchronizing layout pipelines...</div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>Test Configuration Identifier Name</th>
                <th style={styles.th}>Classification Type</th>
                <th style={styles.th}>Primary Tags</th>
                <th style={styles.th}>Target Competency</th>
                <th style={styles.th}>Metrics</th>
                <th style={styles.th}>Scheduled Target Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.length === 0 ? (
                <tr>
                  <td colSpan="6" style={styles.emptyCell}>No active tracking configurations found matching current criteria parameters.</td>
                </tr>
              ) : (
                filteredTests.map((test, index) => (
                  <tr key={test.id || index} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                    <td style={{ ...styles.td, ...styles.boldText }}>{test.name}</td>
                    <td style={styles.td}><span style={styles.typeTag}>{test.testType || 'General'}</span></td>
                    <td style={styles.td}>{test.categories?.join(', ') || 'Unassigned'}</td>
                    <td style={styles.td}>{test.skills?.join(', ') || 'Unassigned'}</td>
                    <td style={styles.td}>{test.noOfQuestions ? `${test.noOfQuestions} Qs` : 'N/A'}</td>
                    <td style={styles.td}>{formatDateTime(test.date)}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// 💡 CSS-in-JS Component Framework Layout Definitions
const styles = {
  gridContainer: {
    width: '100%',
    maxWidth: '1140px',
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
    padding: '30px',
    boxSizing: 'border-box',
    margin: '30px auto',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  gridHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '24px',
  },
  gridTitle: {
    fontSize: '20px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 6px 0',
  },
  gridSubtitle: {
    fontSize: '13px',
    color: '#64748b',
    margin: '0',
  },
  searchBar: {
    padding: '10px 16px',
    fontSize: '14px',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
    width: '100%',
    maxWidth: '320px',
    outline: 'none',
    boxSizing: 'border-box',
  },
  tableWrapper: {
    overflowX: 'auto',
    borderRadius: '8px',
    border: '1px solid #e2e8f0',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
    fontSize: '14px',
  },
  thRow: {
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
  },
  th: {
    padding: '14px 16px',
    fontWeight: '600',
    color: '#475569',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '14px 16px',
    color: '#334155',
    borderBottom: '1px solid #f1f5f9',
  },
  boldText: {
    fontWeight: '500',
    color: '#0f172a',
  },
  trEven: {
    backgroundColor: '#ffffff',
  },
  trOdd: {
    backgroundColor: '#fdfdfd',
  },
  typeTag: {
    backgroundColor: '#eff6ff',
    color: '#1d4ed8',
    padding: '3px 8px',
    borderRadius: '6px',
    fontSize: '12px',
    fontWeight: '500',
  },
  loadingBox: {
    padding: '40px',
    textAlign: 'center',
    color: '#64748b',
    fontWeight: '500',
  },
  emptyCell: {
    padding: '40px',
    textAlign: 'center',
    color: '#94a3b8',
  },
  inlineWarning: {
    backgroundColor: '#fffbeb',
    border: '1px solid #fef3c7',
    color: '#b45309',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '20px',
    fontWeight: '500',
  }
};

export default TestGrid;
