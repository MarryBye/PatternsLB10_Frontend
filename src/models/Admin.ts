export type BaseAdmin = {
    user_id: number;
}

export type CreateAdmin = BaseAdmin;
export type UpdateAdmin = Partial<CreateAdmin>;

export type Admin = BaseAdmin & {
    id: number;
    created_at: Date;
}