import { type ApiResponse } from "@/models/Response";
import { type CreateUser, type UpdateUser, type User } from "@/models/User";
import throttle from "lodash.throttle";

const UsersAPI = {
    fetch: throttle(async (url: string, options?: RequestInit): Promise<ApiResponse<any>> => {
        console.log("Hello!");
        const response = await fetch(url, options);
        return response.json();
    }, 10),
    getUsers: async (): Promise<ApiResponse<User[]>> => {
        return UsersAPI.fetch("http://localhost:3000/api/v1/users");
    },
    getUser: async (id: Number): Promise<ApiResponse<User>> => {
        return UsersAPI.fetch(`http://localhost:3000/api/v1/users/${id}`);
    },
    createUser: async (user: CreateUser): Promise<ApiResponse<User>> => {
        return UsersAPI.fetch("http://localhost:3000/api/v1/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
    },
    updateUser: async (id: Number, user: UpdateUser): Promise<ApiResponse<User>> => {
        return UsersAPI.fetch(`http://localhost:3000/api/v1/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });
    },
    deleteUser: async (id: Number): Promise<ApiResponse<void>> => {
        return UsersAPI.fetch(`http://localhost:3000/api/v1/users/${id}`, {
            method: "DELETE",
        });
    },
};

export default UsersAPI;
