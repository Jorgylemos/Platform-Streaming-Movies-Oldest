export class UserAlreadyExists extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 409
        this.message = "Usuário já existe"
        this.name = "UserAlreadyExists"
    }
}