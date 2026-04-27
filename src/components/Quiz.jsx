import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

const quizQuestions = [
  {
    question: "Which sorting algorithm relies on the divide-and-conquer strategy?",
    options: ["Merge Sort", "Bubble Sort", "Insertion Sort", "Selection Sort"],
    correct: 0,
    explanation: "Merge Sort recursively divides the array into halves until each subarray has 1 element, then merges them back in sorted order."
  },
  {
    question: "What is the worst-case space complexity of Depth-First Search relative to the graph height?",
    options: ["O(V²)", "O(1)", "O(V) or O(H)", "O(V+E)"],
    correct: 2,
    explanation: "The worst-case space complexity is O(V) due to the call stack depth, which corresponds to the maximum height (H) or number of vertices."
  },
  {
    question: "In an AVL tree, what is the valid range for a node's Balance Factor?",
    options: ["0 or 1", "-1, 0, or 1", "Any integer", "-2, -1, 0, 1, 2"],
    correct: 1,
    explanation: "AVL trees must maintain a Balance Factor of -1, 0, or 1. Any other factor triggers a rotation."
  },
  {
    question: "Why would you use Bellman-Ford instead of Dijkstra's algorithm?",
    options: ["Because it's faster", "Because it supports undirected graphs better", "To detect negative weight cycles", "To sort nodes efficiently"],
    correct: 2,
    explanation: "Bellman-Ford can handle negative routing weights and detect negative weight cycles, unlike Dijkstra's."
  }
];

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const handleSelect = (idx) => {
    if (!isSubmitted) setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null) return;
    if (selectedOption === quizQuestions[currentQuestion].correct) {
      setScore(score + 1);
    }
    setIsSubmitted(true);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsSubmitted(false);
    } else {
      setCurrentQuestion(currentQuestion + 1); // move to score screen
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setIsSubmitted(false);
    setScore(0);
  };

  if (currentQuestion >= quizQuestions.length) {
    return (
      <div className="glass-panel" style={{ padding: '32px', textAlign: 'center' }}>
        <h2 style={{ marginBottom: '16px', color: 'var(--primary)' }}>Quiz Completed!</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '24px' }}>You scored {score} out of {quizQuestions.length}</p>
        <button className="btn btn-primary" onClick={resetQuiz}>Restart Quiz</button>
      </div>
    );
  }

  const q = quizQuestions[currentQuestion];

  return (
    <div className="glass-panel" style={{ padding: '32px', margin: '24px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 style={{ color: 'var(--text-main)', fontSize: '1.2rem' }}>Quick Concept Quiz</h3>
        <span style={{ color: 'var(--text-muted)' }}>Question {currentQuestion + 1} of {quizQuestions.length}</span>
      </div>

      <p style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: 500 }}>{q.question}</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
        {q.options.map((option, idx) => {
          let bg = 'var(--bg-panel)';
          let border = '1px solid var(--border)';

          if (isSubmitted) {
            if (idx === q.correct) {
              bg = 'var(--success)';
              border = '1px solid var(--success)';
            } else if (idx === selectedOption) {
              bg = 'var(--danger)';
              border = '1px solid var(--danger)';
            }
          } else if (selectedOption === idx) {
            bg = 'var(--primary)';
            border = '1px solid var(--primary)';
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelect(idx)}
              style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                background: bg,
                border: border,
                color: (isSubmitted && (idx === q.correct || idx === selectedOption)) || selectedOption === idx ? '#fff' : 'var(--text-main)',
                textAlign: 'left',
                cursor: isSubmitted ? 'default' : 'pointer',
                transition: 'all 0.2s ease',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
              disabled={isSubmitted}
            >
              {option}
              {isSubmitted && idx === q.correct && <CheckCircle size={20} color="#fff" />}
              {isSubmitted && idx === selectedOption && idx !== q.correct && <XCircle size={20} color="#fff" />}
            </button>
          );
        })}
      </div>

      {isSubmitted && (
        <div style={{ padding: '16px', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-sm)', marginBottom: '24px' }}>
          <p style={{ fontWeight: 'bold', marginBottom: '4px', color: selectedOption === q.correct ? 'var(--success)' : 'var(--danger)' }}>
            {selectedOption === q.correct ? 'Correct!' : 'Incorrect!'}
          </p>
          <p style={{ color: 'var(--text-muted)' }}>{q.explanation}</p>
        </div>
      )}

      <div>
        {!isSubmitted ? (
          <button className="btn btn-primary" onClick={handleSubmit} disabled={selectedOption === null}>
            Submit Answer
          </button>
        ) : (
          <button className="btn btn-outline" onClick={handleNext}>
            {currentQuestion < quizQuestions.length - 1 ? 'Next Question' : 'Finish Quiz'}
          </button>
        )}
      </div>
    </div>
  );
};

export default Quiz;
