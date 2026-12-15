export const FieldFooterError = ({
  message,
}: {
  message: string | undefined;
}) => {
  return <span className="text-xs">{message}</span>;
};
