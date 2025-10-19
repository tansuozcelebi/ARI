type Props = {
  message: string;
};

function ErrorBanner({ message }: Props) {
  return (
    <div className="error-banner" role="alert">
      <strong>Something went wrong:</strong>
      <span>{message}</span>
    </div>
  );
}

export default ErrorBanner;
