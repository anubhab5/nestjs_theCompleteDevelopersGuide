import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateMessageDto } from './dtos/create-message.dt';
import { MessageService } from './messages.service';

@Controller('messages')
export class MessagesController {

    constructor(private messageService: MessageService) { /** */ }

    /**
     * Method to get the list of messages
     * @returns 
     */
    @Get()
    public listMessages() {
        return this.messageService.listMessages();
    }

    /**
     * Method to create a new message
     * @param body message body
     */
    @Post()
    public createMessage(@Body() body: CreateMessageDto) {
        return this.messageService.createMessage(body.content);
    }

    /**
     * Method to get a message based on id
     * @param id 
     * @returns 
     */
    @Get('/:id')
    public getMessage(@Param('id') id: string) {
        return this.messageService.findOne(id);
    }

}
