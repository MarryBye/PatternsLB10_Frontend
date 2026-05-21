export type BaseUser = {
    name: string;
    email: string;
}

export type CreateUser = BaseUser;
export type UpdateUser = Partial<CreateUser>;

export type User = BaseUser & {
    id: number;
    created_at: Date;
}