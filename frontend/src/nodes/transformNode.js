// transformNode.js — applies a transformation to incoming data

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

const TRANSFORMS = ['Uppercase', 'Lowercase', 'Trim', 'JSON Parse', 'JSON Stringify', 'Base64 Encode', 'Base64 Decode'];

export const TransformNode = ({ id, data }) => {
  const [transform, setTransform] = useState(data?.transform || 'Uppercase');

  return (
    <BaseNode
      id={id}
      title="Transform"
      nodeType="transform"
      inputHandles={[{ id: 'input', label: 'in' }]}
      outputHandles={[{ id: 'output', label: 'out' }]}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Operation</label>
        <select
          className={styles.fieldSelect}
          value={transform}
          onChange={(e) => setTransform(e.target.value)}
        >
          {TRANSFORMS.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <span className={styles.infoText}>
        Transforms the incoming value using the selected operation.
      </span>
    </BaseNode>
  );
};
