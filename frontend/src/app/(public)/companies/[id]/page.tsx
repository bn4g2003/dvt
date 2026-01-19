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
    Building2,
    MapPin,
    Users,
    Globe,
    ArrowLeft,
    Briefcase,
    DollarSign,
    Clock,
} from 'lucide-react';
import api from '@/lib/api';
import { Company, Job } from '@/types';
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

function CompanySkeleton() {
    return (
        <div className="space-y-6">
            <div className="flex items-center gap-6">
                <Skeleton className="h-24 w-24 rounded-lg" />
                <div className="space-y-2">
                    <Skeleton className="h-8 w-64" />
                    <Skeleton className="h-4 w-48" />
                </div>
            </div>
            <Skeleton className="h-32 w-full" />
        </div>
    );
}

interface CompanyDetailData extends Company {
    jobs?: Job[];
}

export default function CompanyDetailPage() {
    const params = useParams();
    const router = useRouter();

    const [company, setCompany] = useState<CompanyDetailData | null>(null);
    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [companyRes, jobsRes] = await Promise.all([
                    api.get<Company>(`/companies/${params.id}`),
                    api.get(`/jobs`, { params: { companyId: params.id, limit: 10 } }),
                ]);
                setCompany(companyRes.data);
                setJobs(jobsRes.data.data || []);
            } catch (error) {
                toast.error('Không tìm thấy công ty');
                router.push('/companies');
            } finally {
                setLoading(false);
            }
        };

        if (params.id) {
            fetchData();
        }
    }, [params.id]);

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-8 max-w-5xl">
                <CompanySkeleton />
            </div>
        );
    }

    if (!company) return null;

    return (
        <div className="container mx-auto px-4 py-8 max-w-5xl">
            {/* Back Button */}
            <Button variant="ghost" className="mb-4" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4 mr-2" />
                Quay lại
            </Button>

            {/* Company Header */}
            <Card className="mb-6">
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-start gap-6">
                        <div className="h-24 w-24 rounded-lg bg-muted flex items-center justify-center shrink-0">
                            {company.logoUrl ? (
                                <img
                                    src={company.logoUrl}
                                    alt={company.name}
                                    className="h-full w-full object-cover rounded-lg"
                                />
                            ) : (
                                <Building2 className="h-12 w-12 text-muted-foreground" />
                            )}
                        </div>
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold mb-2">{company.name}</h1>
                            <div className="flex flex-wrap gap-4 text-muted-foreground">
                                {company.location && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        {company.location}
                                    </span>
                                )}
                                {company.companySize && (
                                    <span className="flex items-center gap-1">
                                        <Users className="h-4 w-4" />
                                        {company.companySize} nhân viên
                                    </span>
                                )}
                                {company.website && (
                                    <a
                                        href={company.website}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-1 hover:text-primary"
                                    >
                                        <Globe className="h-4 w-4" />
                                        Website
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-6">
                    {/* About */}
                    {company.description && (
                        <Card>
                            <CardHeader>
                                <CardTitle>Giới thiệu công ty</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <p className="whitespace-pre-line">{company.description}</p>
                            </CardContent>
                        </Card>
                    )}

                    {/* Jobs */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5" />
                                Việc làm đang tuyển ({jobs.length})
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {jobs.length > 0 ? (
                                <div className="space-y-4">
                                    {jobs.map((job) => (
                                        <Link key={job.id} href={`/jobs/${job.id}`}>
                                            <div className="p-4 rounded-lg border hover:bg-muted/50 transition-colors">
                                                <h3 className="font-semibold mb-2">{job.title}</h3>
                                                <div className="flex flex-wrap gap-2">
                                                    <Badge variant="secondary" className="capitalize">
                                                        {job.level}
                                                    </Badge>
                                                    <Badge variant="outline" className="gap-1">
                                                        <DollarSign className="h-3 w-3" />
                                                        {formatSalary(job.salaryMin, job.salaryMax)}
                                                    </Badge>
                                                    <Badge variant="outline" className="gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {job.location}
                                                    </Badge>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted-foreground text-center py-8">
                                    Chưa có việc làm nào đang tuyển
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Thông tin công ty</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center gap-3">
                                <Building2 className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-sm text-muted-foreground">Tên công ty</p>
                                    <p className="font-medium">{company.name}</p>
                                </div>
                            </div>
                            {company.companySize && (
                                <>
                                    <Separator />
                                    <div className="flex items-center gap-3">
                                        <Users className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Quy mô</p>
                                            <p className="font-medium">{company.companySize} nhân viên</p>
                                        </div>
                                    </div>
                                </>
                            )}
                            {company.location && (
                                <>
                                    <Separator />
                                    <div className="flex items-center gap-3">
                                        <MapPin className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Địa điểm</p>
                                            <p className="font-medium">{company.location}</p>
                                        </div>
                                    </div>
                                </>
                            )}
                            {company.website && (
                                <>
                                    <Separator />
                                    <div className="flex items-center gap-3">
                                        <Globe className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="text-sm text-muted-foreground">Website</p>
                                            <a
                                                href={company.website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="font-medium text-primary hover:underline"
                                            >
                                                {company.website}
                                            </a>
                                        </div>
                                    </div>
                                </>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
