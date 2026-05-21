import { type ApiResponse } from "@/models/Response";
import { type CreateSuperAdmin, type UpdateSuperAdmin, type SuperAdmin } from "@/models/SuperAdmin";

const SuperAdminsAPI = {
    getSuperAdmins: async (): Promise<ApiResponse<SuperAdmin[]>> => {
        const response = await fetch("http://localhost:3000/api/v1/super-admins");
        return response.json();
    },
    getSuperAdmin: async (id: Number): Promise<ApiResponse<SuperAdmin>> => {
        const response = await fetch(`http://localhost:3000/api/v1/super-admins/${id}`);
        return response.json();
    },
    createSuperAdmin: async (superAdmin: CreateSuperAdmin): Promise<ApiResponse<SuperAdmin>> => {
        const response = await fetch("http://localhost:3000/api/v1/super-admins", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(superAdmin),
        });
        return response.json();
    },
    updateSuperAdmin: async (id: Number, superAdmin: UpdateSuperAdmin): Promise<ApiResponse<SuperAdmin>> => {
        const response = await fetch(`http://localhost:3000/api/v1/super-admins/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(superAdmin),
        });
        return response.json();
    },
    deleteSuperAdmin: async (id: Number): Promise<ApiResponse<void>> => {
        const response = await fetch(`http://localhost:3000/api/v1/super-admins/${id}`, {
            method: "DELETE",
        });
        return response.json();
    },
};

export default SuperAdminsAPI;
