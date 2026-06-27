// apiCallNode.js — makes an HTTP API call

import { useState } from 'react';
import { BaseNode } from './BaseNode';
import styles from './nodes.module.css';

export const ApiCallNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  return (
    <BaseNode
      id={id}
      title="API Call"
      nodeType="apiCall"
      inputHandles={[
        { id: 'body', label: 'body' },
        { id: 'headers', label: 'headers' },
      ]}
      outputHandles={[
        { id: 'response', label: 'response' },
        { id: 'status', label: 'status' },
      ]}
      minWidth={240}
    >
      <div className={styles.field}>
        <label className={styles.fieldLabel}>Method</label>
        <select
          className={styles.fieldSelect}
          value={method}
          onChange={(e) => setMethod(e.target.value)}
        >
          {['GET', 'POST', 'PUT', 'PATCH', 'DELETE'].map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>
      <div className={styles.field}>
        <label className={styles.fieldLabel}>URL</label>
        <input
          className={styles.fieldInput}
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://api.example.com/endpoint"
        />
      </div>
    </BaseNode>
  );
};
