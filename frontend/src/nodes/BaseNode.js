// BaseNode.js
// Core abstraction for all pipeline nodes.
// Each node specifies: title, fields, inputHandles, outputHandles.
// BaseNode handles rendering, styling, and handle placement uniformly.

import { Handle, Position } from 'reactflow';
import styles from './nodes.module.css';

const NODE_ICONS = {
  input: '⬇',
  output: '⬆',
  llm: '🤖',
  text: '✏️',
  filter: '🔽',
  transform: '⚙️',
  apiCall: '🌐',
  merge: '🔀',
  condition: '❓',
  default: '◆',
};

/**
 * BaseNode
 * @param {string}   id              - ReactFlow node id
 * @param {string}   title           - Label shown in the node header
 * @param {string}   nodeType        - Used for icon & accent color
 * @param {Array}    inputHandles    - [{ id, label, style? }]
 * @param {Array}    outputHandles   - [{ id, label, style? }]
 * @param {ReactNode} children       - Field content rendered in the body
 * @param {number}   minWidth        - Min width (default 220)
 * @param {number}   minHeight       - Min height (default 90)
 */
export const BaseNode = ({
  id,
  title,
  nodeType = 'default',
  inputHandles = [],
  outputHandles = [],
  children,
  minWidth = 220,
  minHeight = 90,
  style = {},
}) => {
  const icon = NODE_ICONS[nodeType] || NODE_ICONS.default;

  // Distribute handles evenly along the left/right edge
  const calcTop = (index, total) =>
    total === 1 ? '50%' : `${((index + 1) / (total + 1)) * 100}%`;

  return (
    <div
      className={`${styles.node} ${styles[`node--${nodeType}`] || ''}`}
      style={{ minWidth, minHeight, ...style }}
    >
      {/* Input Handles */}
      {inputHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={`${id}-${h.id}`}
          style={{ top: calcTop(i, inputHandles.length), ...(h.style || {}) }}
          className={styles.handle}
        >
          {h.label && (
            <span className={styles.handleLabel} style={{ left: 10 }}>
              {h.label}
            </span>
          )}
        </Handle>
      ))}

      {/* Node Header */}
      <div className={`${styles.nodeHeader} ${styles[`header--${nodeType}`] || styles['header--default']}`}>
        <span className={styles.nodeIcon}>{icon}</span>
        <span className={styles.nodeTitle}>{title}</span>
      </div>

      {/* Node Body */}
      <div className={styles.nodeBody}>{children}</div>

      {/* Output Handles */}
      {outputHandles.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={`${id}-${h.id}`}
          style={{ top: calcTop(i, outputHandles.length), ...(h.style || {}) }}
          className={styles.handle}
        >
          {h.label && (
            <span className={styles.handleLabel} style={{ right: 10 }}>
              {h.label}
            </span>
          )}
        </Handle>
      ))}
    </div>
  );
};
