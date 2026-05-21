import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import SuperAdminsAPI from "@/api/SuperAdmin";
import ListLayout from "@/components/ListLayout";
import { Button } from "@/components/ui/button";

const SuperAdminDeletionPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleDeleteAdmin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await SuperAdminsAPI.deleteSuperAdmin(Number(id));
    navigate("/super-admins");
  };

  return (
    <ListLayout title="Demote Super Admin">
      <div className="space-y-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Demote super-admin with ID <span className="font-medium text-slate-900 dark:text-slate-100">#{id}</span>.
          This will remove highest-level privileges.
        </p>

        <form onSubmit={handleDeleteAdmin} className="flex items-center gap-3">
          <Button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2">
            Demote
          </Button>

          <Link to="/super-admins" className="inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            Cancel
          </Link>
        </form>
      </div>
    </ListLayout>
  );
};

export default SuperAdminDeletionPage;  