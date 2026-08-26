import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router';
import apiService from '../../services/api';

const TestDetailView = () => {
  // 🔑 This id variable comes from your route parameter configuration
  const { id } = useParams(); 
  const [testData, setTestData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTestDetails = async () => {
      try {
        setLoading(true);
        // 🔄 Requests the single test record from your active list endpoint
        const response = await apiService.get(`/test/list/${id}`);
        setTestData(response.data);
      } catch (err) {
        console.error('Failed to load profile record metadata:', err);
        setError('Displaying simulation schema from memory log routing cache.');
        
        // 🧪 Fallback Mock Data matching your exact schema layout structure
        setTestData({
          "mongoId": "6a8e5410d2507f0c2cb9ba8a",
          "testId": "6a8e5291d2507f0c2cb9ba89",
          "name": "test1",
          "testType": "practice",
          "category": "[Interview, Technical]",
          "subCategory": "[]",
          "skill": "[Java, SpringBoot]",
          "subSkill": "[Java, SpringBoot]",
          "noOfQuestions": 3,
          "priority": "[High, Low]",
          "level": "[]",
          "date": "2026-08-26T08:12:24.977",
          "comments": "test",
          "result": null,
          "marks": null,
          "isCompleted": false,
          "questions": [
            {
              "id": "4a262c06-f716-4487-a51f-e7b84efe5079",
              "questionId": 167,
              "questionName": "You have created end point and given to other team , they are complianing its slow, how would you resolve?",
              "isAnswered": false
            },
            {
              "id": "8d3f64a0-cdbd-4484-b5e0-53f3c9d708a3",
              "questionId": 27,
              "questionName": "Would You Return 20 Million Records?",
              "isAnswered": false
            },
            {
              "id": "1fc17e3b-0217-476f-aec8-c2d9106b11f5",
              "questionId": 155,
              "questionName": "Millions of fans are watching the same match.\nA wicket falls.\nEveryone expects the score to update almost instantly.\nSo how do apps handle that without overwhelming their servers?",
              "isAnswered": false
            }
          ]
        });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchTestDetails();
  }, [id]);

  // Cleanly parses bracketed strings like "[Java, SpringBoot]" or "[]" into actual JS arrays
  const parseStringifiedArray = (bracketedStr) => {
    if (!bracketedStr) return [];
    try {
      return bracketedStr
        .replace(/[\[\]]/g, '') 
        .split(',')
        .map(item => item.trim())
        .filter(item => item.length > 0);
    } catch {
      return [];
    }
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      return new Date(isoString).toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });
    } catch {
      return isoString;
    }
  };

  const renderSectionBadges = (label, rawStringData, badgeColor) => {
    const listItems = parseStringifiedArray(rawStringData);
    return (
      <div style={styles.detailRow}>
        <span style={styles.labelField}>{label}:</span>
        <div style={styles.badgeContainer}>
          {listItems.length === 0 ? (
            <span style={styles.emptyDash}>None provided</span>
          ) : (
            listItems.map((item, idx) => (
              <span key={idx} style={{ ...styles.badge, backgroundColor: badgeColor }}>
                {item}
              </span>
            ))
          )}
        </div>
      </div>
    );
  };

  const completeTest = async () => {
  try {
    setError(''); // Reset any existing errors before dispatching
    
    // 🔄 Send request with clean backticks syntax
    const response = await apiService.post(`/test/submit-test`, testData);
    
    if (response.status === 200) {
      setTestData({ ...testData, isCompleted: true });
      console.log('Test submitted and flagged as completed successfully.');
    } else {
      setError('Failed to mark test as completed.');
    }
  } catch (err) {
    console.error('Submission request failed:', err);
    setError(err.response?.data || 'An error occurred during submission.');
  }
};


  if (loading) return <div style={styles.messageBox}>Retrieving test schema configuration maps...</div>;
  if (!testData) return <div style={styles.messageBox}>No target registry records detected.</div>;

  return (
    <div style={styles.container}>
      {/* Navigation and Status Badge */}
      <div style={styles.header}>
        <Link to="/test-grid" style={styles.backButton}>← Return to Config Grid</Link>
        <span style={{ 
          ...styles.statusTag, 
          backgroundColor: testData.isCompleted ? '#dcfce7' : '#fef9c3',
          color: testData.isCompleted ? '#15803d' : '#854d0e'
        }}>
          {testData.isCompleted ? 'COMPLETED' : 'IN PROGRESS'}
          <button onClick={completeTest}>Complete Test</button>
        </span>
      </div>

      {error && <div style={styles.warningBanner}>{error}</div>}

      {/* Profile Overview Card */}
      <div style={styles.card}>
        <h1 style={styles.title}>{testData.name || 'Unnamed Configuration'}</h1>
        
        <div style={styles.idMetaContainer}>
          <span style={styles.subtitle}>Test ID: <code style={styles.code}>{testData.testId || 'N/A'}</code></span>
          <span style={styles.subtitle}>Mongo ID: <code style={styles.code}>{testData.mongoId || 'N/A'}</code></span>
        </div>
        
        <div style={styles.divider} />

        {/* Configuration Parameter Rows */}
        <div style={styles.gridInfoRows}>
          <div style={styles.detailRow}>
            <span style={styles.labelField}>Test Type:</span>
            <span style={{ ...styles.textValue, textTransform: 'capitalize' }}>
              {testData.testType || <span style={styles.emptyDash}>General</span>}
            </span>
          </div>

          <div style={styles.detailRow}>
            <span style={styles.labelField}>Total Pool Size:</span>
            <span style={styles.boldTextValue}>{testData.noOfQuestions || 0} Questions Loaded</span>
          </div>

          <div style={styles.detailRow}>
            <span style={styles.labelField}>Grading Matrix:</span>
            <span style={styles.textValue}>
              {testData.marks !== null ? `${testData.marks} Marks` : 'Ungraded'} 
              {testData.result && ` — ${testData.result}`}
            </span>
          </div>

          <div style={styles.detailRow}>
            <span style={styles.labelField}>Timestamp Logged:</span>
            <span style={styles.textValue}>{formatDateTime(testData.date)}</span>
          </div>

          {renderSectionBadges("Deployment Categories", testData.category, "#e0f2fe")}
          {renderSectionBadges("Sub-Class Fields", testData.subCategory, "#f3e8ff")}
          {renderSectionBadges("Core Domain Skillsets", testData.skill, "#dbeafe")}
          {renderSectionBadges("Sub-Skill Targets", testData.subSkill, "#e2e8f0")}
          {renderSectionBadges("Workflow Priorities", testData.priority, "#fee2e2")}
          {renderSectionBadges("Target Expertise Levels", testData.level, "#ffedd5")}

          <div style={styles.commentSection}>
            <span style={styles.labelField}>Engineering Logs & Notes:</span>
            <p style={styles.commentBox}>
              {testData.comments || "No explicit structural runtime parameters annotated by engineers."}
            </p>
          </div>
        </div>
      </div>
        {/* 🗂️ Clean Interview Question Registry Cards Section */}
<div style={styles.questionSection}>
  <h3 style={styles.sectionHeader}>Selected Interview Questions ({testData.questions?.length || 0})</h3>
  
  {!testData.questions || testData.questions.length === 0 ? (
    <div style={styles.noQuestionsBox}>No configured questions linked inside this entry.</div>
  ) : (
    <div style={styles.questionList}>
      {testData.questions.map((question, idx) => (
        <div key={question.id || idx} style={styles.modernQuestionCard}>
          
          {/* Top Row: Meta Tags */}
          <div style={styles.cardHeaderRow}>
            <span style={styles.qIdBadge}>Q-ID: {question.questionId}</span>
            <span style={styles.uuidText}>
              UUID: {question.id ? `${question.id.substring(0, 8)}...` : 'N/A'}
            </span>
          </div>

          {/* Middle Row: Question Core Text */}
          <h4 style={styles.modernQuestionText}>{question.questionName}</h4>

          {/* Bottom Row: Metrics, Slider Controller and Checkbox */}
          <div style={styles.cardActionFooter}>
            <span style={{ 
              ...styles.cardStatusLabel, 
              color: question.isAnswered ? '#166534' : '#ef4444' 
            }}>
              {question.isAnswered ? 'Completed' : 'Wrong'}
            </span>

            {/* Simulated Track Slider Indicator */}
            <div style={styles.sliderContainer}>
              <div style={styles.sliderLabel}>Selected: <span style={styles.sliderPercentage}>0%</span></div>
              <div style={styles.sliderTrackLine}>
                <div style={styles.sliderThumbButton} />
              </div>
            </div>

            {/* Checkbox Trigger Toggle Action */}
            <label style={styles.modernCheckboxLabel}>
              <input
                type="checkbox"
                checked={question.isAnswered || false}
                onChange={() => {
                  const updatedQuestions = testData.questions.map((q) =>
                    q.id === question.id ? { ...q, isAnswered: !q.isAnswered } : q
                  );
                  setTestData({ ...testData, questions: updatedQuestions });
                }}
                style={styles.modernCheckboxInput}
              />
              <span style={styles.modernCheckboxText}>Mark Answered</span>
            </label>
          </div>

        </div>
      ))}
    </div>
  )}
</div>

      
    </div>
  );
};

