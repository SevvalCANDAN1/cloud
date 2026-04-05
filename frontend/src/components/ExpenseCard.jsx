import { Trash2, Calendar, Tag } from 'lucide-react';

const ExpenseCard = ({ expense, category, onDelete }) => {
  const dateStr = new Date(expense.date).toLocaleDateString();

  return (
    <div className="glass-panel" style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'default' }} 
         onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
         onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
         
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{expense.description}</h3>
        <span style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--primary)' }}>${expense.amount.toFixed(2)}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Tag size={14} /> {category ? category.name : 'Uncategorized'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Calendar size={14} /> {dateStr}
        </div>
      </div>

      <button onClick={() => onDelete(expense.id)} className="btn-danger" style={{ width: '100%', display: 'flex', justifyItems: 'center', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
        <Trash2 size={16} /> Delete
      </button>

    </div>
  );
};

export default ExpenseCard;
