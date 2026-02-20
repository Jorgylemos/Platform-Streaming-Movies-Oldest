export class CantPerformThisAction extends Error {

    private status: number;

    constructor() {
        super("")
        this.status = 401;
        this.message = "Você não pode fazer esta ação!"
        this.name = "CantPerformThisAction"
    }
}