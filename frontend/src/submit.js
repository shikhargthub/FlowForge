// submit.js — Part 4: sends pipeline to backend, shows result alert

import { useState } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://127.0.0.1:8000/pipelines/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      const { num_nodes, num_edges, is_dag } = await response.json();

      alert(
        `📊 Pipeline Analysis\n\n` +
        `Nodes : ${num_nodes}\n` +
        `Edges : ${num_edges}\n\n` +
        `${is_dag
          ? '✅ Valid DAG — no cycles detected.'
          : '⚠️  Not a DAG — pipeline contains a cycle.'}`
      );
    } catch (err) {
      alert(`❌ Failed to submit pipeline.\n\n${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '14px',
      background: '#141a28',
      borderTop: '1px solid #2e3a52',
      flexShrink: 0,
    }}>
      <button
        onClick={handleSubmit}
        disabled={loading}
        style={{
          background: loading
            ? '#2a3350'
            : 'linear-gradient(135deg, #6378ff, #a855f7)',
          color: '#fff',
          border: 'none',
          borderRadius: 8,
          padding: '9px 32px',
          fontSize: 13,
          fontWeight: 600,
          letterSpacing: '0.04em',
          cursor: loading ? 'not-allowed' : 'pointer',
          boxShadow: loading ? 'none' : '0 2px 12px rgba(99,120,255,0.45)',
          fontFamily: 'inherit',
          opacity: loading ? 0.6 : 1,
          transition: 'opacity 0.15s ease, transform 0.12s ease, box-shadow 0.15s ease',
        }}
        onMouseEnter={(e) => {
          if (!loading) {
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 4px 20px rgba(99,120,255,0.6)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = '';
          e.currentTarget.style.boxShadow = loading ? 'none' : '0 2px 12px rgba(99,120,255,0.45)';
        }}
      >
        {loading ? 'Analysing…' : 'Submit Pipeline'}
      </button>
    </div>
  );
};
