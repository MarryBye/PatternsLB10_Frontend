import { type ApiResponse } from "@/models/Response";
import { type CreateAdmin, type UpdateAdmin, type Admin } from "@/models/Admin";

const AdminsAPI = {
    getAdmins: async (): Promise<ApiResponse<Admin[]>> => {
        const response = await fetch("http://localhost:3000/api/v1/admins");
        return response.json();
    },
    getAdmin: async (id: Number): Promise<ApiResponse<Admin>> => {
        const response = await fetch(`http://localhost:3000/api/v1/admins/${id}`);
        return response.json();
    },
    createAdmin: async (admin: CreateAdmin): Promise<ApiResponse<Admin>> => {
        const response = await fetch("http://localhost:3000/api/v1/admins", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(admin),
        });
        return response.json();
    },
    updateAdmin: async (id: Number, admin: UpdateAdmin): Promise<ApiResponse<Admin>> => {
        const response = await fetch(`http://localhost:3000/api/v1/admins/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(admin),
        });
        return response.json();
    },
    deleteAdmin: async (id: Number): Promise<ApiResponse<void>> => {
        const response = await fetch(`http://localhost:3000/api/v1/admins/${id}`, {
            method: "DELETE",
        });
        return response.json();
    },
};

export default AdminsAPI;
