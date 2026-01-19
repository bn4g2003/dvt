'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import {
    MapPin,
    DollarSign,
    Building2,
    Clock,
    Briefcase,
    Users,
    Globe,
    CalendarDays,
    ArrowLeft,
    Share2,
} from 'lucide-react';
import api from '@/lib/api';
import { Job } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';

dayjs.extend(relativeTime);
dayjs.locale('vi');

function formatSalary(min: number | null, max: number | null) {
    if (!min && !max) return 'Thương lượng';
    const format = (n: number) => {
        if (n >= 1000000) return `${(n / 1000000).toFixed(0)} triệu`;
        return `${(n / 1000).toFixed(0)}k`;
    };
    if (min && max) return `${format(min)} - ${format(max)}`;
    if (min) return `Từ ${format(min)}`;
    return `Đến ${format(max!)}`;
}

function JobDetailSkeleton() {
    return (
        <div className="space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <div className="flex gap-4">
                <Skeleton className="h-10 w-32" />
                <Skeleton className="h-10 w-32" />
            </div>
            <Skeleton className="h-64 w-full" />
        </div>
    );
}

import { JobCard } from '@/components/jobs/JobCard';

export default function JobDetailPage() {
    const params = useParams();
    const router = useRouter();
    const { isAuthenticated, isCandidate } = useAuth();

    const [job, setJob] = useState<Job | null>(null);
    const [similarJobs, setSimilarJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJobData = async () => {
            try {
                const response = await api.get<Job>(`/jobs/${params.id}`);
                const jobData = response.data;
                setJob(jobData);

                // Fetch similar jobs (mock: same location or level)
                const similarResponse = await api.get('/jobs', {
                    params: {
                        limit: 4,
                        exclude: params.id
                    }
                });
                setSimilarJobs(similarResponse.data.jobs || []);
            } catch (error) {
                toast.error('Không tìm thấy việc làm');
                router.push('/jobs');
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchJobData();
        }
    }, [params.id]);

    const handleApply = () => {
        if (!isAuthenticated) {
            toast.info('Vui lòng đăng nhập để ứng tuyển');
            router.push('/login');
            return;
        }
        if (!isCandidate) {
            toast.error('Chỉ ứng viên mới có thể ứng tuyển');
            return;
        }
        router.push(`/candidate/jobs?apply=${params.id}`);
    };

    if (loading) {
        return (
            <div className="bg-gray-50 min-h-screen">
                <div className="container mx-auto px-4 py-12 max-w-6xl">
                    <JobDetailSkeleton />
                </div>
            </div>
        );
    }

    if (!job) return null;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header / Hero Section */}
            <div className="bg-white border-b border-gray-200 pt-10 pb-12 shadow-sm">
                <div className="container mx-auto px-4 max-w-6xl">
                    <Button variant="ghost" className="mb-6 hover:bg-gray-50 transition-colors" onClick={() => router.back()}>
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Quay lại danh sách
                    </Button>

                    <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Company Logo */}
                        <Card className="h-40 w-40 rounded-sm bg-white flex items-center justify-center p-4 border-2 border-gray-100 shrink-0 sticky top-8">
                            {job.company.logoUrl ? (
                                <img
                                    src={job.company.logoUrl}
                                    alt={job.company.name}
                                    className="max-h-full max-w-full object-contain"
                                />
                            ) : (
                                <Building2 className="h-16 w-16 text-gray-200" />
                            )}
                        </Card>

                        {/* Title & Stats */}
                        <div className="flex-1 space-y-4">
                            <div>
                                <h1 className="text-3xl md:text-4xl font-black text-gray-800 leading-tight mb-2 tracking-tight uppercase">
                                    {job.title}
                                </h1>
                                <Link
                                    href={`/companies/${job.company.id}`}
                                    className="text-xl font-bold text-[#005aff] hover:underline transition-all flex items-center gap-2"
                                >
                                    {job.company.name}
                                    <Globe className="h-4 w-4 text-gray-400" />
                                </Link>
                            </div>

                            <div className="flex flex-wrap gap-4 pt-4">
                                <div className="flex items-center gap-2 bg-orange-50 text-[#ff9100] px-4 py-2 rounded-sm font-black text-lg border border-orange-100">
                                    <DollarSign className="h-5 w-5" />
                                    {formatSalary(job.salaryMin, job.salaryMax)}
                                </div>
                                <div className="flex items-center gap-2 bg-blue-50 text-[#005aff] px-4 py-2 rounded-sm font-bold border border-blue-100">
                                    <MapPin className="h-5 w-5" />
                                    {job.location}
                                </div>
                                <div className="flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-sm font-bold border border-gray-200 uppercase text-xs tracking-wider">
                                    <Clock className="h-5 w-5" />
                                    Hạn nộp: {job.deadline ? dayjs(job.deadline).format('DD/MM/YYYY') : 'Đang cập nhật'}
                                </div>
                            </div>

                            <p className="text-sm text-gray-400 italic">
                                Chốt đơn hồ sơ: {dayjs(job.createdAt).fromNow()}
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col gap-3 w-full md:w-auto shrink-0 pt-2 lg:pt-0">
                            <Button size="lg" className="bg-[#005aff] hover:bg-blue-700 text-white font-black text-xl py-8 px-10 shadow-xl shadow-blue-100 rounded-sm ring-4 ring-white" onClick={handleApply}>
                                ỨNG TUYỂN NGAY
                            </Button>
                            <div className="flex gap-3">
                                <Button size="lg" variant="outline" className="flex-1 font-bold border-2 hover:bg-gray-50 uppercase text-xs tracking-widest">
                                    LƯU VIỆC LÀM
                                </Button>
                                <Button size="lg" variant="outline" className="px-4 border-2">
                                    <Share2 className="h-5 w-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="container mx-auto px-4 py-10 max-w-6xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                    {/* Content Detail (Left) */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Summary & Benefits Hybrid Card */}
                        <Card className="border-none shadow-sm rounded-sm overflow-hidden">
                            <div className="grid grid-cols-2 md:grid-cols-4 bg-gray-50/50 border-b border-gray-100">
                                <div className="p-5 border-r border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Cấp bậc</p>
                                    <p className="font-black text-gray-700 uppercase text-xs">{job.level}</p>
                                </div>
                                <div className="p-5 border-r md:border-r border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Kinh nghiệm</p>
                                    <p className="font-black text-gray-700 text-xs">{job.experienceMin || 0} - {job.experienceMax || 'N'} năm</p>
                                </div>
                                <div className="p-5 border-r border-gray-100">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Số lượng</p>
                                    <p className="font-black text-gray-700 text-xs">{job.quantity || 1} Ứng viên</p>
                                </div>
                                <div className="p-5">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Hình thức</p>
                                    <p className="font-black text-gray-700 uppercase text-xs">{job.workType}</p>
                                </div>
                            </div>
                            <CardContent className="p-6">
                                <h3 className="text-base font-black text-gray-800 mb-3 uppercase tracking-tight flex items-center gap-2">
                                    <div className="h-4 w-1 bg-[#ff9100]"></div>
                                    Quyền lợi của bạn
                                </h3>
                                <div className="prose prose-blue max-w-none text-gray-600 font-medium leading-relaxed text-sm">
                                    {job.benefits ? (
                                        <p className="whitespace-pre-line">{job.benefits}</p>
                                    ) : (
                                        <p>Môi trường làm việc năng động, chuyên nghiệp, cơ hội thăng tiến cao cùng chế độ đãi ngộ hấp dẫn.</p>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Job Description & Requirements Card */}
                        <div className="bg-white rounded-sm shadow-sm divide-y divide-gray-100 overflow-hidden">
                            <div className="p-8">
                                <h3 className="text-base font-black text-gray-800 mb-4 uppercase tracking-tight flex items-center gap-2">
                                    <div className="h-4 w-1 bg-[#005aff]"></div>
                                    Mô tả công việc
                                </h3>
                                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed font-medium text-sm">
                                    <p className="whitespace-pre-line">{job.description}</p>
                                </div>
                            </div>

                            <div className="p-8">
                                <h3 className="text-base font-black text-gray-800 mb-4 uppercase tracking-tight flex items-center gap-2">
                                    <div className="h-4 w-1 bg-[#005aff]"></div>
                                    Yêu cầu ứng viên
                                </h3>
                                <div className="prose prose-gray max-w-none text-gray-600 leading-relaxed font-medium text-sm">
                                    {job.requirements ? (
                                        <p className="whitespace-pre-line">{job.requirements}</p>
                                    ) : (
                                        <p>Trao đổi cụ thể hơn khi phỏng vấn.</p>
                                    )}
                                </div>
                            </div>

                            {job.skills && job.skills.length > 0 && (
                                <div className="p-8">
                                    <h3 className="text-base font-black text-gray-800 mb-4 uppercase tracking-tight flex items-center gap-2">
                                        <div className="h-4 w-1 bg-[#005aff]"></div>
                                        Kỹ năng yêu cầu
                                    </h3>
                                    <div className="flex flex-wrap gap-2">
                                        {job.skills.map((skill) => (
                                            <Badge key={skill.id} className="px-3 py-1 bg-blue-50 text-[#005aff] border border-blue-100 hover:bg-blue-100 rounded-sm font-bold text-[10px] uppercase transition-all">
                                                {skill.name}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Sidebar (Right) */}
                    <div className="lg:col-span-4 space-y-8">
                        {/* Company Info Sidebar */}
                        <Card className="border-none shadow-sm rounded-sm overflow-hidden">
                            <div className="h-2 bg-[#005aff]"></div>
                            <CardHeader className="p-6 bg-blue-50/30">
                                <CardTitle className="text-sm font-black text-[#005aff] uppercase tracking-widest">Thông tin công ty</CardTitle>
                            </CardHeader>
                            <CardContent className="p-8 space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-lg bg-white border border-gray-100 p-2 shrink-0 shadow-inner">
                                        <img src={job.company.logoUrl || '/images/default-company.png'} className="w-full h-full object-contain" alt="" />
                                    </div>
                                    <div>
                                        <p className="font-black text-gray-800 leading-tight">{job.company.name}</p>
                                        <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-tight">{job.company.companySize || '50-100'} nhân viên</p>
                                    </div>
                                </div>
                                <Separator />
                                <div className="space-y-4">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="h-5 w-5 text-[#005aff] shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Địa điểm</p>
                                            <p className="text-sm font-bold text-gray-600 line-clamp-2">{job.company.location || job.location}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <CalendarDays className="h-5 w-5 text-[#005aff] shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Giờ làm việc</p>
                                            <p className="text-sm font-bold text-gray-600">{job.workingHours || 'Thứ 2 - Thứ 6 (8:30 - 18:00)'}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4">
                                        <Users className="h-5 w-5 text-[#005aff] shrink-0 mt-0.5" />
                                        <div>
                                            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Giới tính</p>
                                            <p className="text-sm font-bold text-gray-600">{job.gender || 'Không yêu cầu'}</p>
                                        </div>
                                    </div>
                                </div>
                                <Button variant="outline" className="w-full border-2 text-[#005aff] border-[#005aff] hover:bg-blue-50 font-black h-12 uppercase" asChild>
                                    <Link href={`/companies/${job.company.id}`}>Xem trang công ty</Link>
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Location / View on Map Placeholder */}
                        <Card className="border-none shadow-sm rounded-sm overflow-hidden p-6 bg-white space-y-6">
                            <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-3">Bản đồ địa điểm</h3>
                            <div className="h-48 bg-gray-100 rounded-sm relative flex items-center justify-center opacity-70 group cursor-pointer hover:opacity-100 transition-all">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400&h=200" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all" alt="Map" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="bg-white/90 px-4 py-2 rounded-sm shadow-md flex items-center gap-2">
                                        <MapPin className="h-4 w-4 text-[#ff9100]" />
                                        <span className="text-[11px] font-black text-gray-800 uppercase tracking-tight">XEM TRÊN GOOGLE MAPS</span>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                </div>

                {/* Similar Jobs Section */}
                <div className="mt-24 pt-10 border-t border-gray-200">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-black text-gray-800 uppercase tracking-tighter">VIỆC LÀM TƯƠNG TỰ</h2>
                            <p className="text-gray-400 font-medium mt-1">Gợi ý việc làm liên quan cho bạn</p>
                        </div>
                        <Button variant="ghost" className="text-[#005aff] font-black uppercase tracking-widest text-sm hover:translate-x-1 transition-transform" asChild>
                            <Link href="/jobs">Xem thêm <Briefcase className="ml-2 h-4 w-4" /></Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {similarJobs.length > 0 ? (
                            similarJobs.map((similarJob) => (
                                <JobCard key={similarJob.id} job={similarJob} />
                            ))
                        ) : (
                            <div className="col-span-full py-20 text-center bg-white rounded-sm border-2 border-dashed border-gray-100">
                                <p className="text-gray-400 font-bold uppercase tracking-widest italic">Đang tải việc làm liên quan...</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
