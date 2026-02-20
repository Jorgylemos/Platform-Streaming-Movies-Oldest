export class CantReturnUsers extends Error {
    private status: number;

    constructor() {
        super();
        this.status = 400;
        this.message = "Impossível retornar os usuários";
        this.name = "CantReturnUsers";
    }
}