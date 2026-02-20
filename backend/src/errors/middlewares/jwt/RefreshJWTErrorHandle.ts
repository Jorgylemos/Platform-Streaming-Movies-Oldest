export class NoTokenFound extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 404
        this.message = "Token não encontrado"
        this.name = "NoTokenFound"
    }
}
export class NoUserData extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 404
        this.message = "Não há nenhum dado"
        this.name = "NoUserData"
    }
}
export class UserDataNotFound extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 404
        this.message = "Nenhum dado de usuário encontrado"
        this.name = "UserDataNotFound"
    }
}
export class InvalidToken extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 405
        this.message = "Token Inválido"
        this.name = "InvalidToken"
    }
}