import React from "react";
import { Link, useNavigate } from "react-router-dom";
import UsersAPI from "@/api/Users";
import { type CreateUser } from "@/models/User";
import ListLayout from "@/components/ListLayout";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";

const CreateUserPage: React.FC = () => {
  const [form, setForm] = React.useState<CreateUser>({ name: "", email: "" });
  const [loading, setLoading] = React.useState(false);
  const navigate = useNavigate();

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await UsersAPI.createUser(form);
    setLoading(false);
    navigate("/users");
  };

  return (
    <ListLayout title="Create User">
      <form onSubmit={handleCreateUser} className="space-y-6">
        <div>
          <Label>Full name</Label>
          <Input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Jane Doe"
            className="mt-2"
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
          />
        </div>

        <div className="flex items-center gap-3">
          <Button type="submit" className="px-4 py-2" disabled={loading || !form.name || !form.email}>
            {loading ? "Creating..." : "Create user"}
          </Button>

          <Link
            to="/users"
            className="inline-flex items-center justify-center px-4 py-2 border rounded-md text-sm text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
          >
            Cancel
          </Link>
        </div>
      </form>
    </ListLayout>
  );
};

export default CreateUserPage;