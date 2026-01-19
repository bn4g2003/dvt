'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
    LayoutDashboard,
    User,
    FileText,
    Briefcase,
    ClipboardList,
    Building2,
    PlusCircle,
    Users,
    BarChart3,
    Menu,
    Bell,
} from 'lucide-react';

export interface SidebarItem {
    title: string;
    href: string;
    icon: React.ReactNode;
}

interface SidebarProps {
    items: SidebarItem[];
    title: string;
}

// Sidebar content component
function SidebarContent({ items, title }: SidebarProps) {
    const pathname = usePathname();

    return (
        <div className="flex h-full flex-col">
            <div className="flex h-14 items-center border-b px-4">
                <span className="text-lg font-semibold">{title}</span>
            </div>
            <ScrollArea className="flex-1 py-4">
                <nav className="grid gap-1 px-2">
                    {items.map((item) => {
                        const isActive = pathname === item.href || (item.href !== '/candidate/dashboard' && item.href !== '/employer/dashboard' && item.href !== '/admin/dashboard' && pathname.startsWith(item.href));
                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant={isActive ? 'secondary' : 'ghost'}
                                    className={cn(
                                        'w-full justify-start gap-3',
                                        isActive && 'bg-muted font-medium'
                                    )}
                                >
                                    {item.icon}
                                    {item.title}
                                </Button>
                            </Link>
                        );
                    })}
                </nav>
            </ScrollArea>
        </div>
    );
}

// Desktop sidebar
export function Sidebar({ items, title }: SidebarProps) {
    return (
        <aside className="hidden w-64 shrink-0 border-r bg-background md:block">
            <SidebarContent items={items} title={title} />
        </aside>
    );
}

// Mobile sidebar (Sheet)
export function MobileSidebar({ items, title }: SidebarProps) {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-0">
                <SidebarContent items={items} title={title} />
            </SheetContent>
        </Sheet>
    );
}

// Predefined menu items
export const candidateMenuItems: SidebarItem[] = [
    { title: 'Dashboard', href: '/candidate/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { title: 'Hồ sơ', href: '/candidate/profile', icon: <User className="h-4 w-4" /> },
    { title: 'Quản lý CV', href: '/candidate/cv', icon: <FileText className="h-4 w-4" /> },
    { title: 'Tìm việc', href: '/candidate/jobs', icon: <Briefcase className="h-4 w-4" /> },
    { title: 'Đơn ứng tuyển', href: '/candidate/applications', icon: <ClipboardList className="h-4 w-4" /> },
    { title: 'Thông báo', href: '/candidate/notifications', icon: <Bell className="h-4 w-4" /> },
];

export const employerMenuItems: SidebarItem[] = [
    { title: 'Dashboard', href: '/employer/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { title: 'Thông tin công ty', href: '/employer/company', icon: <Building2 className="h-4 w-4" /> },
    { title: 'Quản lý tin tuyển dụng', href: '/employer/jobs', icon: <Briefcase className="h-4 w-4" /> },
    { title: 'Đăng tin mới', href: '/employer/jobs/new', icon: <PlusCircle className="h-4 w-4" /> },
];

export const adminMenuItems: SidebarItem[] = [
    { title: 'Dashboard', href: '/admin/dashboard', icon: <LayoutDashboard className="h-4 w-4" /> },
    { title: 'Thống kê', href: '/admin/stats', icon: <BarChart3 className="h-4 w-4" /> },
    { title: 'Quản lý users', href: '/admin/users', icon: <Users className="h-4 w-4" /> },
];
