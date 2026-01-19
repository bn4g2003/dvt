'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, MapPin, Briefcase, DollarSign, Building2, Clock, CheckCircle2, Loader2 } from 'lucide-react';
import api from '@/lib/api';
import { Job, JobListResponse } from '@/types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';

dayjs.extend(relativeTime);
dayjs.locale('vi');

import { JobCard, JobCardSkeleton } from '@/components/jobs/JobCard';

const levels = [
    { value: 'all', label: 'Tất cả cấp độ' },
    { value: 'intern', label: 'Intern' },
    { value: 'fresher', label: 'Fresher' },
    { value: 'junior', label: 'Junior' },
    { value: 'middle', label: 'Middle' },
    { value: 'senior', label: 'Senior' },
    { value: 'lead', label: 'Lead' },
];

const workTypes = [
    { value: 'all', label: 'Tất cả hình thức' },
    { value: 'onsite', label: 'Onsite' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
];

const sortOptions = [
    { value: 'newest', label: 'Mới nhất' },
    { value: 'salary_desc', label: 'Lương cao nhất' },
];

// function moved to shared component

// Components replaced by imports

import { toast } from 'sonner';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from '@/components/ui/dialog';
import { Cv } from '@/types';

export default function CandidateJobsPage() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

    const [appliedJobIds, setAppliedJobIds] = useState<string[]>([]);
    const [cvs, setCvs] = useState<Cv[]>([]);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [selectedCvId, setSelectedCvId] = useState<string>('');
    const [applyDialogOpen, setApplyDialogOpen] = useState(false);
    const [applying, setApplying] = useState(false);

    // Filters
    const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
    const [location, setLocation] = useState(searchParams.get('location') || '');
    const [level, setLevel] = useState(searchParams.get('level') || 'all');
    const [workType, setWorkType] = useState(searchParams.get('workType') || 'all');
    const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

    const fetchJobs = async (page = 1) => {
        setLoading(true);
        try {
            const params: Record<string, any> = { page, limit: 10, sort };
            if (keyword) params.keyword = keyword;
            if (location) params.location = location;
            if (level !== 'all') params.level = level;
            if (workType !== 'all') params.workType = workType;

            const response = await api.get<JobListResponse>('/jobs', { params });
            setJobs(response.data.data);
            setPagination({
                page: response.data.pagination.page,
                total: response.data.pagination.total,
                totalPages: response.data.pagination.totalPages,
            });
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchAppliedJobs = async () => {
        try {
            const response = await api.get('/applications/my');
            const data = response.data.data || response.data;
            setAppliedJobIds(data.map((app: any) => app.job.id));
        } catch (error) {
            console.error('Failed to fetch applied jobs:', error);
        }
    };

    const fetchCvs = async () => {
        try {
            const response = await api.get('/cv/my');
            const data = response.data.data || response.data;
            setCvs(data);
            if (data.length > 0) {
                const defaultCv = data.find((cv: Cv) => cv.isDefault) || data[0];
                setSelectedCvId(defaultCv.id);
            }
        } catch (error) {
            console.error('Failed to fetch CVs:', error);
        }
    };

    useEffect(() => {
        fetchJobs();
        fetchAppliedJobs();
        fetchCvs();
    }, [level, workType, sort]);

    // Handle initial apply from params
    useEffect(() => {
        const applyId = searchParams.get('apply');
        if (applyId && jobs.length > 0) {
            const job = jobs.find(j => j.id === applyId);
            if (job && !appliedJobIds.includes(job.id)) {
                handleApplyClick(job);
                // Clear the param from URL
                const url = new URL(window.location.href);
                url.searchParams.delete('apply');
                window.history.replaceState({}, '', url);
            }
        }
    }, [searchParams, jobs, appliedJobIds]);

    const handleApplyClick = (job: Job) => {
        setSelectedJob(job);
        setApplyDialogOpen(true);
    };

    const handleConfirmApply = async () => {
        if (!selectedJob || !selectedCvId) return;

        setApplying(true);
        try {
            await api.post('/applications', {
                jobId: selectedJob.id,
                cvId: selectedCvId
            });
            toast.success('Ứng tuyển thành công!');
            setApplyDialogOpen(false);
            fetchAppliedJobs(); // Refresh applied status
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Ứng tuyển thất bại');
        } finally {
            setApplying(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchJobs(1);
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Việc làm phù hợp</h1>
                <p className="text-muted-foreground">
                    Tìm kiếm và ứng tuyển các công việc IT hàng đầu
                </p>
            </div>

            {/* Search & Filters */}
            <Card>
                <CardContent className="p-4">
                    <form onSubmit={handleSearch} className="space-y-4">
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Tìm theo vị trí, công ty, kỹ năng..."
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <div className="relative md:w-64">
                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Địa điểm"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                            <Button type="submit">
                                <Search className="h-4 w-4 mr-2" />
                                Tìm kiếm
                            </Button>
                        </div>

                        <div className="flex flex-wrap gap-4">
                            <Select value={level} onValueChange={setLevel}>
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="Cấp độ" />
                                </SelectTrigger>
                                <SelectContent>
                                    {levels.map((l) => (
                                        <SelectItem key={l.value} value={l.value}>
                                            {l.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select value={workType} onValueChange={setWorkType}>
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="Hình thức" />
                                </SelectTrigger>
                                <SelectContent>
                                    {workTypes.map((w) => (
                                        <SelectItem key={w.value} value={w.value}>
                                            {w.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            <Select value={sort} onValueChange={setSort}>
                                <SelectTrigger className="w-[160px]">
                                    <SelectValue placeholder="Sắp xếp" />
                                </SelectTrigger>
                                <SelectContent>
                                    {sortOptions.map((s) => (
                                        <SelectItem key={s.value} value={s.value}>
                                            {s.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Jobs List */}
            <div className="space-y-4">
                {loading ? (
                    <>
                        <JobCardSkeleton />
                        <JobCardSkeleton />
                        <JobCardSkeleton />
                    </>
                ) : jobs.length > 0 ? (
                    jobs.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isApplied={appliedJobIds.includes(job.id)}
                            onApply={handleApplyClick}
                            onSelect={(job) => router.push(`/jobs/${job.id}`)}
                        />
                    ))
                ) : (
                    <Card>
                        <CardContent className="p-12 text-center">
                            <Briefcase className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                            <h3 className="font-semibold text-lg mb-2">Không tìm thấy việc làm</h3>
                            <p className="text-muted-foreground">
                                Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
                            </p>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Application Dialog */}
            <Dialog open={applyDialogOpen} onOpenChange={setApplyDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Ứng tuyển công việc</DialogTitle>
                        <DialogDescription>
                            Bạn đang ứng tuyển vị trí <strong>{selectedJob?.title}</strong> tại <strong>{selectedJob?.company.name}</strong>
                        </DialogDescription>
                    </DialogHeader>

                    {cvs.length > 0 ? (
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Chọn CV để ứng tuyển</label>
                                <Select value={selectedCvId} onValueChange={setSelectedCvId}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Chọn CV" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {cvs.map((cv) => (
                                            <SelectItem key={cv.id} value={cv.id}>
                                                {cv.filename} {cv.isDefault ? '(Mặc định)' : ''}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <p className="text-xs text-muted-foreground italic">
                                * Hệ thống sẽ sử dụng các kỹ năng trong CV này để tính điểm phù hợp.
                            </p>
                        </div>
                    ) : (
                        <div className="py-8 text-center space-y-4">
                            <CheckCircle2 className="h-12 w-12 mx-auto text-muted-foreground" />
                            <p className="text-sm">Bạn chưa có CV nào trong hệ thống.</p>
                            <Button asChild variant="outline">
                                <Link href="/candidate/cv">Upload CV ngay</Link>
                            </Button>
                        </div>
                    )}

                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setApplyDialogOpen(false)}>Hủy</Button>
                        <Button
                            onClick={handleConfirmApply}
                            disabled={applying || cvs.length === 0}
                        >
                            {applying ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang nộp...
                                </>
                            ) : 'Xác nhận ứng tuyển'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Pagination */}
            {pagination.totalPages > 1 && (
                <div className="flex justify-center gap-2">
                    <Button
                        variant="outline"
                        disabled={pagination.page <= 1}
                        onClick={() => fetchJobs(pagination.page - 1)}
                    >
                        Trước
                    </Button>
                    <div className="flex items-center gap-2">
                        {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                            const page = i + 1;
                            return (
                                <Button
                                    key={page}
                                    variant={pagination.page === page ? 'default' : 'outline'}
                                    size="icon"
                                    onClick={() => fetchJobs(page)}
                                >
                                    {page}
                                </Button>
                            );
                        })}
                    </div>
                    <Button
                        variant="outline"
                        disabled={pagination.page >= pagination.totalPages}
                        onClick={() => fetchJobs(pagination.page + 1)}
                    >
                        Sau
                    </Button>
                </div>
            )}
        </div>
    );
}
