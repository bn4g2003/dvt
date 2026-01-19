'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useAuth } from '@/hooks/useAuth';
import { Briefcase, User, LogOut, Settings, Building2 } from 'lucide-react';

export function Header() {
    const { user, isAuthenticated, logout, isCandidate, isEmployer, isAdmin } = useAuth();
    const pathname = usePathname();

    const getDashboardLink = () => {
        if (isAdmin) return '/admin/dashboard';
        if (isEmployer) return '/employer/dashboard';
        return '/candidate/dashboard';
    };

    const getInitials = (email: string) => {
        return email.charAt(0).toUpperCase();
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-6xl">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2">
                    <Briefcase className="h-7 w-7 text-[#005aff]" />
                    <span className="text-2xl font-black text-[#005aff] tracking-tighter uppercase">IT Jobs</span>
                </Link>

                {/* Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    <Link
                        href="/jobs"
                        className={`text-[15px] font-bold transition-colors hover:text-[#005aff] ${pathname === '/jobs' ? 'text-[#005aff]' : 'text-gray-600'
                            }`}
                    >
                        VIỆC LÀM
                    </Link>
                    <Link
                        href="/companies"
                        className={`text-[15px] font-bold transition-colors hover:text-[#005aff] ${pathname.startsWith('/companies') ? 'text-[#005aff]' : 'text-gray-600'
                            }`}
                    >
                        CÔNG TY
                    </Link>
                </nav>

                {/* Auth */}
                <div className="flex items-center space-x-3">
                    {isAuthenticated && user ? (
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback className="bg-primary text-primary-foreground">
                                            {getInitials(user.email)}
                                        </AvatarFallback>
                                    </Avatar>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-56" align="end" forceMount>
                                <div className="flex items-center justify-start gap-2 p-2">
                                    <div className="flex flex-col space-y-1 leading-none">
                                        <p className="font-medium">{user.email}</p>
                                        <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
                                    </div>
                                </div>
                                <DropdownMenuSeparator />

                                <DropdownMenuItem asChild>
                                    <Link href={getDashboardLink()} className="cursor-pointer">
                                        <Settings className="mr-2 h-4 w-4" />
                                        Dashboard
                                    </Link>
                                </DropdownMenuItem>

                                {isCandidate && (
                                    <DropdownMenuItem asChild>
                                        <Link href="/candidate/profile" className="cursor-pointer">
                                            <User className="mr-2 h-4 w-4" />
                                            Hồ sơ
                                        </Link>
                                    </DropdownMenuItem>
                                )}

                                {isEmployer && (
                                    <DropdownMenuItem asChild>
                                        <Link href="/employer/company" className="cursor-pointer">
                                            <Building2 className="mr-2 h-4 w-4" />
                                            Công ty
                                        </Link>
                                    </DropdownMenuItem>
                                )}

                                <DropdownMenuSeparator />
                                <DropdownMenuItem className="cursor-pointer text-red-600" onClick={logout}>
                                    <LogOut className="mr-2 h-4 w-4" />
                                    Đăng xuất
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    ) : (
                        <>
                            <Button variant="ghost" className="font-bold text-gray-600 hover:text-[#005aff]" asChild>
                                <Link href="/login">ĐĂNG NHẬP</Link>
                            </Button>
                            <Button className="bg-[#ff9100] hover:bg-[#e68200] text-white font-bold p-6 rounded-sm shadow-sm" asChild>
                                <Link href="/register">ĐĂNG KÝ</Link>
                            </Button>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
}
