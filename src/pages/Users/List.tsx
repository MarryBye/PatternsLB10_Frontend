import React from "react";
import { Link } from "react-router-dom";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";
import ListLayout from "@/components/ListLayout";
import {Button} from "@/components/ui/button";
import SearchInput from "@/components/SearchInput";
import ThrottleButton from "@/components/ThrottleButton";

const UsersListPage = () => {
    const [allUsers, setAllUsers] = React.useState<User[]>([]);
    const [users, setUsers] = React.useState<User[]>([]);
    const [loading, setLoading] = React.useState<boolean>(false);

    React.useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);
            const response = await UsersAPI.getUsers();
            setAllUsers(response.data);
            setUsers(response.data);
            setLoading(false);
        };
        fetchUsers();
    }, []);

    function handleSearchChange(event: React.ChangeEvent<HTMLInputElement>) {
        const { value } = event.target;
        if (!value || value.trim() === "") {
          setUsers(allUsers);
          return;
        }
        setUsers(allUsers.filter(user => user.name.toLowerCase().includes(value.toLowerCase())));
    };

    function handleUpdate() {
        setUsers(allUsers);
        console.log("Hello!")
    };

    return (
        <ListLayout
          title="Users"
          actions={
            <div>
              <Link to="/users/new">
                <Button className="px-3 py-1">Create user</Button>
              </Link>
              <ThrottleButton onClick={handleUpdate} wait={10000}>
                Оновити список
              </ThrottleButton>
            </div>
          }
        >
          <SearchInput onChange={handleSearchChange} wait={1500} />
          {loading || !users ? (
            <p className="text-sm text-slate-500">Loading...</p>
          ) : users.length === 0 ? (
            <p className="text-sm text-slate-500">No users found...</p>
          ) : (
            <ul className="divide-y divide-slate-100 dark:divide-slate-800">
              {users.map(user => (
                <li key={user.id} className="py-3 flex items-center justify-between">
                  <Link to={`/users/${user.id}`} className="text-sm text-slate-900 dark:text-slate-100 hover:underline">
                    {user.id} — {user.name}
                  </Link>
                  <div className="text-xs text-slate-500">
                    <Link to={`/users/edit/${user.id}`} className="mr-3 hover:underline">Edit</Link>
                    <Link to={`/users/delete/${user.id}`} className="text-rose-600 hover:underline">Delete</Link>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </ListLayout>
    );
}

export default UsersListPage;