export class AdminInternalError extends Error {
    private status: number;

    constructor() {
        super();
        this.status = 500;
        this.message = "Houve um erro interno";
        this.name = "AdminInternalError";
    }
}

export class NotHavePermission extends Error {
    private status: number;

    constructor() {
        super();
        this.status = 401;
        this.message = "Você não tem permissão para esta ação.";
        this.name = "NotHavePermission";
    }
}