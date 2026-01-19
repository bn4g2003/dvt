'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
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
    Users,
    Search,
    MoreVertical,
    UserCheck,
    UserX,
    Mail,
} from 'lucide-react';
import api from '@/lib/api';
import { User } from '@/types';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

dayjs.locale('vi');

const roleLabels = {
    admin: { label: 'Admin', className: 'bg-purple-100 text-purple-800' },
    employer: { label: 'Nhà tuyển dụng', className: 'bg-orange-100 text-orange-800' },
    candidate: { label: 'Ứng viên', className: 'bg-blue-100 text-blue-800' },
};

interface UsersResponse {
    data: User[];
    pagination: {
        page: number;
        total: number;
        totalPages: number;
    };
}

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

    // Filters
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');

    const fetchUsers = async (page = 1) => {
        setLoading(true);
        try {
            const params: Record<string, any> = { page, limit: 20 };
            if (search) params.search = search;
            if (roleFilter !== 'all') params.role = roleFilter;

            const response = await api.get<UsersResponse>('/admin/users', { params });
            setUsers(response.data.data);
            setPagination({
                page: response.data.pagination.page,
                total: response.data.pagination.total,
                totalPages: response.data.pagination.totalPages,
            });
        } catch (error) {
            console.error('Failed to fetch users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [roleFilter]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchUsers(1);
    };

    const handleToggleStatus = async (user: User) => {
        try {
            await api.put(`/admin/users/${user.id}`, { isActive: !user.isActive });
            toast.success(user.isActive ? 'Đã khóa tài khoản' : 'Đã mở khóa tài khoản');
            fetchUsers(pagination.page);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Thao tác thất bại');
        }
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Quản lý người dùng</h1>
                <p className="text-muted-foreground">Xem và quản lý tài khoản người dùng</p>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4">
                <form onSubmit={handleSearch} className="flex gap-2 flex-1 max-w-md">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Tìm theo email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Button type="submit">Tìm</Button>
                </form>

                <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Lọc theo role" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="candidate">Ứng viên</SelectItem>
                        <SelectItem value="employer">Nhà tuyển dụng</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Users Table */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Danh sách người dùng ({pagination.total})
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <Skeleton key={i} className="h-16 w-full" />
                            ))}
                        </div>
                    ) : users.length > 0 ? (
                        <>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Email</TableHead>
                                            <TableHead>Role</TableHead>
                                            <TableHead>Trạng thái</TableHead>
                                            <TableHead>Ngày tạo</TableHead>
                                            <TableHead></TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {users.map((user) => (
                                            <TableRow key={user.id}>
                                                <TableCell>
                                                    <div className="flex items-center gap-2">
                                                        <Mail className="h-4 w-4 text-muted-foreground" />
                                                        <span className="font-medium">{user.email}</span>
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge className={roleLabels[user.role]?.className}>
                                                        {roleLabels[user.role]?.label}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell>
                                                    <Badge variant={user.isActive ? 'default' : 'secondary'}>
                                                        {user.isActive ? 'Hoạt động' : 'Đã khóa'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="text-muted-foreground">
                                                    {dayjs(user.createdAt).format('DD/MM/YYYY HH:mm')}
                                                </TableCell>
                                                <TableCell>
                                                    {user.role !== 'admin' && (
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon">
                                                                    <MoreVertical className="h-4 w-4" />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end">
                                                                <DropdownMenuItem onClick={() => handleToggleStatus(user)}>
                                                                    {user.isActive ? (
                                                                        <>
                                                                            <UserX className="mr-2 h-4 w-4 text-red-600" />
                                                                            Khóa tài khoản
                                                                        </>
                                                                    ) : (
                                                                        <>
                                                                            <UserCheck className="mr-2 h-4 w-4 text-green-600" />
                                                                            Mở khóa
                                                                        </>
                                                                    )}
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    )}
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="flex justify-center gap-2 mt-4">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={pagination.page <= 1}
                                        onClick={() => fetchUsers(pagination.page - 1)}
                                    >
                                        Trước
                                    </Button>
                                    <span className="flex items-center px-4 text-sm">
                                        Trang {pagination.page} / {pagination.totalPages}
                                    </span>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={pagination.page >= pagination.totalPages}
                                        onClick={() => fetchUsers(pagination.page + 1)}
                                    >
                                        Sau
                                    </Button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12">
                            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Không tìm thấy người dùng</h3>
                            <p className="text-muted-foreground">
                                Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
