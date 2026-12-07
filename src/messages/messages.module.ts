/**
 * Feature module for the messages API.
 *
 * This module groups the controller and keeps the validation-related learning
 * logic scoped to the messages feature area.
 */
import { Module } from '@nestjs/common';
import { MessagesController } from './messages.controller';
import { MessageService } from './messages.service';
import { MessagesRepository } from './messages.repository';

@Module({
  controllers: [MessagesController],
  providers: [MessageService, MessagesRepository]
})
export class MessagesModule {}
