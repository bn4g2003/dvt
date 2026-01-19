'use client';

import Link from 'next/link';
import { Briefcase, Mail, Phone, MapPin, Facebook, Linkedin, Youtube, Github, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export function Footer() {
    return (
        <footer className="bg-[#0f172a] text-gray-400 pt-20 pb-10">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand & Info */}
                    <div className="space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <Briefcase className="h-8 w-8 text-[#005aff]" />
                            <span className="text-2xl font-black text-white italic uppercase tracking-tighter">IT JOBS</span>
                        </Link>
                        <p className="text-sm leading-relaxed font-medium">
                            Nền tảng kết nối nhân tài IT hàng đầu Việt Nam. Chúng tôi sử dụng công nghệ AI để giúp bạn tìm thấy cơ hội nghề nghiệp phù hợp nhất.
                        </p>
                        <div className="flex gap-4">
                            <Link href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#005aff] hover:text-white transition-all">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#005aff] hover:text-white transition-all">
                                <Linkedin className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="h-10 w-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[#005aff] hover:text-white transition-all">
                                <Youtube className="h-5 w-5" />
                            </Link>
                        </div>
                    </div>

                    {/* For Candidates */}
                    <div>
                        <h3 className="text-white font-black uppercase text-xs tracking-widest mb-6 border-l-4 border-[#005aff] pl-3">Dành cho ứng viên</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link href="/jobs" className="hover:text-white transition-colors">Tìm việc làm mới nhất</Link></li>
                            <li><Link href="/companies" className="hover:text-white transition-colors">Danh sách công ty IT</Link></li>
                            <li><Link href="/candidate/cv" className="hover:text-white transition-colors">Tạo CV chuyên nghiệp</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Cẩm nang nghề nghiệp</Link></li>
                        </ul>
                    </div>

                    {/* For Employers */}
                    <div>
                        <h3 className="text-white font-black uppercase text-xs tracking-widest mb-6 border-l-4 border-[#ff9100] pl-3">Nhà tuyển dụng</h3>
                        <ul className="space-y-4 text-sm font-bold">
                            <li><Link href="/employer/jobs/new" className="hover:text-white transition-colors">Đăng tin tuyển dụng</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Tìm kiếm nhân tài</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Giải pháp HR Tech</Link></li>
                            <li><Link href="#" className="hover:text-white transition-colors">Báo cáo thị trường IT</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="space-y-6">
                        <h3 className="text-white font-black uppercase text-xs tracking-widest mb-6 border-l-4 border-green-500 pl-3">Đăng ký bản tin</h3>
                        <p className="text-sm font-medium leading-relaxed">Nhận ngay thông tin việc làm IT hot nhất hàng tuần qua email.</p>
                        <div className="relative">
                            <Input
                                placeholder="Email của bạn..."
                                className="bg-gray-800 border-none h-12 rounded-sm text-white focus-visible:ring-1 focus-visible:ring-[#005aff] pr-12 font-bold"
                            />
                            <Button size="icon" className="absolute right-1 top-1 h-10 w-10 bg-[#005aff] hover:bg-blue-600 rounded-sm">
                                <Send className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <div className="pt-10 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-wrap justify-center gap-8 text-[10px] font-black uppercase tracking-widest">
                        <Link href="#" className="hover:text-white transition-colors">Điều khoản dịch vụ</Link>
                        <Link href="#" className="hover:text-white transition-colors">Chính sách bảo mật</Link>
                        <Link href="#" className="hover:text-white transition-colors">Quy chế hoạt động</Link>
                        <Link href="#" className="hover:text-white transition-colors">Giải quyết khiếu nại</Link>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-50 text-center md:text-right">
                        © 2025 IT JOBS PLATFORM. POWERED BY AGENTIC AI.
                    </p>
                </div>
            </div>
        </footer>
    );
}
