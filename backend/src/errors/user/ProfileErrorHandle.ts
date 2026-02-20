export class UserNotFound extends Error {

    private status: number;

    constructor() {
        super("")
        this.status = 404;
        this.message = "User Not Found"
        this.name = "UserNotFound"
    }
}

export class UserAlreadyDisable extends Error {

    private status: number;

    constructor() {
        super("")
        this.status = 400;
        this.message = "User Already Disable"
        this.name = "UserAlreadyDisable"
    }
}