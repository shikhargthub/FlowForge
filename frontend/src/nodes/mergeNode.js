// mergeNode.js — merges multiple inputs into a single output

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

export const MergeNode = ({ id, data }) => {
  const [count, setCount] = useState(data?.inputCount || 2);
  const [strategy, setStrategy] = useState(data?.strategy || 'Concat');

  const inputHandles = Array.from({ length: Math.min(Math.max(count, 2), 5) }, (_, i) => ({
    id: `input-${i}`,
    label: `in ${i + 1}`,
  }));

  return (
    <BaseNode
      id={id}
      title="Merge"
      nodeType="merge"
      inputHandles={inputHandles}
      outputHandles={[{ id: 'merged', label: 'merged' }]}
      minHeight={inputHandles.length * 28 + 60}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Inputs ({count})</label>
        <input
          className={styles.fieldInput}
          type="number"
          min={2}
          max={5}
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Strategy</label>
        <select
          className={styles.fieldSelect}
          value={strategy}
          onChange={(e) => setStrategy(e.target.value)}
        >
          {['Concat', 'Join with newline', 'JSON Array', 'First non-null'].map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>
    </BaseNode>
  );
};
