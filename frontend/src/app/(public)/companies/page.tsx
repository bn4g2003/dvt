'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Search, Building2, MapPin, Users, TrendingUp, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import api from '@/lib/api';
import { Company } from '@/types';

interface CompanyListResponse {
    data: Company[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

function CompanyCardSkeleton() {
    return (
        <Card className="rounded-sm border-none shadow-sm h-full">
            <CardContent className="p-6">
                <div className="flex flex-col items-center text-center gap-4">
                    <Skeleton className="h-24 w-24 rounded-2xl" />
                    <div className="space-y-2 w-full">
                        <Skeleton className="h-5 w-3/4 mx-auto" />
                        <Skeleton className="h-3 w-1/2 mx-auto" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

function CompanyCard({ company }: { company: Company }) {
    return (
        <Link href={`/companies/${company.id}`} className="group h-full">
            <Card className="rounded-sm border-none shadow-sm hover:shadow-xl transition-all duration-300 h-full overflow-hidden bg-white ring-1 ring-gray-100 group-hover:ring-[#005aff]/20 flex flex-col">
                <div className="p-8 flex flex-col items-center text-center flex-1">
                    <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-4 border border-gray-50 shadow-sm group-hover:border-blue-100 group-hover:shadow-md transition-all mb-6 relative">
                        <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                        {company.logoUrl ? (
                            <img
                                src={company.logoUrl}
                                alt={company.name}
                                className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all"
                            />
                        ) : (
                            <Building2 className="h-10 w-10 text-gray-200" />
                        )}
                    </div>

                    <h3 className="font-black text-gray-800 uppercase tracking-tighter text-lg mb-2 group-hover:text-[#005aff] transition-colors line-clamp-2 min-h-[3.5rem] flex items-center">
                        {company.name}
                    </h3>

                    <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
                        <Badge variant="outline" className="bg-gray-50 border-gray-100 text-[10px] font-bold text-gray-500 uppercase px-2 py-0.5">
                            <MapPin className="h-3 w-3 mr-1" /> {company.location || 'Toàn quốc'}
                        </Badge>
                        {company.companySize && (
                            <Badge variant="outline" className="bg-blue-50/50 border-blue-100 text-[10px] font-bold text-[#005aff] uppercase px-2 py-0.5">
                                <Users className="h-3 w-3 mr-1" /> {company.companySize} NHÂN VIÊN
                            </Badge>
                        )}
                    </div>

                    <p className="text-gray-400 text-xs font-bold leading-relaxed line-clamp-3 mb-6 flex-1">
                        {company.description || 'Chưa cập nhật giới thiệu công ty.'}
                    </p>
                </div>

                <div className="p-4 bg-gray-50/50 border-t border-gray-50 group-hover:bg-[#005aff]/5 transition-colors">
                    <span className="text-[10px] font-black text-[#005aff] uppercase tracking-widest block text-center">
                        XEM CHI TIẾT CÔNG TY
                    </span>
                </div>
            </Card>
        </Link>
    );
}

export default function CompaniesPage() {
    const [companies, setCompanies] = useState<Company[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({ page: 1, total: 0, totalPages: 0 });

    const fetchCompanies = async (page = 1) => {
        setLoading(true);
        try {
            const response = await api.get<CompanyListResponse>('/companies', {
                params: { page, limit: 12 },
            });
            setCompanies(response.data.data);
            setPagination({
                page: response.data.pagination.page,
                total: response.data.pagination.total,
                totalPages: response.data.pagination.totalPages,
            });
        } catch (error) {
            console.error('Failed to fetch companies:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCompanies();
    }, []);

    const filteredCompanies = companies.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col min-h-screen bg-[#f4f7f6]">
            {/* Header Strip */}
            <section className="bg-[#005aff] text-white pt-16 pb-24 px-4 overflow-hidden relative">
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2"></div>
                <div className="container mx-auto max-w-6xl relative z-10">
                    <div className="max-w-2xl">
                        <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic">
                            KHÁM PHÁ CÔNG TY IT
                        </h1>
                        <p className="text-blue-100 font-bold uppercase tracking-widest opacity-80 text-sm md:text-base">
                            KẾT NỐI VỚI HÀNG NGÀN DOANH NGHIỆP CÔNG NGHỆ HÀNG ĐẦU VIỆT NAM.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div className="container mx-auto px-4 -mt-10 pb-20 max-w-6xl relative z-10">
                <Card className="shadow-2xl border-none rounded-sm overflow-hidden mb-12">
                    <CardContent className="p-2 md:p-3 bg-white">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-[#005aff]" />
                            <Input
                                placeholder="Tìm kiếm công ty theo tên..."
                                className="pl-12 h-14 border-0 text-lg font-black focus-visible:ring-0 text-gray-900"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                    </CardContent>
                </Card>

                {/* Results Info */}
                <div className="flex items-center justify-between mb-8 px-2">
                    <h2 className="text-sm font-black text-gray-800 uppercase tracking-widest flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 text-[#ff9100]" /> Danh sách doanh nghiệp
                    </h2>
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest bg-white px-3 py-1 rounded-full border">
                        {loading ? 'Đang tải...' : `${pagination.total} CÔNG TY`}
                    </span>
                </div>

                {/* Companies Grid */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {loading ? (
                        Array(8).fill(0).map((_, i) => <CompanyCardSkeleton key={i} />)
                    ) : filteredCompanies.length > 0 ? (
                        filteredCompanies.map((company) => (
                            <CompanyCard key={company.id} company={company} />
                        ))
                    ) : (
                        <Card className="col-span-full border-none shadow-sm">
                            <CardContent className="p-20 text-center">
                                <Building2 className="h-16 w-16 mx-auto text-gray-100 mb-6" />
                                <h3 className="font-black text-xl text-gray-800 uppercase italic">Không tìm thấy công ty</h3>
                                <p className="text-gray-400 font-bold text-sm tracking-wide mt-2">
                                    Thử tìm kiếm với từ khóa khác để có kết quả tốt hơn.
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-16 bg-white p-4 rounded-sm border border-gray-100 shadow-sm w-fit mx-auto">
                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-gray-100 text-[#005aff]"
                            disabled={pagination.page <= 1}
                            onClick={() => fetchCompanies(pagination.page - 1)}
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>

                        <div className="flex items-center gap-2">
                            {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                                const p = i + 1;
                                return (
                                    <button
                                        key={p}
                                        onClick={() => fetchCompanies(p)}
                                        className={`w-10 h-10 rounded-full font-black text-xs transition-all ${pagination.page === p ? 'bg-[#005aff] text-white shadow-lg shadow-blue-200' : 'text-gray-400 hover:bg-gray-50'}`}
                                    >
                                        {p}
                                    </button>
                                );
                            })}
                        </div>

                        <Button
                            variant="ghost"
                            size="icon"
                            className="rounded-full hover:bg-gray-100 text-[#005aff]"
                            disabled={pagination.page >= pagination.totalPages}
                            onClick={() => fetchCompanies(pagination.page + 1)}
                        >
                            <ChevronRight className="h-5 w-5" />
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
