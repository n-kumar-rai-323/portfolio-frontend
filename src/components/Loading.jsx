const Loading = ({ message = 'Loading...' }) => {
  return (
    <div className="flex min-h-[240px] items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white text-slate-600 dark:border-gray-800 dark:bg-black dark:text-slate-300">
      <p>{message}</p>
    </div>
  );
};

export default Loading;
