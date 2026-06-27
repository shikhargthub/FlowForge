// toolbar.js — styled pipeline toolbar

import { DraggableNode } from './draggableNode';

const NODE_CONFIGS = [
  { type: 'customInput',  label: 'Input',     icon: '⬇', color: '#1a3a5c' },
  { type: 'customOutput', label: 'Output',    icon: '⬆', color: '#1a3a30' },
  { type: 'llm',          label: 'LLM',       icon: '🤖', color: '#3a2060' },
  { type: 'text',         label: 'Text',      icon: '✏️', color: '#3a2a10' },
  { type: 'filter',       label: 'Filter',    icon: '🔽', color: '#1e3040' },
  { type: 'transform',    label: 'Transform', icon: '⚙️', color: '#1e2f40' },
  { type: 'apiCall',      label: 'API Call',  icon: '🌐', color: '#2a1e3a' },
  { type: 'merge',        label: 'Merge',     icon: '🔀', color: '#1a3038' },
  { type: 'condition',    label: 'Condition', icon: '❓', color: '#3a2010' },
];

export const PipelineToolbar = () => {
  return (
    <div style={{
      background: '#141a28',
      borderBottom: '1px solid #2e3a52',
      padding: '10px 20px',
      display: 'flex',
      alignItems: 'center',
      gap: '24px',
      userSelect: 'none',
      flexShrink: 0,
    }}>
      {/* Brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <div style={{
          width: 28, height: 28,
          background: 'linear-gradient(135deg, #6378ff, #a855f7)',
          borderRadius: 7,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14, fontWeight: 800, color: '#fff',
          boxShadow: '0 2px 8px rgba(99,120,255,0.4)',
        }}>F</div>
        <span style={{ fontWeight: 700, fontSize: 14, color: '#e8ecf5', letterSpacing: '-0.02em' }}>
          FlowForge
        </span>
      </div>

      <div style={{ width: 1, height: 32, background: '#2e3a52', flexShrink: 0 }} />

      {/* Label */}
      <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4a5670', flexShrink: 0 }}>
        Nodes
      </span>

      {/* Draggable nodes */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {NODE_CONFIGS.map(({ type, label, icon, color }) => (
          <DraggableNode key={type} type={type} label={label} icon={icon} color={color} />
        ))}
      </div>
    </div>
  );
};
