import { type ApiResponse } from "@/models/Response";
import { type CreateUser, type UpdateUser, type User } from "@/models/User";

const UsersAPI = {
    getUsers: async (): Promise<ApiResponse<User[]>> => {
        const response = await fetch("http://localhost:3000/api/v1/users");
        return response.json();
    },
    getUser: async (id: Number): Promise<ApiResponse<User>> => {
        const response = await fetch(`http://localhost:3000/api/v1/users/${id}`);
        return response.json();
    },
    createUser: async (user: CreateUser): Promise<ApiResponse<User>> => {
        const response = await fetch("http://localhost:3000/api/v1/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
        return response.json();
    },
    updateUser: async (id: Number, user: UpdateUser): Promise<ApiResponse<User>> => {
        const response = await fetch(`http://localhost:3000/api/v1/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
        return response.json();
    },
    deleteUser: async (id: Number): Promise<ApiResponse<void>> => {
        const response = await fetch(`http://localhost:3000/api/v1/users/${id}`, {
            method: "DELETE",
        });
        return response.json();
    },
};

export default UsersAPI;
