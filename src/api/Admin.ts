import { type ApiResponse } from "@/models/Response";
import { type CreateAdmin, type UpdateAdmin, type Admin } from "@/models/Admin";
import throttle from "lodash.throttle";

const AdminsAPI = {
    fetch: throttle(async (url: string, options?: RequestInit): Promise<ApiResponse<any>> => {
        console.log("Hello!");
        const response = await fetch(url, options);
        return response.json();
    }, 10),
    getAdmins: async (): Promise<ApiResponse<Admin[]>> => {
        return AdminsAPI.fetch("http://localhost:3000/api/v1/admins");
    },
    getAdmin: async (id: Number): Promise<ApiResponse<Admin>> => {
        return AdminsAPI.fetch(`http://localhost:3000/api/v1/admins/${id}`);
    },
    createAdmin: async (admin: CreateAdmin): Promise<ApiResponse<Admin>> => {
        return AdminsAPI.fetch("http://localhost:3000/api/v1/admins", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(admin),
        });
    },
    updateAdmin: async (id: Number, admin: UpdateAdmin): Promise<ApiResponse<Admin>> => {
        return AdminsAPI.fetch(`http://localhost:3000/api/v1/admins/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(admin),
        });
    },
    deleteAdmin: async (id: Number): Promise<ApiResponse<void>> => {
        return AdminsAPI.fetch(`http://localhost:3000/api/v1/admins/${id}`, {
            method: "DELETE",
        });
    },
};

export default AdminsAPI;
