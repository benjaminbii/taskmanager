const EmptyState = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => {
  return (
    <div className="rounded-2xl border border-dashed p-8 text-center text-sm text-neutral-600 dark:border-neutral-800 dark:text-neutral-300">
      <p className="font-medium">{title}</p>
      {subtitle && (
        <p className="mt-1 text-neutral-500 dark:text-neutral-400">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default EmptyState;
