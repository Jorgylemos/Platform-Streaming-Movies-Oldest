export class UserDontExists extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 404;
        this.message = "Usuário não existe"
        this.name = "UserDontExists"
    }
}

export class InvalidEmailPwd extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 400;
        this.message = "Email ou senha inválidos"
        this.name = "InvalidEmailPwd"
    }
}
