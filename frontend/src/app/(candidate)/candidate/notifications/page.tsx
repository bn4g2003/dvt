'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCircle2, Loader2, Mail, MailOpen } from 'lucide-react';
import api from '@/lib/api';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';
import { toast } from 'sonner';

dayjs.extend(relativeTime);
dayjs.locale('vi');

interface Notification {
    id: string;
    title: string;
    message: string;
    isRead: boolean;
    createdAt: string;
    type: string;
    relatedId?: string;
}

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchNotifications = async () => {
        try {
            const response = await api.get('/notifications');
            setNotifications(response.data);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, []);

    const markAsRead = async (id: string) => {
        try {
            await api.post(`/notifications/${id}/read`);
            setNotifications(prev =>
                prev.map(n => n.id === id ? { ...n, isRead: true } : n)
            );
        } catch (error) {
            console.error('Failed to mark as read:', error);
        }
    };

    const markAllAsRead = async () => {
        try {
            await api.post('/notifications/read-all');
            setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
            toast.success('Đã đánh dấu tất cả là đã đọc');
        } catch (error) {
            console.error('Failed to mark all as read:', error);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Thông báo</h1>
                    <p className="text-muted-foreground">
                        Cập nhật các thông tin mới nhất về đơn ứng tuyển của bạn
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={markAllAsRead} disabled={notifications.length === 0}>
                    <CheckCircle2 className="mr-2 h-4 w-4" />
                    Đọc tất cả
                </Button>
            </div>

            <div className="space-y-4">
                {loading ? (
                    <div className="flex justify-center py-12">
                        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                    </div>
                ) : notifications.length > 0 ? (
                    notifications.map((notification) => (
                        <Card
                            key={notification.id}
                            className={`transition-all ${notification.isRead ? 'bg-background opacity-70' : 'bg-blue-50/30 border-blue-100 shadow-sm'}`}
                            onClick={() => !notification.isRead && markAsRead(notification.id)}
                        >
                            <CardContent className="p-4 flex gap-4">
                                <div className={`mt-1 p-2 rounded-full ${notification.isRead ? 'bg-gray-100 text-gray-400' : 'bg-blue-100 text-blue-600'}`}>
                                    {notification.isRead ? <MailOpen className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
                                </div>
                                <div className="flex-1 space-y-1">
                                    <div className="flex items-center justify-between">
                                        <h3 className={`font-semibold ${notification.isRead ? 'text-foreground' : 'text-blue-900'}`}>
                                            {notification.title}
                                        </h3>
                                        <span className="text-xs text-muted-foreground">
                                            {dayjs(notification.createdAt).fromNow()}
                                        </span>
                                    </div>
                                    <p className="text-sm text-muted-foreground leading-relaxed">
                                        {notification.message}
                                    </p>
                                    {!notification.isRead && (
                                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">Mới</Badge>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <Bell className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Hộp thư trống</h3>
                            <p className="text-muted-foreground">
                                Bạn chưa có thông báo nào mới
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>
        </div>
    );
}
