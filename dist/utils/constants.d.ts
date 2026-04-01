export declare const ROLES: {
    readonly VIEWER: "VIEWER";
    readonly ANALYST: "ANALYST";
    readonly ADMIN: "ADMIN";
};
export type Role = typeof ROLES[keyof typeof ROLES];
export declare const STATUS: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
};
export type Status = typeof STATUS[keyof typeof STATUS];
