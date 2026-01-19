import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notification } from '../../entities/notification.entity';

@Injectable()
export class NotificationsService {
    constructor(
        @InjectRepository(Notification)
        private notificationsRepository: Repository<Notification>,
    ) { }

    async create(userId: string, title: string, message: string, type?: string, relatedId?: string) {
        const notification = this.notificationsRepository.create({
            userId,
            title,
            message,
            type,
            relatedId,
        });
        return this.notificationsRepository.save(notification);
    }

    async findByUser(userId: string) {
        return this.notificationsRepository.find({
            where: { userId },
            order: { createdAt: 'DESC' },
            take: 20,
        });
    }

    async markAsRead(id: string, userId: string) {
        await this.notificationsRepository.update({ id, userId }, { isRead: true });
        return { success: true };
    }

    async markAllAsRead(userId: string) {
        await this.notificationsRepository.update({ userId }, { isRead: true });
        return { success: true };
    }
}
