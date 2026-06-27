// textNode.js — Part 1 (BaseNode) + Part 3 (dynamic resize & variable handles)

import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

// Extract valid JS variable names from {{ varName }} patterns
const extractVariables = (text) => {
  const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
  const vars = new Set();
  let match;
  while ((match = regex.exec(text)) !== null) {
    vars.add(match[1]);
  }
  return [...vars];
};

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Auto-resize textarea to fit content
  useEffect(() => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = 'auto';
      el.style.height = `${el.scrollHeight}px`;
    }
  }, [currText]);

  const variables = extractVariables(currText);

  // Build dynamic input handles from detected variables
  const inputHandles = variables.map((v) => ({ id: `var-${v}`, label: v }));

  // Node width expands slightly with content length
  const minWidth = Math.max(220, Math.min(420, 220 + currText.length * 1.2));

  return (
    <BaseNode
      id={id}
      title="Text"
      nodeType="text"
      inputHandles={inputHandles}
      outputHandles={[{ id: 'output', label: 'out' }]}
      minWidth={minWidth}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Content</label>
        <textarea
          ref={textareaRef}
          className={styles.fieldTextarea}
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          placeholder="Type text… use {{variableName}} to add input handles"
          style={{ width: '100%', boxSizing: 'border-box' }}
        />
      </div>
      {variables.length > 0 && (
        <div className={styles.infoText}>
          Variables: {variables.map((v) => <code key={v} style={{
            background: 'rgba(99,120,255,0.12)',
            color: '#8fa0ff',
            borderRadius: 3,
            padding: '1px 5px',
            marginRight: 4,
            fontSize: 10,
          }}>{v}</code>)}
        </div>
      )}
    </BaseNode>
  );
};
