import React from "react";
import { Link } from "react-router-dom";
import AdminsAPI from "@/api/Admin";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";
import { type Admin } from "@/models/Admin";
import ListLayout from "@/components/ListLayout";
import {Button} from "@/components/ui/button";

const AdminsListPage = () => {
    const [admins, setAdmins] = React.useState<Admin[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [users, setUsers] = React.useState<User[]>([]);

    React.useEffect(() => {
        const fetchAdmins = async () => {
            setLoading(true);
            const response1 = await AdminsAPI.getAdmins();
            const response2 = await UsersAPI.getUsers();
            setUsers(response2.data);
            setAdmins(response1.data);
            setLoading(false);
        };
        fetchAdmins();
    }, []);

    return (
      <ListLayout
        title="Admins"
        actions={
          <Link to="/admins/new">
            <Button className="px-3 py-1">Create admin</Button>
          </Link>
        }
      >
        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : admins.length === 0 ? (
          <p className="text-sm text-slate-500">No admins found...</p>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {admins.map((admin) => {
              const user = users.find((u) => u.id === admin.user_id);
              return (
                <li key={admin.id} className="py-3 flex items-center justify-between">
                  <Link to={`/users/${admin.user_id}`} className="text-sm text-slate-900 dark:text-slate-100 hover:underline">
                    {user ? `${user.id} — ${user.name}` : `${admin.user_id}`}
                  </Link>
                  <div className="text-xs text-slate-500">
                    <Link to={`/admins/delete/${admin.id}`} className="text-rose-600 hover:underline">Demote</Link>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </ListLayout>
    )
}

export default AdminsListPage;