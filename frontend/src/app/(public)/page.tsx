'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Search, MapPin, Building2, Briefcase, TrendingUp, Users, CheckCircle2,
  ArrowRight, Star, Zap, Terminal, Globe, Smartphone, Newspaper, MessageSquare
} from 'lucide-react';
import { JobCard, JobCardSkeleton, formatSalary } from '@/components/jobs/JobCard';
import api from '@/lib/api';
import { Job, JobListResponse, Company } from '@/types';

export default function Home() {
  const router = useRouter();
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [recentJobs, setRecentJobs] = useState<Job[]>([]);
  const [featuredCompanies, setFeaturedCompanies] = useState<Company[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [loadingCompanies, setLoadingCompanies] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [jobsRes, companiesRes] = await Promise.all([
          api.get<JobListResponse>('/jobs', { params: { limit: 10, sort: 'newest' } }),
          api.get('/companies', { params: { limit: 12 } })
        ]);
        setRecentJobs(jobsRes.data.data);
        setFeaturedCompanies(companiesRes.data.data || companiesRes.data);
      } catch (error) {
        console.error('Failed to fetch homepage data:', error);
      } finally {
        setLoadingJobs(false);
        setLoadingCompanies(false);
      }
    };

    fetchData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (keyword) params.append('keyword', keyword);
    if (location) params.append('location', location);
    router.push(`/jobs?${params.toString()}`);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f4f7f6]">
      {/* Hero Section */}
      <section className="relative bg-[#005aff] text-white pt-20 pb-28 px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 skew-x-[-25deg] translate-x-1/4 animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-white/5 rounded-full blur-3xl"></div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="flex-1 space-y-8">
              <div className="inline-flex items-center gap-2 bg-blue-700/50 backdrop-blur px-4 py-2 rounded-full border border-blue-400/30">
                <span className="flex h-2 w-2 rounded-full bg-green-400 animate-ping"></span>
                <span className="text-[10px] font-black uppercase tracking-widest">Hơn 2,500+ việc làm IT mới hôm nay</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tighter uppercase italic">
                Nền tảng tuyển dụng <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">IT CHIẾN THẦN</span>
              </h1>

              <p className="text-lg md:text-xl text-blue-100 font-bold uppercase tracking-widest opacity-80 max-w-xl">
                Dùng AI để trích xuất CV và kết nối với các Tech Giant hàng đầu thế giới.
              </p>

              <Card className="shadow-2xl border-none rounded-sm overflow-visible ring-1 ring-white/20">
                <CardContent className="p-2 md:p-3 bg-white">
                  <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-center gap-2">
                    <div className="flex-1 w-full relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Chức danh, Kỹ năng, Công ty..."
                        className="pl-12 h-14 border-0 md:border-r border-gray-100 rounded-none text-gray-900 text-lg font-bold focus-visible:ring-0"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                      />
                    </div>
                    <div className="flex-1 w-full relative">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Địa điểm toàn quốc..."
                        className="pl-12 h-14 border-0 rounded-none text-gray-900 text-lg font-bold focus-visible:ring-0"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                      />
                    </div>
                    <Button type="submit" size="lg" className="w-full md:w-auto h-14 px-12 text-lg font-black bg-[#ff9100] hover:bg-[#e68200] text-white rounded-sm transition-all uppercase tracking-widest italic shadow-lg">
                      TÌM KIẾM
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="flex flex-wrap gap-4 items-center">
                <span className="text-xs font-black uppercase tracking-widest opacity-60">Từ khóa hot:</span>
                {['ReactJS', 'NodeJS', 'Python', 'DevOps', 'Golang'].map(skill => (
                  <Link key={skill} href={`/jobs?keyword=${skill}`} className="text-xs font-bold px-3 py-1.5 rounded bg-blue-700/40 border border-blue-400/20 hover:bg-white hover:text-[#005aff] transition-colors uppercase tracking-widest">
                    {skill}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden lg:flex w-1/3 flex-col gap-4">
              <Card className="bg-white/10 backdrop-blur border-white/20 p-6 rounded-sm rotate-3 hover:rotate-0 transition-transform cursor-pointer group">
                <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-12 rounded bg-white flex items-center justify-center">
                    <Briefcase className="h-6 w-6 text-[#005aff]" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-tighter">AI Match Score</h4>
                    <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest">Match your CV now</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-full bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-white animate-pulse"></div>
                  </div>
                  <p className="text-[10px] font-black text-right uppercase">75% Phù hợp</p>
                </div>
              </Card>
              <Card className="bg-white/10 backdrop-blur border-white/20 p-6 rounded-sm -rotate-3 hover:rotate-0 transition-transform cursor-pointer translate-x-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded bg-white flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-[#ff9100]" />
                  </div>
                  <div>
                    <h4 className="font-black text-sm uppercase tracking-tighter">Lương Trung Bình IT</h4>
                    <p className="text-[10px] opacity-60 font-bold uppercase tracking-widest">24.5 - 45.0 TRIỆU</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-10 border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Link href="/jobs" className="group p-6 rounded-sm border border-transparent hover:border-gray-100 hover:bg-gray-50/50 transition-all text-center space-y-2">
              <h3 className="text-4xl font-black text-gray-800 tracking-tighter italic group-hover:text-[#005aff] transition-colors">12.5K+</h3>
              <div className="h-1 w-8 bg-[#ff9100] mx-auto group-hover:w-12 transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">VIỆC LÀM MỚI</p>
            </Link>
            <Link href="/companies" className="group p-6 rounded-sm border border-transparent hover:border-gray-100 hover:bg-gray-50/50 transition-all text-center space-y-2">
              <h3 className="text-4xl font-black text-[#005aff] tracking-tighter italic">1.2K+</h3>
              <div className="h-1 w-8 bg-[#005aff] mx-auto group-hover:w-12 transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">TECH GIANTS</p>
            </Link>
            <Link href="/register" className="group p-6 rounded-sm border border-transparent hover:border-gray-100 hover:bg-gray-50/50 transition-all text-center space-y-2">
              <h3 className="text-4xl font-black text-gray-800 tracking-tighter italic group-hover:text-[#005aff] transition-colors">85K+</h3>
              <div className="h-1 w-8 bg-[#ff9100] mx-auto group-hover:w-12 transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ỨNG VIÊN</p>
            </Link>
            <div className="group p-6 rounded-sm border border-transparent hover:border-gray-100 hover:bg-gray-50/50 transition-all text-center space-y-2">
              <h3 className="text-4xl font-black text-[#ff9100] tracking-tighter italic">98%</h3>
              <div className="h-1 w-8 bg-[#005aff] mx-auto group-hover:w-12 transition-all"></div>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ĐỘ CHÍNH XÁC AI</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Jobs Section - MOVED UP */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black text-gray-800 uppercase tracking-tighter italic border-l-4 border-[#ff9100] pl-4">
                  VIỆC LÀM NỔI BẬT HÔM NAY
                </h2>
                <Link href="/jobs" className="text-xs font-black text-[#005aff] uppercase tracking-widest hover:underline">
                  Xem tất cả việc làm <ArrowRight className="inline h-4 w-4 ml-1" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {loadingJobs ? (
                  Array(6).fill(0).map((_, i) => (
                    <div key={i}><JobCardSkeleton /></div>
                  ))
                ) : recentJobs.slice(0, 6).map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onSelect={(job) => router.push(`/jobs/${job.id}`)}
                  />
                ))}
              </div>
            </div>

            {/* AI Banner Sidebar */}
            <div className="w-full lg:w-80 space-y-6">
              <Card className="rounded-sm border-none bg-[#0f172a] text-white p-8 shadow-2xl relative overflow-hidden group">
                <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform">
                  <Star className="h-40 w-40" />
                </div>
                <div className="relative z-10 space-y-6">
                  <h3 className="font-black text-2xl leading-none uppercase italic tracking-tighter">PHÂN TÍCH CV VỚI AI</h3>
                  <p className="text-[11px] text-gray-400 font-bold leading-relaxed uppercase tracking-widest">Tải CV lên để nhận điểm phù hợp và đề xuất việc làm tương ứng.</p>
                  <Button className="w-full bg-[#005aff] text-white hover:bg-blue-600 font-black border-none uppercase text-xs h-12 tracking-[0.1em]" asChild>
                    <Link href="/candidate/cv">THỬ NGAY BÂY GIỜ</Link>
                  </Button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>
      {/* Quick Categories */}
      <section className="py-12 bg-gray-50/50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-xl font-black uppercase text-gray-800 tracking-tighter italic">DANH MỤC PHỔ BIẾN</h2>
            <div className="h-1 w-16 bg-[#005aff] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Terminal, title: 'Backend Dev', count: '850+ jobs', color: 'blue' },
              { icon: Globe, title: 'Frontend Dev', count: '620+ jobs', color: 'orange' },
              { icon: Smartphone, title: 'Mobile App', count: '450+ jobs', color: 'green' },
              { icon: Zap, title: 'DevOps / AI', count: '320+ jobs', color: 'purple' },
            ].map((cat, i) => (
              <Link key={i} href={`/jobs?keyword=${cat.title}`} className="group bg-white p-8 rounded-sm border border-gray-100 hover:border-[#005aff] hover:shadow-xl transition-all">
                <cat.icon className="h-10 w-10 mb-6 text-gray-300 group-hover:text-[#005aff] transition-colors" />
                <h4 className="font-black text-gray-800 uppercase tracking-tighter mb-2">{cat.title}</h4>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{cat.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Companies */}
      <section className="py-20 bg-white border-y">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex items-center justify-between mb-16">
            <div className="space-y-4">
              <h2 className="text-2xl font-black text-gray-800 uppercase tracking-tighter italic border-l-8 border-[#ff9100] pl-6">
                NHÀ TUYỂN DỤNG HÀNG ĐẦU
              </h2>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] ml-8">Kết nối với các Tech Giant hàng đầu và xây dựng sự nghiệp của bạn.</p>
            </div>
            <Link href="/companies" className="bg-gray-100 hover:bg-[#005aff] hover:text-white text-gray-500 font-black text-[10px] uppercase tracking-widest p-4 rounded-none transition-all inline-flex items-center gap-3">
              XEM TẤT CẢ <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {loadingCompanies ? (
              Array(4).fill(0).map((_, i) => (
                <Card key={i} className="p-8 border-gray-100 rounded-sm shadow-sm space-y-6">
                  <div className="flex flex-col items-center gap-4">
                    <Skeleton className="h-20 w-20 rounded-xl" />
                    <div className="space-y-2 flex flex-col items-center">
                      <Skeleton className="h-4 w-32" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-50 flex justify-between">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-6" />
                  </div>
                </Card>
              ))
            ) : featuredCompanies.slice(0, 8).map((company) => (
              <Link key={company.id} href={`/companies/${company.id}`} className="group relative bg-white border border-gray-100 p-8 rounded-sm hover:-translate-y-2 transition-all duration-500 hover:shadow-[0_40px_80px_rgba(0,0,0,0.1)]">
                <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="h-8 w-8 bg-[#005aff] rounded-full flex items-center justify-center shadow-lg shadow-blue-200">
                    <ArrowRight className="h-4 w-4 text-white" />
                  </div>
                </div>
                <div className="flex flex-col items-center gap-6">
                  <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center p-4 border border-gray-100 shadow-sm group-hover:shadow-xl group-hover:border-blue-100 transition-all duration-700 overflow-hidden relative">
                    <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    {company.logoUrl ? (
                      <img src={company.logoUrl} alt={company.name} className="w-full h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-500 opacity-80 group-hover:opacity-100" />
                    ) : (
                      <Building2 className="h-12 w-12 text-gray-200" />
                    )}
                  </div>
                  <div className="space-y-2 text-center">
                    <h3 className="font-black text-gray-800 uppercase tracking-tighter group-hover:text-[#005aff] transition-colors line-clamp-1">{company.name}</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{company.location || 'VIETNAM'}</p>
                  </div>
                  <div className="pt-6 mt-2 border-t border-gray-100 flex items-center justify-between w-full">
                    <div className="flex flex-col items-start">
                      <span className="text-[10px] font-black text-gray-300 uppercase leading-none mb-1">Đang tuyển</span>
                      <span className="text-base font-black text-[#005aff] italic tracking-tighter">8+ Vị trí</span>
                    </div>
                    <Badge variant="outline" className="h-8 w-8 p-0 rounded-sm border-gray-100 flex items-center justify-center group-hover:border-[#ff9100] group-hover:bg-orange-50 transition-all">
                      <TrendingUp className="h-4 w-4 text-gray-300 group-hover:text-[#ff9100]" />
                    </Badge>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Community / Newsletter - Unified with Whitespace removal */}
      <section className="py-12 bg-gray-50/50 border-b">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="bg-white p-8 md:p-12 border border-gray-100 rounded-sm shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1 space-y-4">
              <h3 className="text-2xl font-black text-gray-800 uppercase italic tracking-tighter">SẴN SÀNG CHO SỰ NGHIỆP IT ĐỈNH CAO?</h3>
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Tham gia cùng 85,000+ lập trình viên và nhận tin tuyển dụng độc quyền mỗi tuần.</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <Input placeholder="Email của bạn..." className="h-14 font-bold border-gray-100 rounded-none w-full md:w-80" />
              <Button className="bg-[#ff9100] hover:bg-[#e68200] text-white font-black px-8 h-14 rounded-none uppercase tracking-widest italic">ĐĂNG KÝ</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-[#005aff] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="bg-white/10 p-5 rounded-full backdrop-blur-sm border border-white/20">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-black uppercase tracking-widest text-lg">Thông tin xác thực</h4>
                <p className="text-sm text-blue-100 leading-relaxed font-bold opacity-70 italic">Mọi tin tuyển dụng đều được kiểm duyệt bởi chuyên gia công nghệ.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="bg-white/10 p-5 rounded-full backdrop-blur-sm border border-white/20">
                <Smartphone className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-black uppercase tracking-widest text-lg">Hệ sinh thái Mobile</h4>
                <p className="text-sm text-blue-100 leading-relaxed font-bold opacity-70 italic">Ứng tuyển mọi lúc mọi nơi với ứng dụng IT Jobs trên iOS & Android.</p>
              </div>
            </div>
            <div className="flex flex-col items-center text-center gap-6">
              <div className="bg-white/10 p-5 rounded-full backdrop-blur-sm border border-white/20">
                <Users className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h4 className="font-black uppercase tracking-widest text-lg">Cộng đồng 1M+</h4>
                <p className="text-sm text-blue-100 leading-relaxed font-bold opacity-70 italic">Kết nối với hơn 1 triệu lập trình viên trên toàn cầu.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Missing icons mock
function BarChart3(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M3 3v18h18" />
      <path d="M18 17V9" />
      <path d="M13 17V5" />
      <path d="M8 17v-3" />
    </svg>
  );
}
