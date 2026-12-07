// Trạng thái trống: một hàng bong bóng chưa tô, đúng tinh thần phiếu trả lời
export default function EmptyState({ title, children, action }) {
  return (
    <div className="empty">
      <div className="empty-mark" aria-hidden="true">
        {['A', 'B', 'C', 'D'].map((l) => (
          <span key={l} className="bubble sm">
            {l}
          </span>
        ))}
      </div>
      <div className="empty-title">{title}</div>
      {children && <p>{children}</p>}
      {action}
    </div>
  );
}
