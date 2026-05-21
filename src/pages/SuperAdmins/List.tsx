import React from "react";
import { Link } from "react-router-dom";
import SuperAdminsAPI from "@/api/SuperAdmin";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";
import { type SuperAdmin } from "@/models/SuperAdmin";
import ListLayout from "@/components/ListLayout";
import {Button} from "@/components/ui/button";

const SuperAdminsListPage = () => {
    const [admins, setAdmins] = React.useState<SuperAdmin[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);
    const [users, setUsers] = React.useState<User[]>([]);

    React.useEffect(() => {
        const fetchAdmins = async () => {
            setLoading(true);
            const response1 = await SuperAdminsAPI.getSuperAdmins();
            const response2 = await UsersAPI.getUsers();
            setUsers(response2.data);
            setAdmins(response1.data);
            setLoading(false);
        };
        fetchAdmins();
    }, []);

    return (
      <ListLayout
        title="Super Admins"
        actions={
          <Link to="/super-admins/new">
            <Button className="px-3 py-1">Create super-admin</Button>
          </Link>
        }
      >
        {loading ? (
          <p className="text-sm text-slate-500">Loading...</p>
        ) : admins.length === 0 ? (
          <p className="text-sm text-slate-500">No super admins found...</p>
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
                    <Link to={`/super-admins/delete/${admin.id}`} className="text-rose-600 hover:underline">Demote</Link>
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </ListLayout>
    )
}

export default SuperAdminsListPage;