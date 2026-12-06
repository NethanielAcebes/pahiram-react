// Title + subtitle on the left, optional mint button on the right
function PageHeader({ title, subtitle, actionLabel, onAction }) {
  return (
    <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
      <div>
        <h4 className="mb-1 text-2xl font-bold">{title}</h4>
        {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="rounded-full bg-mint px-4 py-1.5 text-sm font-semibold text-mint-ink hover:bg-mint-hover"
        >
          <i className="bi bi-plus-circle-fill mr-1"></i>
          {actionLabel}
        </button>
      )}
    </div>
  );
}

export default PageHeader;