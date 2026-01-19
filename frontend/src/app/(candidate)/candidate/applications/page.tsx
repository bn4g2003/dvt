'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { ClipboardList, Building2, Calendar, TrendingUp, ExternalLink } from 'lucide-react';
import api from '@/lib/api';
import { Application } from '@/types';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

dayjs.locale('vi');

const statusConfig = {
    pending: { label: 'Chờ xử lý', variant: 'outline' as const, className: 'text-yellow-600 border-yellow-600' },
    accepted: { label: 'Đã chấp nhận', variant: 'outline' as const, className: 'text-green-600 border-green-600' },
    rejected: { label: 'Từ chối', variant: 'outline' as const, className: 'text-red-600 border-red-600' },
};

function ApplicationsSkeleton() {
    return (
        <div className="space-y-4">
            {[1, 2, 3].map((i) => (
                <Card key={i}>
                    <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                            <Skeleton className="h-12 w-12 rounded" />
                            <div className="flex-1 space-y-2">
                                <Skeleton className="h-5 w-48" />
                                <Skeleton className="h-4 w-32" />
                            </div>
                            <Skeleton className="h-8 w-24" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}

export default function CandidateApplicationsPage() {
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const response = await api.get('/applications/my');
                setApplications(response.data.data || response.data);
            } catch (error) {
                console.error('Failed to fetch applications:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);

    // Stats
    const stats = {
        total: applications.length,
        pending: applications.filter((a) => a.status === 'pending').length,
        accepted: applications.filter((a) => a.status === 'accepted').length,
        rejected: applications.filter((a) => a.status === 'rejected').length,
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Đơn ứng tuyển của tôi</h1>
                <p className="text-muted-foreground">Theo dõi trạng thái các đơn bạn đã nộp</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Tổng đơn</p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <ClipboardList className="h-8 w-8 text-muted-foreground" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Chờ xử lý</p>
                                <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Đã chấp nhận</p>
                                <p className="text-2xl font-bold text-green-600">{stats.accepted}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Từ chối</p>
                                <p className="text-2xl font-bold text-red-600">{stats.rejected}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Applications List */}
            <Card>
                <CardHeader>
                    <CardTitle>Danh sách đơn ứng tuyển</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <ApplicationsSkeleton />
                    ) : applications.length > 0 ? (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Công việc</TableHead>
                                        <TableHead>Công ty</TableHead>
                                        <TableHead>Ngày nộp</TableHead>
                                        <TableHead>Match Score</TableHead>
                                        <TableHead>Trạng thái</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {applications.map((app) => (
                                        <TableRow key={app.id}>
                                            <TableCell className="font-medium">
                                                {app.job?.title || 'N/A'}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <Building2 className="h-4 w-4 text-muted-foreground" />
                                                    {app.job?.company?.name || 'N/A'}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <Calendar className="h-4 w-4" />
                                                    {dayjs(app.appliedAt).format('DD/MM/YYYY')}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex items-center gap-2">
                                                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                                                    <span className={`font-medium ${app.matchScore >= 70 ? 'text-green-600' :
                                                            app.matchScore >= 50 ? 'text-yellow-600' : 'text-red-600'
                                                        }`}>
                                                        {app.matchScore}%
                                                    </span>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={statusConfig[app.status]?.variant}
                                                    className={statusConfig[app.status]?.className}
                                                >
                                                    {statusConfig[app.status]?.label}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                {app.job && (
                                                    <Button variant="ghost" size="sm" asChild>
                                                        <Link href={`/jobs/${app.jobId}`}>
                                                            <ExternalLink className="h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <ClipboardList className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Chưa có đơn ứng tuyển</h3>
                            <p className="text-muted-foreground mb-4">
                                Bắt đầu tìm kiếm và ứng tuyển công việc phù hợp
                            </p>
                            <Button asChild>
                                <Link href="/jobs">Tìm việc ngay</Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
