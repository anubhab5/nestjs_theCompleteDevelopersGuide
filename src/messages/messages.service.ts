import { Injectable } from "@nestjs/common";
import { MessagesRepository } from "./messages.repository";


@Injectable()
export class MessageService {


    constructor(private msgRepo: MessagesRepository) { /** */ }

    /**
     * 
     */
    public listMessages() { 
        return this.msgRepo.findAll();
    }

    /**
     * 
     * @param content 
     * @returns 
     */
    public createMessage(content: string) {
        return this.msgRepo.create(content);
    }

    /**
     * 
     * @param id 
     * @returns 
     */
    public findOne(id: string) {
        return this.msgRepo.findOne(id);
    }

}