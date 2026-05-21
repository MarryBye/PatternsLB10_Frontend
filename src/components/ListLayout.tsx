import React from "react";

type ListLayoutProps = {
    title: string;
    actions?: React.ReactNode;
    children?: React.ReactNode;
};

const ListLayout: React.FC<ListLayoutProps> = ({ title, actions, children }) => {
  return (
    <div className="min-h-[60vh]">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h1>
        <div>{actions}</div>
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-lg shadow-sm p-4">
        {children}
      </div>
    </div>
  );
};

export default ListLayout;