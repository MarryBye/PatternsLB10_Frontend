import React from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import UsersAPI from "@/api/Users";
import ListLayout from "@/components/ListLayout";
import { Button } from "@/components/ui/button";

const UserDeletionPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const handleDeleteUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    await UsersAPI.deleteUser(Number(id));
    navigate("/users");
  };

  return (
    <ListLayout title="Delete User">
      <div className="space-y-6">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          You are about to permanently delete user <span className="font-medium text-slate-900 dark:text-slate-100">#{id}</span>.
          This action cannot be undone.
        </p>

        <form onSubmit={handleDeleteUser} className="flex items-center gap-3">
          <Button type="submit" className="bg-rose-600 hover:bg-rose-700 text-white px-4 py-2">
            Delete user
          </Button>

          <Link to="/users" className="inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            Cancel
          </Link>
        </form>
      </div>
    </ListLayout>
  );
};

export default UserDeletionPage;