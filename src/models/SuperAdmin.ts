export type BaseSuperAdmin = {
    user_id: number;
}

export type CreateSuperAdmin = BaseSuperAdmin;
export type UpdateSuperAdmin = Partial<CreateSuperAdmin>;

export type SuperAdmin = BaseSuperAdmin & {
    id: number;
    created_at: Date;
}