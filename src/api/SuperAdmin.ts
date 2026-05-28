import { type ApiResponse } from "@/models/Response";
import { type CreateSuperAdmin, type UpdateSuperAdmin, type SuperAdmin } from "@/models/SuperAdmin";
import throttle from "lodash.throttle";

const SuperAdminsAPI = {
    fetch: throttle(async (url: string, options?: RequestInit): Promise<ApiResponse<any>> => {
        console.log("Hello!");
        const response = await fetch(url, options);
        return response.json();
    }, 10),
    getSuperAdmins: async (): Promise<ApiResponse<SuperAdmin[]>> => {
        return SuperAdminsAPI.fetch("http://localhost:3000/api/v1/super-admins");
    },
    getSuperAdmin: async (id: Number): Promise<ApiResponse<SuperAdmin>> => {
        return SuperAdminsAPI.fetch(`http://localhost:3000/api/v1/super-admins/${id}`);
    },
    createSuperAdmin: async (superAdmin: CreateSuperAdmin): Promise<ApiResponse<SuperAdmin>> => {
        return SuperAdminsAPI.fetch("http://localhost:3000/api/v1/super-admins", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(superAdmin),
        });
    },
    updateSuperAdmin: async (id: Number, superAdmin: UpdateSuperAdmin): Promise<ApiResponse<SuperAdmin>> => {
        return SuperAdminsAPI.fetch(`http://localhost:3000/api/v1/super-admins/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(superAdmin),
        });
    },
    deleteSuperAdmin: async (id: Number): Promise<ApiResponse<void>> => {
        return SuperAdminsAPI.fetch(`http://localhost:3000/api/v1/super-admins/${id}`, {
            method: "DELETE",
        });
    },
};

export default SuperAdminsAPI;
