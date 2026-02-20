import { ObjectId } from 'mongodb'

class InvalidID extends Error {
    constructor() {
        super("ID Invaĺido")
        this.name = "InvalidID"
    }
}

export const checkID = async (id: string): Promise<string> => {
    if (!ObjectId.isValid(id)) {
        throw new InvalidID()
    }

    return id;
}