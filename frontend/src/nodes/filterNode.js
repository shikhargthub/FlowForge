// filterNode.js — filters data based on a condition string

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [field, setField] = useState(data?.field || '');

  return (
    <BaseNode
      id={id}
      title="Filter"
      nodeType="filter"
      inputHandles={[{ id: 'data', label: 'data' }]}
      outputHandles={[
        { id: 'pass', label: 'pass' },
        { id: 'fail', label: 'fail' },
      ]}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Field</label>
        <input
          className={styles.fieldInput}
          type="text"
          value={field}
          onChange={(e) => setField(e.target.value)}
          placeholder="e.g. score"
        />
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Condition</label>
        <input
          className={styles.fieldInput}
          type="text"
          value={condition}
          onChange={(e) => setCondition(e.target.value)}
          placeholder="e.g. > 0.8"
        />
      </div>
    </BaseNode>
  );
};
