import React from "react";
import { Link, useNavigate } from "react-router-dom";
import SuperAdminsAPI from "@/api/SuperAdmin";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";
import { type CreateSuperAdmin } from "@/models/SuperAdmin";
import ListLayout from "@/components/ListLayout";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";

const CreateSuperAdminPage: React.FC = () => {
  const [form, setForm] = React.useState<CreateSuperAdmin>({ user_id: -1 });
  const [users, setUsers] = React.useState<User[]>([]);
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const fetch = async () => {
      const res = await UsersAPI.getUsers();
      setUsers(res.data);
    };
    void fetch();
  }, []);

  const handleCreateSuperAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await SuperAdminsAPI.createSuperAdmin(form);
    setLoading(false);
    navigate("/super-admins");
  };

  return (
    <ListLayout title="Create Super Admin">
      <form onSubmit={handleCreateSuperAdmin} className="space-y-6">
        <div>
          <Label>Select user to promote</Label>

          <Select
            value={String(form.user_id)}
            onValueChange={(val) => setForm({ ...form, user_id: Number(val) })}
          >
            <SelectTrigger className="w-full mt-2">
              <SelectValue placeholder="Select user" />
            </SelectTrigger>

            <SelectContent>
              <SelectGroup>
                <SelectLabel>Users</SelectLabel>
                <SelectItem value={String(-1)} disabled>
                  Select user
                </SelectItem>
                {users.map((u) => (
                  <SelectItem key={u.id} value={String(u.id)}>
                    {u.name} — #{u.id}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" className="px-4 py-2" disabled={loading || form.user_id < 1}>
            {loading ? "Creating..." : "Create super-admin"}
          </Button>

          <Link
            to="/super-admins"
            className="inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            Cancel
          </Link>
        </div>
      </form>
    </ListLayout>
  );
};

export default CreateSuperAdminPage;