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
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Briefcase,
    Plus,
    Users,
    MoreVertical,
    Eye,
    Pencil,
    Trash2,
    Power,
    PowerOff,
} from 'lucide-react';
import api from '@/lib/api';
import { Job } from '@/types';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

dayjs.locale('vi');

export default function EmployerJobsPage() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchJobs = async () => {
        try {
            const response = await api.get('/jobs/my');
            setJobs(response.data.data || response.data);
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, []);

    const handleToggleStatus = async (job: Job) => {
        try {
            await api.put(`/jobs/${job.id}`, { isActive: !job.isActive });
            toast.success(job.isActive ? 'Đã đóng tin' : 'Đã mở lại tin');
            fetchJobs();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Thao tác thất bại');
        }
    };

    const handleDelete = async (jobId: string) => {
        if (!confirm('Bạn có chắc muốn xóa tin tuyển dụng này?')) return;

        try {
            await api.delete(`/jobs/${jobId}`);
            toast.success('Đã xóa tin tuyển dụng');
            fetchJobs();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Xóa thất bại');
        }
    };

    // Stats
    const stats = {
        total: jobs.length,
        active: jobs.filter((j) => j.isActive).length,
        inactive: jobs.filter((j) => !j.isActive).length,
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Quản lý tin tuyển dụng</h1>
                    <p className="text-muted-foreground">Tạo và quản lý các tin tuyển dụng của công ty</p>
                </div>
                <Button asChild>
                    <Link href="/employer/jobs/new">
                        <Plus className="mr-2 h-4 w-4" />
                        Đăng tin mới
                    </Link>
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Tổng tin</p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <Briefcase className="h-8 w-8 text-muted-foreground" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Đang hoạt động</p>
                                <p className="text-2xl font-bold text-green-600">{stats.active}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Đã đóng</p>
                                <p className="text-2xl font-bold text-muted-foreground">{stats.inactive}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Jobs Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Danh sách tin tuyển dụng</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-16 w-full" />
                            ))}
                        </div>
                    ) : jobs.length > 0 ? (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Tiêu đề</TableHead>
                                        <TableHead>Cấp bậc</TableHead>
                                        <TableHead>Ứng viên</TableHead>
                                        <TableHead>Trạng thái</TableHead>
                                        <TableHead>Ngày đăng</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {jobs.map((job) => (
                                        <TableRow key={job.id}>
                                            <TableCell className="font-medium">{job.title}</TableCell>
                                            <TableCell>
                                                <Badge variant="secondary" className="capitalize">
                                                    {job.level}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Link
                                                    href={`/employer/jobs/${job.id}/applicants`}
                                                    className="flex items-center gap-1 text-primary hover:underline"
                                                >
                                                    <Users className="h-4 w-4" />
                                                    Xem
                                                </Link>
                                            </TableCell>
                                            <TableCell>
                                                <Badge variant={job.isActive ? 'default' : 'secondary'}>
                                                    {job.isActive ? 'Đang tuyển' : 'Đã đóng'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {dayjs(job.createdAt).format('DD/MM/YYYY')}
                                            </TableCell>
                                            <TableCell>
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/jobs/${job.id}`}>
                                                                <Eye className="mr-2 h-4 w-4" />
                                                                Xem tin
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/employer/jobs/${job.id}/applicants`}>
                                                                <Users className="mr-2 h-4 w-4" />
                                                                Xem ứng viên
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem asChild>
                                                            <Link href={`/employer/jobs/${job.id}/edit`}>
                                                                <Pencil className="mr-2 h-4 w-4" />
                                                                Sửa tin
                                                            </Link>
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => handleToggleStatus(job)}>
                                                            {job.isActive ? (
                                                                <>
                                                                    <PowerOff className="mr-2 h-4 w-4" />
                                                                    Đóng tin
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <Power className="mr-2 h-4 w-4" />
                                                                    Mở lại
                                                                </>
                                                            )}
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            className="text-destructive"
                                                            onClick={() => handleDelete(job.id)}
                                                        >
                                                            <Trash2 className="mr-2 h-4 w-4" />
                                                            Xóa tin
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Chưa có tin tuyển dụng</h3>
                            <p className="text-muted-foreground mb-4">
                                Bắt đầu đăng tin để tìm kiếm ứng viên
                            </p>
                            <Button asChild>
                                <Link href="/employer/jobs/new">Đăng tin ngay</Link>
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
