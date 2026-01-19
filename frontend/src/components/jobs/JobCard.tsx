import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { MapPin, DollarSign, Building2, Clock, CheckCircle2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Job } from '@/types';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/vi';

dayjs.extend(relativeTime);
dayjs.locale('vi');

// Helper to format salary
export function formatSalary(min: number | null, max: number | null) {
    if (!min && !max) return 'Thương lượng';
    const format = (n: number) => {
        if (n >= 1000000) return `${(n / 1000000).toFixed(0)} triệu`;
        return `${(n / 1000).toFixed(0)}k`;
    };
    if (min && max) return `${format(min)} - ${format(max)}`;
    if (min) return `Từ ${format(min)}`;
    return `Đến ${format(max!)}`;
}

interface JobCardProps {
    job: Job;
    isApplied?: boolean;
    onApply?: (job: Job) => void;
    onSelect?: (job: Job) => void;
    isSelected?: boolean;
}

export function JobCard({ job, isApplied, onApply, onSelect, isSelected }: JobCardProps) {
    const router = useRouter();

    const isHot = job.salaryMax && job.salaryMax >= 30000000;

    const handleClick = () => {
        if (onSelect) {
            onSelect(job);
        } else {
            router.push(`/jobs/${job.id}`);
        }
    };

    return (
        <Card
            className={`group relative bg-white border border-gray-100 rounded-sm hover:border-blue-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 cursor-pointer overflow-hidden ${isSelected ? 'ring-2 ring-blue-500 border-blue-500 shadow-xl scale-[1.01] z-10' : ''}`}
            onClick={handleClick}
        >
            {/* Top Badges */}
            <div className="absolute top-3 right-3 flex gap-2 z-10">
                {isHot && (
                    <Badge className="bg-red-500 hover:bg-red-600 text-white border-none text-[9px] font-black uppercase px-2 py-0.5 tracking-tighter rounded-none italic">
                        HOT
                    </Badge>
                )}
                {isApplied && (
                    <Badge className="bg-[#005aff] hover:bg-blue-600 text-white border-none text-[9px] font-black uppercase px-2 py-0.5 tracking-tighter rounded-none">
                        ĐÃ ỨNG TUYỂN
                    </Badge>
                )}
            </div>

            <CardContent className="p-6">
                <div className="flex items-start gap-6">
                    {/* Company Logo Side */}
                    <div className="relative group/logo shrink-0">
                        <div className="h-20 w-20 rounded-xl bg-gray-50 border border-gray-100 p-3 flex items-center justify-center transition-all duration-300 group-hover:bg-white group-hover:shadow-md group-hover:border-blue-100 overflow-hidden">
                            {job.company?.logoUrl ? (
                                <img
                                    src={job.company.logoUrl}
                                    alt={job.company.name}
                                    className="max-h-full max-w-full object-contain grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500"
                                />
                            ) : (
                                <Building2 className="h-10 w-10 text-gray-200" />
                            )}
                        </div>
                        <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-white rounded-full border border-gray-100 flex items-center justify-center shadow-sm">
                            <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                        </div>
                    </div>

                    {/* Basic Info */}
                    <div className="flex-1 min-w-0">
                        <div className="mb-4">
                            <h3 className="text-lg font-black text-gray-800 leading-none group-hover:text-blue-600 transition-colors uppercase italic tracking-tighter truncate mb-2">
                                {job.title}
                            </h3>
                            <div className="flex items-center gap-2">
                                <Link
                                    href={`/companies/${job.company?.id}`}
                                    className="text-gray-400 font-bold text-[11px] uppercase tracking-widest hover:text-[#005aff] transition-colors"
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    {job.company?.name}
                                </Link>
                                <span className="h-1 w-1 rounded-full bg-gray-300"></span>
                                <span className="text-gray-400 font-bold text-[11px] uppercase tracking-widest">{dayjs(job.createdAt).fromNow()}</span>
                            </div>
                        </div>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50/50 group-hover/card:bg-white rounded-sm p-3 border border-transparent group-hover:border-blue-50 transition-colors">
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5 opacity-60">Mức lương</p>
                                <div className="flex items-center gap-2 text-blue-600 font-black text-sm italic">
                                    <DollarSign className="h-3 w-3" />
                                    {formatSalary(job.salaryMin, job.salaryMax)}
                                </div>
                            </div>
                            <div className="bg-gray-50/50 group-hover:bg-white rounded-sm p-3 border border-transparent group-hover:border-blue-50 transition-colors">
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1.5 opacity-60">Địa điểm</p>
                                <div className="flex items-center gap-2 text-gray-700 font-black text-xs truncate">
                                    <MapPin className="h-3 w-3 text-gray-400" />
                                    {job.location}
                                </div>
                            </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-2 mt-5">
                            {job.workType && (
                                <Badge variant="outline" className="rounded-none border-blue-100 bg-blue-50/30 text-blue-600 font-black text-[9px] uppercase px-2 py-0.5 tracking-tighter">
                                    {job.workType}
                                </Badge>
                            )}
                            {job.level && (
                                <Badge variant="outline" className="rounded-none border-orange-100 bg-orange-50/30 text-orange-600 font-black text-[9px] uppercase px-2 py-0.5 tracking-tighter">
                                    {job.level}
                                </Badge>
                            )}
                            {job.skills?.slice(0, 2).map(skill => (
                                <Badge key={skill.id} variant="secondary" className="rounded-none bg-gray-100/50 text-gray-500 font-black text-[9px] uppercase px-2 py-0.5 tracking-tighter border-none">
                                    {skill.name}
                                </Badge>
                            ))}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export function JobCardSkeleton() {
    return (
        <Card>
            <CardContent className="p-6">
                <div className="flex gap-4">
                    <Skeleton className="h-16 w-16 rounded-lg" />
                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                        <div className="flex gap-2">
                            <Skeleton className="h-5 w-20" />
                            <Skeleton className="h-5 w-20" />
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
