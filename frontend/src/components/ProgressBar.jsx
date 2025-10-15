function ProgressBar({ percentage }) {
  const color = percentage >= 75 ? 'bg-accent' : 'bg-red-400';
  
  return (
    <div className="w-full bg-secondary-dark/20 rounded-full h-4">
      <div
        className={`${color} h-4 rounded-full transition-all duration-300`}
        style={{ width: `${Math.min(percentage, 100)}%` }}
      />
    </div>
  );
}

export default ProgressBar;
