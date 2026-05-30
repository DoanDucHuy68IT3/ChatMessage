export class UserDTO {
    id!: number;
    name!: string;
    email!: string;
    password!: string;
    isActive!: boolean;
    isReport!: boolean;
    isBlock!: boolean;
    createdAt!: string;
    updatedAt!: string;
    preferences!: string;

    constructor(data: any) {
        this.id = data.id;
        this.name = data.name;
        this.email = data.email;
        this.password = data.password;
        this.isActive = data.isActive;
        this.isReport = data.isReport;
        this.isBlock = data.isBlock;
        this.createdAt = data.createdAt;
        this.updatedAt = data.updatedAt;
        this.preferences = data.preferences;
    }
}