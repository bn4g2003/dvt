'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Loader2, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function LoginPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

    const validate = () => {
        const newErrors: { email?: string; password?: string } = {};

        if (!email) {
            newErrors.email = 'Vui lòng nhập email';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Email không hợp lệ';
        }

        if (!password) {
            newErrors.password = 'Vui lòng nhập mật khẩu';
        } else if (password.length < 6) {
            newErrors.password = 'Mật khẩu phải có ít nhất 6 ký tự';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        try {
            await login({ email, password });
            toast.success('Đăng nhập thành công!');
        } catch (error: any) {
            const message = error.response?.data?.message || 'Đăng nhập thất bại';
            toast.error(message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen grid grid-cols-1 lg:grid-cols-3 bg-white">
            {/* Left side - Image (2/3) */}
            <div className="hidden lg:flex lg:col-span-2 relative overflow-hidden bg-[#005aff]">
                <img
                    src="/images/auth/login_bg.png"
                    alt="Success Career"
                    className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="relative z-10 p-20 flex flex-col justify-end h-full text-white max-w-3xl">
                    <div className="mb-10">
                        <div className="h-1.5 w-24 bg-[#ff9100] mb-8"></div>
                        <h2 className="text-6xl font-black leading-tight mb-6 uppercase tracking-tighter">
                            NÂNG TẦM SỰ NGHIỆP <br /> CÙNG IT JOBS
                        </h2>
                        <p className="text-2xl font-medium text-gray-200/90 leading-relaxed">
                            Hơn 2,000+ cơ hội việc làm IT mỗi tháng từ các tập đoàn công nghệ hàng đầu đang chờ đón bạn.
                        </p>
                    </div>
                    <div className="flex items-center gap-8 opacity-80">
                        <div className="text-center">
                            <p className="text-3xl font-black">50k+</p>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#ff9100]">Ứng viên</p>
                        </div>
                        <div className="w-px h-8 bg-white/20"></div>
                        <div className="text-center">
                            <p className="text-3xl font-black">1.2k+</p>
                            <p className="text-xs font-bold uppercase tracking-widest text-[#ff9100]">Công ty</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Form (1/3) */}
            <div className="lg:col-span-1 flex items-center justify-center p-8 lg:p-12 bg-white border-l border-gray-100">
                <div className="w-full max-w-sm">
                    <div className="text-center mb-12">
                        <div className="flex justify-center mb-6">
                            <div className="bg-blue-50 p-5 rounded-full ring-8 ring-blue-50/50">
                                <Briefcase className="h-10 w-10 text-[#005aff]" />
                            </div>
                        </div>
                        <h1 className="text-3xl font-black text-gray-800 uppercase tracking-tight mb-2">Chào mừng trở lại</h1>
                        <p className="text-gray-500 font-medium">Đăng nhập để tiếp tục hành trình của bạn</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase tracking-wider">Email đăng nhập</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="name@email.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                disabled={isLoading}
                                className={`h-12 bg-gray-50 border-gray-200 focus:ring-[#005aff] rounded-sm transition-all ${errors.email ? 'border-red-500 shadow-sm shadow-red-50' : ''}`}
                            />
                            {errors.email && (
                                <p className="text-[11px] font-bold text-red-500 mt-1">{errors.email}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <Label htmlFor="password" className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mật khẩu</Label>
                                <Link href="/forgot-password" className="text-[11px] font-bold text-[#005aff] hover:underline uppercase tracking-tight">Quên mật khẩu?</Link>
                            </div>
                            <div className="relative">
                                <Input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                    className={`h-12 bg-gray-50 border-gray-200 focus:ring-[#005aff] rounded-sm pr-11 ${errors.password ? 'border-red-500 shadow-sm shadow-red-50' : ''}`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 p-1 hover:text-gray-600 transition-colors"
                                >
                                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-[11px] font-bold text-red-500 mt-1">{errors.password}</p>
                            )}
                        </div>

                        <Button type="submit" className="w-full h-14 bg-[#005aff] hover:bg-blue-700 text-white font-black text-lg shadow-xl shadow-blue-100 rounded-sm transition-all" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                    ĐANG XỬ LÝ...
                                </>
                            ) : (
                                'ĐĂNG NHẬP NGAY'
                            )}
                        </Button>

                        <div className="pt-8 text-center border-t border-gray-100">
                            <p className="text-sm text-gray-500 font-medium">Bạn mới biết đến IT Jobs?</p>
                            <Link href="/register" className="mt-2 block text-[#ff9100] hover:text-[#e68200] font-black underline decoration-2 underline-offset-4 uppercase tracking-wider text-sm">
                                TẠO TÀI KHOẢN MIỄN PHÍ
                            </Link>
                        </div>
                    </form>

                    <div className="mt-16 text-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.25em]">
                            © 2024 IT JOBS PLATFORM. ALL RIGHTS RESERVED.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
