'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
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
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from '@/components/ui/sheet';
import {
    ArrowLeft,
    Users,
    TrendingUp,
    MoreVertical,
    Eye,
    FileText,
    CheckCircle,
    XCircle,
    Search,
    SortDesc,
    Mail,
    Phone,
    Loader2,
    ExternalLink,
} from 'lucide-react';
import api from '@/lib/api';
import { Application, Job, Cv } from '@/types';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import 'dayjs/locale/vi';

dayjs.locale('vi');

const statusConfig = {
    pending: { label: 'Chờ xử lý', variant: 'outline' as const, className: 'text-yellow-600 border-yellow-600' },
    accepted: { label: 'Đã chấp nhận', variant: 'outline' as const, className: 'text-green-600 border-green-600' },
    rejected: { label: 'Từ chối', variant: 'outline' as const, className: 'text-red-600 border-red-600' },
};

export default function ApplicantsPage() {
    const params = useParams();
    const router = useRouter();
    const jobId = params.id as string;

    const [job, setJob] = useState<Job | null>(null);
    const [applications, setApplications] = useState<Application[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedApp, setSelectedApp] = useState<Application | null>(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);

    // Filters
    const [statusFilter, setStatusFilter] = useState('all');
    const [sortBy, setSortBy] = useState('newest');
    const [minMatch, setMinMatch] = useState('');
    const [parsingIds, setParsingIds] = useState<string[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [jobRes, appsRes] = await Promise.all([
                    api.get<Job>(`/jobs/${jobId}`),
                    api.get(`/applications/job/${jobId}`, {
                        params: {
                            status: statusFilter !== 'all' ? statusFilter : undefined,
                            sort: sortBy,
                            matchMin: minMatch || undefined,
                        },
                    }),
                ]);
                setJob(jobRes.data);
                setApplications(appsRes.data.data || appsRes.data);
            } catch (error) {
                toast.error('Không tìm thấy tin tuyển dụng');
                router.push('/employer/jobs');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [jobId, statusFilter, sortBy, minMatch]);

    const handleUpdateStatus = async (appId: string, status: 'accepted' | 'rejected') => {
        try {
            await api.put(`/applications/${appId}/status`, { status });
            toast.success(status === 'accepted' ? 'Đã chấp nhận ứng viên' : 'Đã từ chối ứng viên');
            // Refresh
            const response = await api.get(`/applications/job/${jobId}`);
            setApplications(response.data.data || response.data);
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Thao tác thất bại');
        }
    };

    const handleViewDetails = (app: Application) => {
        setSelectedApp(app);
        setViewDialogOpen(true);
    };

    const handleManualParse = async (app: Application) => {
        if (!app.cvId || parsingIds.includes(app.cvId)) return;

        setParsingIds((prev) => [...prev, app.cvId]);
        try {
            await api.post(`/cv/${app.cvId}/parse`);
            toast.info('Đã bắt đầu phân tích CV. Vui lòng chờ trong giây lát...');

            // Poll for results after 5 seconds
            setTimeout(async () => {
                const appsRes = await api.get(`/applications/job/${jobId}`);
                setApplications(appsRes.data.data || appsRes.data);
                setParsingIds((prev) => prev.filter((id) => id !== app.cvId));
                toast.success('Đã cập nhật dữ liệu phân tích');
            }, 8000);
        } catch (error: any) {
            setParsingIds((prev) => prev.filter((id) => id !== app.cvId));
            toast.error(error.response?.data?.message || 'Không thể bắt đầu phân tích');
        }
    };

    // Stats
    const stats = {
        total: applications.length,
        pending: applications.filter((a) => a.status === 'pending').length,
        accepted: applications.filter((a) => a.status === 'accepted').length,
        avgMatch: applications.length
            ? Math.round(applications.reduce((sum, a) => sum + a.matchScore, 0) / applications.length)
            : 0,
    };

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-8 w-64" />
                <div className="grid gap-4 md:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Skeleton key={i} className="h-24" />
                    ))}
                </div>
                <Skeleton className="h-96" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <Button variant="ghost" className="mb-2" onClick={() => router.back()}>
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Quay lại
                </Button>
                <h1 className="text-3xl font-bold">Ứng viên: {job?.title}</h1>
                <p className="text-muted-foreground">Xem và quản lý các ứng viên ứng tuyển</p>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-4">
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Tổng ứng viên</p>
                                <p className="text-2xl font-bold">{stats.total}</p>
                            </div>
                            <Users className="h-8 w-8 text-muted-foreground" />
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Chờ xử lý</p>
                            <p className="text-2xl font-bold text-yellow-600">{stats.pending}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div>
                            <p className="text-sm text-muted-foreground">Đã chấp nhận</p>
                            <p className="text-2xl font-bold text-green-600">{stats.accepted}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-muted-foreground">Match TB</p>
                                <p className="text-2xl font-bold text-primary">{stats.avgMatch}%</p>
                            </div>
                            <TrendingUp className="h-8 w-8 text-muted-foreground" />
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Trạng thái" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Tất cả</SelectItem>
                        <SelectItem value="pending">Chờ xử lý</SelectItem>
                        <SelectItem value="accepted">Đã chấp nhận</SelectItem>
                        <SelectItem value="rejected">Từ chối</SelectItem>
                    </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sắp xếp" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="newest">Mới nhất</SelectItem>
                        <SelectItem value="match_desc">Match cao nhất</SelectItem>
                    </SelectContent>
                </Select>

                <Input
                    placeholder="Match tối thiểu (%)"
                    type="number"
                    min="0"
                    max="100"
                    className="w-[150px]"
                    value={minMatch}
                    onChange={(e) => setMinMatch(e.target.value)}
                />
            </div>

            {/* Applicants Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Danh sách ứng viên</CardTitle>
                </CardHeader>
                <CardContent>
                    {applications.length > 0 ? (
                        <div className="rounded-md border">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Ứng viên</TableHead>
                                        <TableHead>Email</TableHead>
                                        <TableHead>Kỹ năng</TableHead>
                                        <TableHead>Match Score</TableHead>
                                        <TableHead>Ngày nộp</TableHead>
                                        <TableHead>Trạng thái</TableHead>
                                        <TableHead></TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {applications.map((app) => (
                                        <TableRow key={app.id}>
                                            <TableCell className="font-medium">
                                                {app.candidate?.name ? (
                                                    app.candidate.name
                                                ) : parsingIds.includes(app.cvId) ? (
                                                    <div className="flex items-center gap-2 text-blue-600 animate-pulse">
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                        <span className="text-xs italic">Đang phân tích...</span>
                                                    </div>
                                                ) : !app.isParsed ? (
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        className="h-7 text-xs border-dashed text-primary hover:bg-primary/5"
                                                        onClick={() => handleManualParse(app)}
                                                    >
                                                        <TrendingUp className="h-3 w-3 mr-1" />
                                                        Phân tích AI
                                                    </Button>
                                                ) : (
                                                    <span className="text-muted-foreground italic">Ứng viên</span>
                                                )}
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {app.candidate?.email || 'N/A'}
                                            </TableCell>
                                            <TableCell>
                                                <div className="flex flex-wrap gap-1 max-w-[200px]">
                                                    {app.skills?.slice(0, 3).map((skill, i) => (
                                                        <Badge key={i} variant="secondary" className="text-xs">
                                                            {skill}
                                                        </Badge>
                                                    ))}
                                                    {(app.skills?.length || 0) > 3 && (
                                                        <Badge variant="secondary" className="text-xs">
                                                            +{(app.skills?.length || 0) - 3}
                                                        </Badge>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <span
                                                    className={`font-bold ${app.matchScore >= 70
                                                        ? 'text-green-600'
                                                        : app.matchScore >= 50
                                                            ? 'text-yellow-600'
                                                            : 'text-red-600'
                                                        }`}
                                                >
                                                    {app.matchScore}%
                                                </span>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground">
                                                {dayjs(app.appliedAt).format('DD/MM/YYYY')}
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
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon">
                                                            <MoreVertical className="h-4 w-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end">
                                                        <DropdownMenuItem onClick={() => handleViewDetails(app)}>
                                                            <Eye className="mr-2 h-4 w-4" />
                                                            Xem chi tiết
                                                        </DropdownMenuItem>
                                                        {app.status === 'pending' && (
                                                            <>
                                                                <DropdownMenuItem onClick={() => handleUpdateStatus(app.id, 'accepted')}>
                                                                    <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
                                                                    Chấp nhận
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => handleUpdateStatus(app.id, 'rejected')}>
                                                                    <XCircle className="mr-2 h-4 w-4 text-red-600" />
                                                                    Từ chối
                                                                </DropdownMenuItem>
                                                            </>
                                                        )}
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
                            <Users className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Chưa có ứng viên</h3>
                            <p className="text-muted-foreground">
                                Chưa có ai ứng tuyển vào vị trí này
                            </p>
                        </div>
                    )}
                </CardContent>
            </Card>


            {/* View Details Sheet */}
            <Sheet open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
                <SheetContent side="right" className="w-full sm:max-w-3xl overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>Chi tiết ứng viên</SheetTitle>
                        <SheetDescription>
                            Thông tin từ CV của ứng viên
                        </SheetDescription>
                    </SheetHeader>

                    {selectedApp && (
                        <div className="space-y-6 mt-6">
                            {/* Candidate Summary */}
                            <div className="space-y-4 pb-6 border-b">
                                <div className="flex items-center gap-3">
                                    <div className="h-12 w-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-lg">
                                        {selectedApp.candidate?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{selectedApp.candidate?.name || 'N/A'}</h3>
                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                            <span>{selectedApp.candidate?.email || 'N/A'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Số điện thoại</p>
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-3 w-3" />
                                            <span className="text-sm">{selectedApp.candidate?.phone || 'N/A'}</span>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Match Score</p>
                                        <div className="flex items-center gap-2">
                                            <TrendingUp className="h-3 w-3" />
                                            <span
                                                className={`text-sm font-bold ${selectedApp.matchScore >= 70
                                                    ? 'text-green-600'
                                                    : selectedApp.matchScore >= 50
                                                        ? 'text-yellow-600'
                                                        : 'text-red-600'
                                                    }`}
                                            >
                                                {selectedApp.matchScore}%
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {selectedApp.candidate?.location && (
                                    <div className="space-y-1">
                                        <p className="text-xs text-muted-foreground">Địa chỉ</p>
                                        <p className="text-sm">{selectedApp.candidate.location}</p>
                                    </div>
                                )}
                            </div>

                            {/* Skills */}
                            {selectedApp.skills && selectedApp.skills.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                        <div className="h-1 w-1 bg-primary rounded-full"></div>
                                        Kỹ năng
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedApp.skills.map((skill, i) => (
                                            <Badge key={i} variant="secondary" className="px-3 py-1">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Extracted Positions & Organizations */}
                            {(selectedApp.candidate?.positions?.length || 0) > 0 && (
                                <div>
                                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                        <div className="h-1 w-1 bg-primary rounded-full"></div>
                                        Vị trí & Công ty
                                    </h4>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedApp.candidate?.positions?.map((pos, i) => (
                                            <Badge key={`p-${i}`} variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                                {pos}
                                            </Badge>
                                        ))}
                                        {selectedApp.candidate?.organizations?.map((org, i) => (
                                            <Badge key={`o-${i}`} variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                                                {org}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Work Experience Detailed */}
                            {selectedApp.candidate?.experience && selectedApp.candidate.experience.length > 0 && (
                                <div>
                                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                        <div className="h-1 w-1 bg-primary rounded-full"></div>
                                        Kinh nghiệm làm việc
                                    </h4>
                                    <div className="space-y-4">
                                        {selectedApp.candidate.experience.map((exp: any, i: number) => (
                                            <div key={i} className="text-sm bg-slate-50 p-3 rounded-lg border">
                                                {typeof exp === 'string' ? (
                                                    <p>{exp}</p>
                                                ) : (
                                                    <>
                                                        <div className="flex justify-between items-start mb-1">
                                                            <span className="font-bold text-slate-900">{exp.title || 'N/A'}</span>
                                                            <Badge variant="outline" className="text-xs font-normal text-muted-foreground whitespace-nowrap ml-2">
                                                                {exp.date || 'N/A'}
                                                            </Badge>
                                                        </div>
                                                        <p className="text-blue-600 font-medium text-xs mb-2">{exp.company}</p>
                                                        <p className="text-slate-600 text-xs leading-relaxed">{exp.description}</p>
                                                    </>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Education */}
                            {((selectedApp.candidate?.schools?.length || 0) > 0 || (selectedApp.candidate?.degrees?.length || 0) > 0) && (
                                <div>
                                    <h4 className="font-semibold text-sm mb-3 flex items-center gap-2">
                                        <div className="h-1 w-1 bg-primary rounded-full"></div>
                                        Học vấn
                                    </h4>
                                    <ul className="space-y-2">
                                        {selectedApp.candidate?.schools?.map((school, i) => (
                                            <li key={`s-${i}`} className="flex items-start gap-2 text-sm">
                                                <div className="mt-1.5 h-1.5 w-1.5 rounded-full bg-slate-400 shrink-0" />
                                                <span className="font-medium text-slate-700 py-0.5">{school}</span>
                                            </li>
                                        ))}
                                        {selectedApp.candidate?.degrees?.map((degree, i) => (
                                            <li key={`d-${i}`} className="flex items-start gap-2 text-sm text-muted-foreground ml-3">
                                                <span className="italic block bg-slate-100 px-2 py-0.5 rounded">- {degree}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="flex flex-col gap-3 pt-6 border-t mt-6">
                                {selectedApp.cv?.fileUrl && (
                                    <Button
                                        variant="outline"
                                        className="w-full bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100"
                                        onClick={() => {
                                            const fileUrl = `${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}${selectedApp.cv?.fileUrl}`;
                                            const isDoc = fileUrl.endsWith('.doc') || fileUrl.endsWith('.docx');
                                            if (isDoc) {
                                                // Use Google Docs Viewer for Word files
                                                window.open(`https://docs.google.com/viewer?url=${encodeURIComponent(fileUrl)}&embedded=true`, '_blank');
                                            } else {
                                                window.open(fileUrl, '_blank');
                                            }
                                        }}
                                    >
                                        <ExternalLink className="mr-2 h-4 w-4" />
                                        Xem CV gốc
                                    </Button>
                                )}

                                {selectedApp.status === 'pending' && (
                                    <div className="grid grid-cols-2 gap-3">
                                        <Button
                                            onClick={() => handleUpdateStatus(selectedApp.id, 'accepted')}
                                            className="bg-green-600 hover:bg-green-700"
                                        >
                                            <CheckCircle className="mr-2 h-4 w-4" />
                                            Chấp nhận
                                        </Button>
                                        <Button
                                            variant="outline"
                                            onClick={() => handleUpdateStatus(selectedApp.id, 'rejected')}
                                            className="text-red-600 border-red-200 hover:bg-red-50 hover:text-red-700"
                                        >
                                            <XCircle className="mr-2 h-4 w-4" />
                                            Từ chối
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </SheetContent>
            </Sheet>
        </div>
    );
}
