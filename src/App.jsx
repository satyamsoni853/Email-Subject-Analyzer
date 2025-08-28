import { useState } from 'react';
import './App.css'; // Keep this for general app styling if any, though Tailwind will handle most.

function App() {
  const [subject, setSubject] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);

  const handleAnalyze = () => {
    const subjectLength = subject.trim().length;
    let lengthStatus = '';
    let score = 100;

    const minLength = 20;
    const maxLength = 50;
    const deductionPerChar = 2; // Points deducted per character outside ideal range

    if (subjectLength < minLength) {
      lengthStatus = 'Too Short';
      score -= (minLength - subjectLength) * deductionPerChar;
    } else if (subjectLength > maxLength) {
      lengthStatus = 'Too Long';
      score -= (subjectLength - maxLength) * deductionPerChar;
    } else {
      lengthStatus = 'Good Length';
    }

    // Ensure score doesn't go below 0
    score = Math.max(0, score);

    setAnalysisResult({
      length: subjectLength,
      lengthStatus: lengthStatus,
      score: score,
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Email Subject Analyzer</h1>

      <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6 mb-6">
        <label htmlFor="subject-input" className="block text-gray-700 text-sm font-bold mb-2">
          Enter Email Subject:
        </label>
        <textarea
          id="subject-input"
          className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline h-24 resize-none"
          placeholder="e.g., Important Update: Your Account Security"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        ></textarea>
        <button
          className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
          onClick={handleAnalyze}
        >
          Analyze
        </button>
      </div>

      {analysisResult && (
        <div className="w-full max-w-md bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Analysis Results:</h2>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Subject Length:</span> {analysisResult.length} characters
          </p>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Length Status:</span>{' '}
            <span className={
              analysisResult.lengthStatus === 'Good Length'
                ? 'text-green-600'
                : 'text-red-600'
            }>
              {analysisResult.lengthStatus}
            </span>
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Score:</span> {analysisResult.score} / 100
          </p>
        </div>
      )}
    </div>
  );
}

export default App;