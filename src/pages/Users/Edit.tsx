import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import UsersAPI from "@/api/Users";
import { type User, type UpdateUser } from "@/models/User";
import ListLayout from "@/components/ListLayout";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";

const UpdateUserPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [user, setUser] = React.useState<User | null>(null);
  const [form, setForm] = React.useState<UpdateUser>({ name: "", email: "" });
  const [loading, setLoading] = React.useState<boolean>(false);
  const [saving, setSaving] = React.useState<boolean>(false);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchUser = async () => {
      if (!id) return;
      setLoading(true);
      setError(null);
      try {
        const res = await UsersAPI.getUser(Number(id));
        const u = res.data;
        setUser(u ?? null);
        if (u) setForm({ name: u.name ?? "", email: u.email ?? "" });
      } catch (err) {
        setError("Failed to load user.");
      } finally {
        setLoading(false);
      }
    };
    void fetchUser();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setSaving(true);
    setError(null);
    try {
      await UsersAPI.updateUser(Number(id), form);
      navigate("/users");
    } catch {
      setError("Failed to update user.");
      setSaving(false);
    }
  };

  return (
    <ListLayout title={user ? `Edit — ${user.name}` : `Edit user #${id}`}>
      {loading ? (
        <p className="text-sm text-slate-500">Loading user...</p>
      ) : error ? (
        <div className="p-4 bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-800 text-rose-700 rounded-md">
          {error}
        </div>
      ) : !user ? (
        <p className="text-sm text-slate-500">User not found.</p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <Label>Full name</Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Jane Doe"
                className="mt-2"
                required
              />
            </div>

            <div>
              <Label>Email</Label>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="jane@example.com"
                className="mt-2"
                required
              />
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-md p-4">
            <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">Meta</h3>
            <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 space-y-1">
              <div>Created: {user.created_at ? new Date(user.created_at).toLocaleString() : "—"}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Button type="submit" className="px-4 py-2" disabled={saving || !form.name || !form.email}>
              {saving ? "Saving..." : "Save changes"}
            </Button>

            <Link
              to={`/users/delete/${user.id}`}
              className="inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-rose-700 border-rose-100 dark:border-rose-800 bg-white dark:bg-slate-900"
            >
              Delete
            </Link>

            <Link
              to="/users"
              className="ml-auto inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
            >
              Cancel
            </Link>
          </div>
        </form>
      )}
    </ListLayout>
  );
};

export default UpdateUserPage;