// 🎛️ Inline Scoped Styles Mapping
const styles = {
  container: { maxWidth: '850px', margin: '0 auto', padding: '24px', fontFamily: 'system-ui, sans-serif' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  backButton: { textDecoration: 'none', color: '#2563eb', fontWeight: '600', fontSize: '14px' },
  statusTag: { padding: '6px 14px', borderRadius: '30px', fontSize: '11px', fontWeight: '700', letterSpacing: '0.5px' },
  warningBanner: { padding: '12px', backgroundColor: '#fef3c7', color: '#d97706', borderRadius: '6px', marginBottom: '20px', fontSize: '13px' },
  card: { backgroundColor: '#ffffff', borderRadius: '12px', padding: '24px', border: '1px solid #e2e8f0', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
  title: { fontSize: '26px', color: '#0f172a', margin: '0 0 12px 0', fontWeight: '700' },
  idMetaContainer: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  subtitle: { fontSize: '13px', color: '#64748b' },
  code: { backgroundColor: '#f1f5f9', padding: '2px 6px', borderRadius: '4px', fontFamily: 'monospace', color: '#1e293b' },
  divider: { height: '1px', backgroundColor: '#e2e8f0', margin: '20px 0' },
  gridInfoRows: { display: 'flex', flexDirection: 'column', gap: '14px' },
  detailRow: { display: 'flex', alignItems: 'flex-start', borderBottom: '1px solid #f8fafc', paddingBottom: '10px' },
  labelField: { width: '200px', fontSize: '14px', color: '#64748b', fontWeight: '600', flexShrink: 0 },textValue: { fontSize: '14px', color: '#334155' },boldTextValue: { fontSize: '14px', color: '#0f172a', fontWeight: '700' },emptyDash: { color: '#94a3b8', fontStyle: 'italic' },badgeContainer: { display: 'flex', flexWrap: 'wrap', gap: '6px' },badge: { fontSize: '12px', color: '#1e3a8a', padding: '3px 10px', borderRadius: '4px', fontWeight: '500' },commentSection: { marginTop: '12px', display: 'flex', flexDirection: 'column', gap: '8px' },commentBox: { backgroundColor: '#f8fafc', padding: '14px', borderRadius: '6px', fontSize: '14px', color: '#475569', margin: '0', borderLeft: '3px solid #cbd5e1', lineHeight: '1.5' },
    // Modern Question Board Specific Layouts
  questionSection: { marginTop: '32px' },
  sectionHeader: { fontSize: '20px', color: '#1e293b', marginBottom: '20px', fontWeight: '600' },
  questionList: { display: 'flex', flexDirection: 'column', gap: '18px' },
  
  modernQuestionCard: {
    backgroundColor: '#ffffff',
    borderRadius: '10px',
    padding: '20px 24px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px'
  },
  cardHeaderRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  qIdBadge: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontSize: '11px',
    fontWeight: '700',
    padding: '4px 10px',
    borderRadius: '4px',
    fontFamily: 'monospace'
  },
  uuidText: { fontSize: '13px', color: '#94a3b8', fontFamily: 'monospace' },
  modernQuestionText: { 
    fontSize: '17px', 
    color: '#1e293b', 
    margin: '0', 
    fontWeight: '500', 
    lineHeight: '1.6' 
  },
  cardActionFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '6px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  cardStatusLabel: { fontSize: '15px', fontWeight: '700' },
  
  // Progress Track Slider Styling Rules
  sliderContainer: { display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: '180px' },
  sliderLabel: { fontSize: '12px', color: '#64748b', marginBottom: '4px', fontWeight: '500' },
  sliderPercentage: { color: '#2563eb', fontWeight: '700' },
  sliderTrackLine: {
    width: '100%',
    height: '6px',
    backgroundColor: '#e2e8f0',
    borderRadius: '3px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  sliderThumbButton: {
    width: '14px',
    height: '14px',
    backgroundColor: '#2563eb',
    borderRadius: '50%',
    cursor: 'pointer',
    position: 'absolute'
  },

  // Foot Checkbox Elements Mappings
  modernCheckboxLabel: { display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' },
  modernCheckboxInput: { width: '15px', height: '15px', cursor: 'pointer' },
  modernCheckboxText: { fontSize: '14px', color: '#334155', fontWeight: '500' },
  noQuestionsBox: { padding: '24px', backgroundColor: '#f8fafc', borderRadius: '8px', textAlign: 'center', color: '#64748b' }

}// Question layout structuresquestionSection: { marginTop: '32px' },sectionHeader: { fontSize: '18px', color: '#0f172a', marginBottom: '16px', fontWeight: '600' },noQuestionsBox: { padding: '24px', backgroundColor: '#f8fafc', borderRadius: '8px', textAlign: 'center', color: '#64748b', border: '1px dashed #cbd5e1' },questionList: { display: 'flex', flexDirection: 'column', gap: '14px' },questionCard: { backgroundColor: '#ffffff', borderRadius: '8px', padding: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '8px' },questionMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },questionIndex: { fontSize: '13px', color: '#2563eb', fontWeight: '700' },answerStatus: { fontSize: '11px', padding: '2px 8px', borderRadius: '4px', fontWeight: '600' },questionText: { fontSize: '15px', color: '#1e293b', margin: '0', fontWeight: '500', lineHeight: '1.5', whiteSpace: 'pre-line' },idSubMeta: { fontSize: '12px', color: '#94a3b8', fontFamily: 'monospace' },messageBox: { textAlign: 'center', padding: '40px', color: '#64748b', fontSize: '15px' }};
  

export default TestDetailView;
