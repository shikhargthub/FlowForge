// llmNode.js  — refactored with BaseNode abstraction

import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      nodeType="llm"
      inputHandles={[
        { id: 'system', label: 'system' },
        { id: 'prompt', label: 'prompt' },
      ]}
      outputHandles={[{ id: 'response', label: 'response' }]}
      minWidth={220}
      minHeight={80}
    >
      <span className={styles.infoText}>
        Large Language Model — connect a system prompt and user prompt to generate a response.
      </span>
    </BaseNode>
  );
};
