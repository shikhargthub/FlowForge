// draggableNode.js — styled draggable node chip for toolbar

export const DraggableNode = ({ type, label, icon, color = '#1C2536' }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.opacity = '0.7';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => { event.target.style.opacity = '1'; }}
      draggable
      style={{
        cursor: 'grab',
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        padding: '5px 12px',
        borderRadius: 8,
        background: color,
        border: '1px solid rgba(255,255,255,0.08)',
        transition: 'transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease',
        userSelect: 'none',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-1px)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.4)';
        e.currentTarget.style.borderColor = 'rgba(99,120,255,0.35)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)';
      }}
    >
      {icon && <span style={{ fontSize: 13, lineHeight: 1 }}>{icon}</span>}
      <span style={{ color: '#c9d1e0', fontSize: 11, fontWeight: 600, letterSpacing: '0.03em' }}>
        {label}
      </span>
    </div>
  );
};
