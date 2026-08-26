import { useState, useEffect } from 'react';
import apiService from '../../services/api';
import { Link } from 'react-router'; // matching your react-router version in App.jsx


const TestGrid = () => {
  const [tests, setTests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  // 🔄 Fetch test configuration records from your Java backend on mount
  useEffect(() => {
    const fetchTests = async () => {
      try {
        setLoading(true);
        const response = await apiService.get('/test/list');
        setTests(response.data);
      } catch (err) {
        console.error('Failed to load grid matrix entries:', err);
        setError('Could not connect to service. Displaying live mock data simulation.');
        
        // 🧪 Fallback Mock Data matching your exact 11-field schema structure
        setTests([
          {
            name: "Senior Frontend Evaluation",
            testType: "Technical Assessment",
            categories: ["Engineering", "Product"],
            subCategories: ["Frontend", "UI Dev"],
            skills: ["React", "JavaScript", "TypeScript"],
            subSkills: ["Hooks", "State Management", "Vite"],
            priorities: ["High"],
            levels: ["Expert"],
            noOfQuestions: "30",
            date: "2026-08-25T10:00:00",
            comments: "Requires strict anti-cheat monitoring tools enabled."
          },
          {
            name: "DevOps Infrastructure Check",
            testType: "Automation Matrix",
            categories: ["Cloud Infrastructure"],
            subCategories: ["CI/CD Platforms"],
            skills: ["Docker", "Kubernetes", "AWS"],
            subSkills: ["EKS", "Actions", "Terraform"],
            priorities: ["Medium"],
            levels: ["Intermediate", "Advanced"],
            noOfQuestions: "45",
            date: "2026-09-02T15:30:00",
            comments: "Includes architectural topology questions."
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchTests();
  }, []);

  // 🔍 Interactive client-side filtering matching search terms across primary fields
  const filteredTests = tests.filter(test => 
    test.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    test.testType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper function to safely parse your LocalDateTime strings cleanly
  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const [datePart] = isoString.split('T');
      return datePart; // Returns cleaner YYYY-MM-DD format
    } catch {
      return isoString;
    }
  };

  // Helper structure to convert array entries into inline styled tag badges
  const renderBadges = (arrayData, themeStyle) => {
    if (!arrayData || arrayData.length === 0) return <span style={styles.emptyDash}>—</span>;
    return (
      <div style={styles.badgeWrapper}>
        {arrayData.map((item, idx) => (
          <span key={idx} style={{ ...styles.baseBadge, ...themeStyle }}>{item}</span>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div style={styles.gridHeaderRow}>
        <div>
          <h3 style={styles.gridTitle}>Configuration Registry Grid</h3>
          <p style={styles.gridSubtitle}>Reviewing complete profile arrays mapped directly to your backend search requests.</p>
        </div>
        <input 
          type="text" 
          placeholder="Search profiles by name or type..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchBar}
        />
      </div>

      {error && <div style={styles.inlineWarning}>{error}</div>}

      {loading ? (
        <div style={styles.loadingBox}>Synchronizing data grid logs...</div>
      ) : (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>Test Metadata (Name & Type)</th>
                <th style={styles.th}>Categories & Sub-Categories</th>
                <th style={styles.th}>Target Competency (Skills)</th>
                <th style={styles.th}>Priorities & Levels</th>
                <th style={styles.th}>Questions</th>
                <th style={styles.th}>Scheduled</th>
                <th style={styles.th}>Comments</th>
              </tr>
            </thead>
            <tbody>
              {filteredTests.length === 0 ? (
                <tr>
                  <td colSpan="7" style={styles.emptyCell}>No registered configuration matrix models found matching your search.</td>
                </tr>
              ) : (
                filteredTests.map((test, index) => (
                  <tr key={index} style={index % 2 === 0 ? styles.trEven : styles.trOdd}>
                    {/* Primary Meta Fields Column */}
                    <td style={styles.td}>
                      <div style={styles.boldText}>
                                          <Link 
                        to={`/test-view/${test.id || index}`} 
                        style={styles.testLink}
                      >
                        {test.name}
                      </Link>
                      </div>
                      <div style={styles.subText}>{test.testType || 'General Type'}</div>
                    </td>
                    
                    {/* Categories Column */}
                    <td style={styles.td}>
                      {renderBadges(test.categories, styles.categoryBadge)}
                      <div style={{ marginTop: '4px' }}>
                        {renderBadges(test.subCategories, styles.subCategoryBadge)}
                      </div>
                    </td>
                    
                    {/* Skills Column */}
                    <td style={styles.td}>
                      {renderBadges(test.skills, styles.skillBadge)}
                      <div style={{ marginTop: '4px' }}>
                        {renderBadges(test.subSkills, styles.subSkillBadge)}
                      </div>
                    </td>
                    
                    {/* Controls/Parameters Column */}
                    <td style={styles.td}>
                      {renderBadges(test.priorities, styles.priorityBadge)}
                      <div style={{ marginTop: '4px' }}>
                        {renderBadges(test.levels, styles.levelBadge)}
                      </div>
                    </td>
                    
                    {/* Questions Column */}
                    <td style={{ ...styles.td, ...styles.boldText }}>
                      {test.noOfQuestions ? `${test.noOfQuestions} Qs` : 'N/A'}
                    </td>
                    
                    {/* Date Column */}
                    <td style={{ ...styles.td, fontSize: '13px', color: '#475569' }}>
                      {formatDateTime(test.date)}
                    </td>
                    
                    {/* Long Text Comments Column */}
                    <td style={{ ...styles.td, ...styles.commentCell }}>
                      {test.comments || <span style={styles.emptyDash}>No notes provided</span>}
                    </td>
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

// 🎨 Color-Coded Component Design Matrix Theme
const styles = {
  gridContainer: {
    width: '100%',
    maxWidth: '1280px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
    padding: '24px',
    boxSizing: 'border-box',
    margin: '24px auto',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  gridHeaderRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '16px',
    marginBottom: '20px',
  },
  gridTitle: {
    fontSize: '18px',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 4px 0',
  },
  gridSubtitle: {
    fontSize: '13px',
    color: '#64748b',
    margin: '0',
  },
  searchBar: {
    padding: '8px 14px',
    fontSize: '14px',
    borderRadius: '6px',
    border: '1px solid #cbd5e1',
    width: '100%',
    maxWidth: '280px',
    outline: 'none',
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
    fontSize: '13px',
  },
  thRow: {
    backgroundColor: '#f8fafc',
    borderBottom: '1px solid #e2e8f0',
  },
  th: {
    padding: '12px 14px',
    fontWeight: '600',
    color: '#475569',
    whiteSpace: 'nowrap',
  },
  td: {
    padding: '12px 14px',
    verticalAlign: 'top',
    borderBottom: '1px solid #f1f5f9',
  },
  boldText: {
    fontWeight: '600',
    color: '#0f172a',
  },
  subText: {
    fontSize: '12px',
    color: '#64748b',
    marginTop: '2px',
  },
  trEven: { backgroundColor: '#ffffff' },
  trOdd: { backgroundColor: '#fafafa' },
  badgeWrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '4px',
  },
  baseBadge: {
    padding: '2px 6px',
    borderRadius: '4px',
    fontSize: '11px',
    fontWeight: '500',
    display: 'inline-block',
  },
  // Color codes matching distinct properties
  categoryBadge: { backgroundColor: '#eff6ff', color: '#1e40af' },
  subCategoryBadge: { backgroundColor: '#f0fdf4', color: '#166534' },
  skillBadge: { backgroundColor: '#faf5ff', color: '#6b21a8' },
  subSkillBadge: { backgroundColor: '#fff7ed', color: '#9a3412' },
  priorityBadge: { backgroundColor: '#fef2f2', color: '#991b1b' },
  levelBadge: { backgroundColor: '#f1f5f9', color: '#334155' },
  emptyDash: { color: '#94a3b8' },
  commentCell: {
    maxWidth: '200px',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    color: '#64748b',
    fontSize: '12px',
  },
  loadingBox: { padding: '30px', textAlign: 'center', color: '#64748b' },
  emptyCell: { padding: '30px', textAlign: 'center', color: '#94a3b8' },
  inlineWarning: {
    backgroundColor: '#fffbeb',
    color: '#b45309',
    padding: '8px 12px',
borderRadius: '6px',fontSize: '12px',marginBottom: '16px',}};export default TestGrid;