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
import { Search, MapPin, Briefcase, TrendingUp, Filter, ChevronLeft, ChevronRight, DollarSign, Clock, LayoutGrid, Zap, ArrowRight } from 'lucide-react';
import api from '@/lib/api';
import { Job, JobListResponse } from '@/types';
import { JobCard, JobCardSkeleton, formatSalary } from '@/components/jobs/JobCard';

const levels = [
    { value: 'all', label: 'TẤT CẢ CẤP ĐỘ' },
    { value: 'intern', label: 'INTERN' },
    { value: 'fresher', label: 'FRESHER' },
    { value: 'junior', label: 'JUNIOR' },
    { value: 'middle', label: 'MIDDLE' },
    { value: 'senior', label: 'SENIOR' },
    { value: 'lead', label: 'LEAD/MANAGER' },
];

const workTypes = [
    { value: 'all', label: 'TẤT CẢ HÌNH THỨC' },
    { value: 'onsite', label: 'ONSITE' },
    { value: 'remote', label: 'REMOTE' },
    { value: 'hybrid', label: 'HYBRID' },
];

const experiences = [
    { value: 'all', label: 'TẤT CẢ KINH NGHIỆM' },
    { value: '0', label: 'CHƯA CÓ KINH NGHIỆM' },
    { value: '1', label: 'DƯỚI 1 NĂM' },
    { value: '2', label: '2 NĂM' },
    { value: '3', label: '3 NĂM' },
    { value: '5', label: 'TRÊN 5 NĂM' },
];

const salaryRanges = [
    { value: 'all', label: 'TẤT CẢ MỨC LƯƠNG' },
    { value: '0-10', label: 'DƯỚI 10 TRIỆU' },
    { value: '10-20', label: '10 - 20 TRIỆU' },
    { value: '20-50', label: '20 - 50 TRIỆU' },
    { value: '50+', label: 'TRÊN 50 TRIỆU' },
    { value: 'negotiable', label: 'THỎA THUẬN' },
];

const sortOptions = [
    { value: 'newest', label: 'MỚI NHẤT' },
    { value: 'salary_desc', label: 'LƯƠNG CAO NHẤT' },
];

