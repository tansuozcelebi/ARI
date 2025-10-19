type Props = {
  message?: string;
};

function LoadingIndicator({ message = 'Loading' }: Props) {
  return (
    <div className="loading-indicator" role="status">
      <span className="loading-indicator__spinner" aria-hidden="true" />
      <span>{message}&hellip;</span>
    </div>
  );
}

export default LoadingIndicator;
