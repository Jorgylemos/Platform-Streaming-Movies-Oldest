export class InvalidCookie extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 405
        this.message = "Cookie Inválido"
        this.name = "InvalidCookie"
    }
}
export class NoDataFound extends Error {
    public status: number;

    constructor() {
        super()
        this.status = 404
        this.message = "Nenhum dado encontrado"
        this.name = "NoDataFound"
    }
}