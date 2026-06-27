// conditionNode.js — routes data based on a boolean condition

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

export const ConditionNode = ({ id, data }) => {
  const [expression, setExpression] = useState(data?.expression || '');

  return (
    <BaseNode
      id={id}
      title="Condition"
      nodeType="condition"
      inputHandles={[{ id: 'value', label: 'value' }]}
      outputHandles={[
        { id: 'true', label: 'true' },
        { id: 'false', label: 'false' },
      ]}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Expression</label>
        <input
          className={styles.fieldInput}
          type="text"
          value={expression}
          onChange={(e) => setExpression(e.target.value)}
          placeholder='e.g. value === "yes"'
        />
      </div>
      <span className={styles.infoText}>
        Routes to <strong style={{color:'#8fa0ff'}}>true</strong> or <strong style={{color:'#8fa0ff'}}>false</strong> based on the expression.
      </span>
    </BaseNode>
  );
};
