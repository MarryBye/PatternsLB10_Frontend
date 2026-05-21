import React from "react";
import { Link, useParams } from "react-router-dom";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";
import ListLayout from "@/components/ListLayout";
import {Button} from "@/components/ui/button";

const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [user, setUser] = React.useState<User | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  React.useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const response = await UsersAPI.getUser(Number(id));
        setUser(response.data ?? null);
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  return (
    <ListLayout title={user ? `${user.name}` : `User #${id}`}>
      {loading ? (
        <p className="text-sm text-slate-500">Loading user...</p>
      ) : user ? (
        <div className="grid gap-6 md:grid-cols-3 items-start">
          <div className="flex items-center gap-4 md:col-span-1">
            <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center text-white text-xl font-semibold">
              {user.name ? user.name.split(" ").map(n => n[0]).slice(0,2).join("") : String(user.id)}
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{user.name}</h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">ID #{user.id}</p>
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-md p-4">
              <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">Contact</h3>
              <p className="mt-2 text-sm text-slate-900 dark:text-slate-100">{user.email}</p>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-md p-4">
              <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">Meta</h3>
              <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 space-y-1">
                <div>Created: {user.created_at ? new Date(user.created_at).toLocaleString() : "—"}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Link to={`/users/edit/${user.id}`}>
                <Button className="px-4 py-2">Edit</Button>
              </Link>

              <Link to={`/users/delete/${user.id}`}>
                <Button className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white">Delete</Button>
              </Link>

              <Link to="/users" className="ml-auto text-sm text-slate-600 hover:underline">
                Back to list
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <p className="text-sm text-slate-500">User not found.</p>
      )}
    </ListLayout>
  );
};

export default UserDetailPage;