export default function JobsPage() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [jobs, setJobs] = useState<Job[]>([]);
    const [loading, setLoading] = useState(true);
    const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);

    const [keyword, setKeyword] = useState(searchParams.get('keyword') || '');
    const [location, setLocation] = useState(searchParams.get('location') || '');
    const [level, setLevel] = useState(searchParams.get('level') || 'all');
    const [workType, setWorkType] = useState(searchParams.get('workType') || 'all');
    const [experience, setExperience] = useState(searchParams.get('experience') || 'all');
    const [salaryRange, setSalaryRange] = useState(searchParams.get('salaryRange') || 'all');
    const [sort, setSort] = useState(searchParams.get('sort') || 'newest');

    const fetchJobs = async (page = 1) => {
        setLoading(true);
        try {
            const params: Record<string, any> = { page, limit: 12, sort };
            if (keyword) params.keyword = keyword;
            if (location) params.location = location;
            if (level !== 'all') params.level = level;
            if (workType !== 'all') params.workType = workType;
            // Backend handling for experience and salary range should be implemented
            // For now we just pass them to the URL

            const response = await api.get<JobListResponse>('/jobs', { params });
            setJobs(response.data.data);
            setPagination({
                page: response.data.pagination.page,
                total: response.data.pagination.total,
                totalPages: response.data.pagination.totalPages,
            });

            const url = new URL(window.location.href);
            Object.entries(params).forEach(([key, val]) => url.searchParams.set(key, val));
            if (experience !== 'all') url.searchParams.set('experience', experience);
            if (salaryRange !== 'all') url.searchParams.set('salaryRange', salaryRange);
            window.history.pushState({}, '', url.toString());
        } catch (error) {
            console.error('Failed to fetch jobs:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobs();
    }, [level, workType, sort, experience, salaryRange]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchJobs(1);
    };

    return (
        <div className="flex flex-col min-h-screen bg-[#f4f7f6]">
            {/* Search Section */}
            <section className="bg-[#005aff] pt-16 pb-24 px-4 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="container mx-auto max-w-6xl relative z-10">
                    <h1 className="text-3xl md:text-5xl font-black text-white mb-10 tracking-tighter uppercase italic">
                        Tìm kiếm cơ hội <span className="text-blue-200">IT MỚI</span>
                    </h1>

                    <Card className="shadow-2xl border-none rounded-sm overflow-visible">
                        <CardContent className="p-2 md:p-3 bg-white">
                            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
                                <div className="flex-[2] w-full relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <Input
                                        placeholder="Tên công việc, vị trí, kỹ năng..."
                                        className="pl-12 h-14 border-0 md:border-r border-gray-100 rounded-none text-gray-900 text-lg font-bold focus-visible:ring-0"
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                    />
                                </div>
                                <div className="flex-1 w-full relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                                    <Input
                                        placeholder="Địa điểm..."
                                        className="pl-12 h-14 border-0 rounded-none text-gray-900 text-lg font-bold focus-visible:ring-0"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                    />
                                </div>
                                <Button type="submit" size="lg" className="w-full md:w-auto h-14 px-12 text-lg font-black bg-[#ff9100] hover:bg-[#e68200] text-white rounded-sm uppercase tracking-widest italic transition-all">
                                    TÌM KIẾM
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </section>

            {/* Main Content Area */}
            <div className={`container mx-auto px-4 -mt-10 pb-20 transition-all duration-700 ${selectedJob ? 'max-w-[1600px]' : 'max-w-6xl'} relative z-20`}>
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters */}
                    <div className={`${selectedJob ? 'hidden xl:hidden' : 'w-full lg:w-72'} space-y-6 transition-all duration-300`}>
                        <Card className="rounded-sm border-none shadow-sm overflow-hidden">
                            <div className="bg-[#0f172a] p-5 text-white font-black flex items-center gap-3 uppercase text-xs tracking-widest">
                                <Filter className="h-4 w-4 text-[#ff9100]" /> BỘ LỌC CHI TIẾT
                            </div>
                            <CardContent className="p-6 bg-white space-y-8">
                                {/* Level */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#005aff]">Cấp độ</label>
                                    <Select value={level} onValueChange={setLevel}>
                                        <SelectTrigger className="w-full h-11 border-gray-100 font-bold text-xs bg-gray-50/50 uppercase tracking-tighter">
                                            <SelectValue placeholder="Chọn cấp độ" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {levels.map((l) => (
                                                <SelectItem key={l.value} value={l.value} className="font-bold text-xs">
                                                    {l.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Experience */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#005aff]">Kinh nghiệm</label>
                                    <Select value={experience} onValueChange={setExperience}>
                                        <SelectTrigger className="w-full h-11 border-gray-100 font-bold text-xs bg-gray-50/50 uppercase tracking-tighter">
                                            <SelectValue placeholder="Chọn kinh nghiệm" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {experiences.map((e) => (
                                                <SelectItem key={e.value} value={e.value} className="font-bold text-xs">
                                                    {e.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Salary Range */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#005aff]">Mức lương</label>
                                    <Select value={salaryRange} onValueChange={setSalaryRange}>
                                        <SelectTrigger className="w-full h-11 border-gray-100 font-bold text-xs bg-gray-50/50 uppercase tracking-tighter">
                                            <SelectValue placeholder="Chọn mức lương" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {salaryRanges.map((s) => (
                                                <SelectItem key={s.value} value={s.value} className="font-bold text-xs">
                                                    {s.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Work Type */}
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#005aff]">Hình thức</label>
                                    <Select value={workType} onValueChange={setWorkType}>
                                        <SelectTrigger className="w-full h-11 border-gray-100 font-bold text-xs bg-gray-50/50 uppercase tracking-tighter">
                                            <SelectValue placeholder="Chọn hình thức" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {workTypes.map((w) => (
                                                <SelectItem key={w.value} value={w.value} className="font-bold text-xs">
                                                    {w.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>

                                <Button variant="outline" className="w-full border-gray-100 text-gray-400 font-black text-[10px] uppercase tracking-widest hover:bg-gray-50 h-11" onClick={() => {
                                    setLevel('all');
                                    setWorkType('all');
                                    setExperience('all');
                                    setSalaryRange('all');
                                    setKeyword('');
                                    setLocation('');
                                }}>
                                    LÀM MỚI BỘ LỌC
                                </Button>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Jobs Content Area */}
                    <div className={`flex-1 flex gap-8 transition-all duration-500 min-w-0`}>
                        {/* List */}
                        <div className={`${selectedJob ? 'hidden md:block md:w-[35%]' : 'w-full'} space-y-6`}>
                            {/* Toolbar */}
                            <div className="bg-white p-5 rounded-sm border border-gray-100 flex items-center justify-between shadow-sm">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                                    KẾT QUẢ: <span className="text-gray-800">{pagination.total}</span> VIỆC LÀM
                                </span>
                                <div className="flex bg-gray-50 p-1 rounded-sm border border-gray-100">
                                    {sortOptions.map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => setSort(opt.value)}
                                            className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-sm transition-all ${sort === opt.value ? 'bg-[#005aff] text-white' : 'text-gray-400 hover:text-gray-600'}`}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                {loading ? (
                                    Array(6).fill(0).map((_, i) => <JobCardSkeleton key={i} />)
                                ) : jobs.length > 0 ? (
                                    <div className="grid gap-4">
                                        {jobs.map((job) => (
                                            <JobCard
                                                key={job.id}
                                                job={job}
                                                isSelected={selectedJob?.id === job.id}
                                                onSelect={(job) => {
                                                    if (typeof window !== 'undefined' && window.innerWidth < 768) {
                                                        router.push(`/jobs/${job.id}`);
                                                    } else {
                                                        setSelectedJob(job);
                                                    }
                                                }}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <Card className="border-2 border-dashed border-gray-100 bg-white">
                                        <CardContent className="p-24 text-center">
                                            <Briefcase className="h-20 w-20 mx-auto text-gray-100 mb-6" />
                                            <h3 className="font-black text-2xl text-gray-800 uppercase italic tracking-tighter">KHÔNG TÌM THẤY KẾT QUẢ PHÙ HỢP</h3>
                                        </CardContent>
                                    </Card>
                                )}
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="flex justify-center items-center gap-2 mt-8">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        disabled={pagination.page <= 1}
                                        onClick={() => fetchJobs(pagination.page - 1)}
                                    >
                                        <ChevronLeft className="h-5 w-5" />
                                    </Button>
                                    <span className="text-xs font-black uppercase tracking-widest">{pagination.page} / {pagination.totalPages}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        disabled={pagination.page >= pagination.totalPages}
                                        onClick={() => fetchJobs(pagination.page + 1)}
                                    >
                                        <ChevronRight className="h-5 w-5" />
                                    </Button>
                                </div>
                            )}
                        </div>

                        {/* Quick View Panel */}
                        {selectedJob && (
                            <div className="w-full md:w-[65%] animate-in fade-in slide-in-from-right-10 duration-500 sticky top-24 h-[calc(100vh-120px)] overflow-hidden">
                                <Card className="h-full border-none shadow-[0_20px_50px_rgba(0,0,0,0.15)] flex flex-col rounded-sm overflow-hidden bg-white ring-1 ring-gray-100">
                                    <div className="p-10 overflow-y-auto flex-1 custom-scrollbar">
                                        <div className="flex items-start justify-between mb-10">
                                            <div className="flex items-center gap-6">
                                                <div className="h-24 w-24 bg-gray-50 border rounded-xl p-4 flex items-center justify-center shadow-inner group">
                                                    <img src={selectedJob.company?.logoUrl || ''} className="max-h-full max-w-full object-contain group-hover:scale-110 transition-transform" alt="" />
                                                </div>
                                                <div>
                                                    <h3 className="text-3xl font-black text-gray-800 uppercase tracking-tighter leading-none mb-2">{selectedJob.title}</h3>
                                                    <Link href={`/companies/${selectedJob.company?.id}`} className="text-[#005aff] font-black text-sm uppercase tracking-widest hover:underline inline-flex items-center gap-2">
                                                        {selectedJob.company?.name} <ArrowRight className="h-3 w-3" />
                                                    </Link>
                                                </div>
                                            </div>
                                            <Button variant="ghost" size="icon" onClick={() => setSelectedJob(null)} className="rounded-full hover:bg-red-50 hover:text-red-500 h-12 w-12 transition-all">
                                                <Zap className="h-6 w-6 rotate-45" />
                                            </Button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                                            <div className="bg-blue-50/30 p-6 rounded-sm border border-blue-100/20 flex flex-col justify-center">
                                                <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Mức lương tối đa</p>
                                                <p className="text-[#005aff] font-black text-xl italic">{formatSalary(selectedJob.salaryMin, selectedJob.salaryMax)}</p>
                                            </div>
                                            <div className="bg-orange-50/30 p-6 rounded-sm border border-orange-100/20 flex flex-col justify-center">
                                                <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Vị trí làm việc</p>
                                                <p className="text-[#ff9100] font-black text-xl italic truncate">{selectedJob.location}</p>
                                            </div>
                                            <div className="bg-green-50/30 p-6 rounded-sm border border-green-100/20 flex flex-col justify-center">
                                                <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-widest mb-1">Hình thức</p>
                                                <p className="text-green-600 font-black text-xl italic truncate uppercase">{selectedJob.workType || 'Toàn thời gian'}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-12">
                                            <div className="relative">
                                                <div className="absolute -left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-[#005aff] to-transparent"></div>
                                                <h4 className="font-black text-gray-800 uppercase text-xs tracking-[0.2em] mb-6">Mô tả công việc chi tiết</h4>
                                                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed font-bold opacity-90">{selectedJob.description}</p>
                                            </div>
                                            <div className="relative">
                                                <div className="absolute -left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-[#ff9100] to-transparent"></div>
                                                <h4 className="font-black text-gray-800 uppercase text-xs tracking-[0.2em] mb-6">Yêu cầu & Kỹ năng</h4>
                                                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed font-bold opacity-90">{selectedJob.requirements || 'Trao đổi khi phỏng vấn'}</p>
                                            </div>
                                            <div className="relative">
                                                <div className="absolute -left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-green-500 to-transparent"></div>
                                                <h4 className="font-black text-gray-800 uppercase text-xs tracking-[0.2em] mb-6">Quyền lợi đãi ngộ</h4>
                                                <p className="text-gray-600 text-sm whitespace-pre-line leading-relaxed font-bold opacity-90">{selectedJob.benefits || 'Chế độ đãi ngộ hấp dẫn theo năng lực'}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-10 bg-gray-50 border-t border-gray-100 flex gap-6">
                                        <Button className="flex-1 bg-[#005aff] hover:bg-blue-700 text-white font-black py-10 rounded-sm uppercase tracking-[0.3em] italic text-sm shadow-xl shadow-blue-200" asChild>
                                            <Link href={`/jobs/${selectedJob.id}`}>NỘP ĐƠN ỨNG TUYỂN CHIẾN THẦN</Link>
                                        </Button>
                                        <Button variant="outline" className="border-2 border-gray-200 font-black py-10 px-10 rounded-sm uppercase tracking-widest hover:bg-white hover:border-[#ff9100] hover:text-[#ff9100] transition-all">
                                            LƯU VIỆC LÀM
                                        </Button>
                                    </div>
                                </Card>
                            </div>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
}
