'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Users, Building2, Briefcase, FileText, ClipboardList, TrendingUp } from 'lucide-react';
import api from '@/lib/api';

interface AdminStats {
    totalUsers: number;
    totalCandidates: number;
    totalEmployers: number;
    totalJobs: number;
    totalActiveJobs: number;
    totalApplications: number;
    totalCvs: number;
}

export default function AdminStatsPage() {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get('/admin/stats');
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-8 w-64" />
                <div className="grid gap-4 md:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-32" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Thống kê hệ thống</h1>
                <p className="text-muted-foreground">Tổng quan về hoạt động của nền tảng</p>
            </div>

            {/* User Stats */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Người dùng</h2>
                <div className="grid gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Tổng người dùng</CardTitle>
                            <Users className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{stats?.totalUsers || 0}</div>
                            <p className="text-xs text-muted-foreground">Tất cả tài khoản</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Ứng viên</CardTitle>
                            <Users className="h-5 w-5 text-primary" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-primary">{stats?.totalCandidates || 0}</div>
                            <p className="text-xs text-muted-foreground">Tài khoản ứng viên</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Nhà tuyển dụng</CardTitle>
                            <Building2 className="h-5 w-5 text-orange-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-orange-500">{stats?.totalEmployers || 0}</div>
                            <p className="text-xs text-muted-foreground">Tài khoản nhà tuyển dụng</p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Content Stats */}
            <div>
                <h2 className="text-xl font-semibold mb-4">Nội dung</h2>
                <div className="grid gap-4 md:grid-cols-4">
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Tổng việc làm</CardTitle>
                            <Briefcase className="h-5 w-5 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold">{stats?.totalJobs || 0}</div>
                            <p className="text-xs text-muted-foreground">Tin tuyển dụng</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Đang hoạt động</CardTitle>
                            <TrendingUp className="h-5 w-5 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-green-500">{stats?.totalActiveJobs || 0}</div>
                            <p className="text-xs text-muted-foreground">Tin đang tuyển</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">CV</CardTitle>
                            <FileText className="h-5 w-5 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-blue-500">{stats?.totalCvs || 0}</div>
                            <p className="text-xs text-muted-foreground">CV đã upload</p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Đơn ứng tuyển</CardTitle>
                            <ClipboardList className="h-5 w-5 text-purple-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-3xl font-bold text-purple-500">{stats?.totalApplications || 0}</div>
                            <p className="text-xs text-muted-foreground">Tổng đơn ứng tuyển</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
