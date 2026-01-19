'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Briefcase, Loader2, Eye, EyeOff, User, Building2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function RegisterPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { register } = useAuth();

    const defaultRole = searchParams.get('role') === 'employer' ? 'employer' : 'candidate';

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState<'candidate' | 'employer'>(defaultRole);
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [errors, setErrors] = useState<{
        email?: string;
        password?: string;
        confirmPassword?: string;
    }>({});

    const validate = () => {
        const newErrors: typeof errors = {};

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

        if (!confirmPassword) {
            newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu';
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = 'Mật khẩu không khớp';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validate()) return;

        setIsLoading(true);
        try {
            await register({ email, password, role });
            toast.success('Đăng ký thành công! Vui lòng đăng nhập.');
            router.push('/login');
        } catch (error: any) {
            const message = error.response?.data?.message || 'Đăng ký thất bại';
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
                    src="/images/auth/register_bg.png"
                    alt="Success Career"
                    className="absolute inset-0 w-full h-full object-cover opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="relative z-10 p-20 flex flex-col justify-end h-full text-white max-w-3xl">
                    <div className="mb-10">
                        <div className="h-1.5 w-24 bg-[#ff9100] mb-8"></div>
                        <h2 className="text-6xl font-black leading-tight mb-6 uppercase tracking-tighter">
                            KHÁM PHÁ TIỀM NĂNG <br /> VÔ HẠN CỦA BẠN
                        </h2>
                        <p className="text-2xl font-medium text-gray-200/90 leading-relaxed">
                            Tham gia cộng đồng IT lớn nhất Việt Nam để kết nối với các nhà tuyển dụng hàng đầu và nhận lộ trình thăng tiến sự nghiệp.
                        </p>
                    </div>
                    <div className="grid grid-cols-3 gap-8 opacity-90 max-w-2xl">
                        <div className="p-4 rounded-sm bg-white/10 backdrop-blur-sm">
                            <p className="text-2xl font-black mb-1">Xác thực</p>
                            <p className="text-[10px] uppercase font-bold text-[#ff9100]">Thông tin tin cậy</p>
                        </div>
                        <div className="p-4 rounded-sm bg-white/10 backdrop-blur-sm">
                            <p className="text-2xl font-black mb-1">AI Phân tích</p>
                            <p className="text-[10px] uppercase font-bold text-[#ff9100]">Tối ưu hóa CV</p>
                        </div>
                        <div className="p-4 rounded-sm bg-white/10 backdrop-blur-sm">
                            <p className="text-2xl font-black mb-1">Cơ hội</p>
                            <p className="text-[10px] uppercase font-bold text-[#ff9100]">Việc làm mơ ước</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right side - Form (1/3) */}
            <div className="lg:col-span-1 flex items-center justify-center p-8 lg:p-12 bg-white border-l border-gray-100 overflow-y-auto">
                <div className="w-full max-w-md py-10">
                    <div className="text-center mb-10">
                        <h1 className="text-4xl font-black text-gray-800 uppercase tracking-tight mb-3">Tạo tài khoản</h1>
                        <p className="text-gray-500 font-medium italic">Gia nhập đội ngũ nhân sự số 1 cùng IT Jobs</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Role Selection */}
                        <div className="space-y-4">
                            <Label className="text-xs font-bold text-gray-700 uppercase tracking-wider block text-center">Bạn tham gia với vai trò?</Label>
                            <RadioGroup
                                value={role}
                                onValueChange={(value) => setRole(value as 'candidate' | 'employer')}
                                className="grid grid-cols-2 gap-4"
                            >
                                <Label
                                    htmlFor="candidate"
                                    className={`flex flex-col items-center justify-center rounded-sm border-2 p-4 cursor-pointer transition-all duration-300 relative group ${role === 'candidate'
                                        ? 'border-[#005aff] bg-blue-50/50'
                                        : 'border-gray-100 hover:border-gray-200'
                                        }`}
                                >
                                    <RadioGroupItem value="candidate" id="candidate" className="sr-only" />
                                    <User className={`h-8 w-8 mb-2 ${role === 'candidate' ? 'text-[#005aff]' : 'text-gray-300'}`} />
                                    <span className={`text-sm font-black uppercase tracking-tight ${role === 'candidate' ? 'text-[#005aff]' : 'text-gray-400'}`}>
                                        Ứng viên
                                    </span>
                                </Label>
                                <Label
                                    htmlFor="employer"
                                    className={`flex flex-col items-center justify-center rounded-sm border-2 p-4 cursor-pointer transition-all duration-300 relative group ${role === 'employer'
                                        ? 'border-[#005aff] bg-blue-50/50'
                                        : 'border-gray-100 hover:border-gray-200'
                                        }`}
                                >
                                    <RadioGroupItem value="employer" id="employer" className="sr-only" />
                                    <Building2 className={`h-8 w-8 mb-2 ${role === 'employer' ? 'text-[#005aff]' : 'text-gray-300'}`} />
                                    <span className={`text-sm font-black uppercase tracking-tight ${role === 'employer' ? 'text-[#005aff]' : 'text-gray-400'}`}>
                                        Tuyển dụng
                                    </span>
                                </Label>
                            </RadioGroup>
                        </div>

                        <div className="space-y-6 pt-4 border-t border-gray-50">
                            {/* Email */}
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-xs font-bold text-gray-700 uppercase tracking-wider">Email liên hệ</Label>
                                <Input
                                    id="email"
                                    type="email"
                                    placeholder="yourname@gmail.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                    className={`h-12 bg-gray-50 border-gray-200 focus:ring-[#005aff] rounded-sm transition-all ${errors.email ? 'border-red-500 shadow-sm shadow-red-50' : ''}`}
                                />
                                {errors.email && (
                                    <p className="text-[11px] font-bold text-red-500 mt-1">{errors.email}</p>
                                )}
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-xs font-bold text-gray-700 uppercase tracking-wider">Mật khẩu</Label>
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

                            {/* Confirm Password */}
                            <div className="space-y-2">
                                <Label htmlFor="confirmPassword" className="text-xs font-bold text-gray-700 uppercase tracking-wider">Xác nhận lại</Label>
                                <Input
                                    id="confirmPassword"
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    disabled={isLoading}
                                    className={`h-12 bg-gray-50 border-gray-200 focus:ring-[#005aff] rounded-sm transition-all ${errors.confirmPassword ? 'border-red-500 shadow-sm shadow-red-50' : ''}`}
                                />
                                {errors.confirmPassword && (
                                    <p className="text-[11px] font-bold text-red-500 mt-1">{errors.confirmPassword}</p>
                                )}
                            </div>
                        </div>

                        <Button type="submit" className="w-full h-14 bg-[#ff9100] hover:bg-[#e68200] text-white font-black text-xl shadow-xl shadow-orange-100 rounded-sm transition-all" disabled={isLoading}>
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-6 w-6 animate-spin" />
                                    ĐANG XỬ LÝ...
                                </>
                            ) : (
                                'ĐĂNG KÝ NGAY'
                            )}
                        </Button>

                        <div className="pt-8 text-center border-t border-gray-100">
                            <p className="text-sm text-gray-500 font-medium">Bạn đã có tài khoản?</p>
                            <Link href="/login" className="mt-2 block text-[#005aff] hover:text-blue-700 font-black underline decoration-2 underline-offset-4 uppercase tracking-wider text-sm">
                                QUAY LẠI ĐĂNG NHẬP
                            </Link>
                        </div>
                    </form>

                    <div className="mt-12 text-center">
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-[0.25em]">
                            CHÍNH SÁCH BẢO MẬT & ĐIỀU KHOẢN SỬ DỤNG
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
