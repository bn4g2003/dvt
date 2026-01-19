import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileQuestion, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
            <div className="mx-auto max-w-md text-center">
                <div className="mb-8 flex justify-center">
                    <div className="rounded-full bg-muted p-6">
                        <FileQuestion className="h-16 w-16 text-muted-foreground" />
                    </div>
                </div>
                <h1 className="mb-2 text-6xl font-bold text-primary">404</h1>
                <h2 className="mb-4 text-2xl font-semibold">Không tìm thấy trang</h2>
                <p className="mb-8 text-muted-foreground">
                    Xin lỗi, trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <Button asChild>
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4" />
                            Về trang chủ
                        </Link>
                    </Button>
                    <Button variant="outline" asChild>
                        <Link href="javascript:history.back()">
                            <ArrowLeft className="mr-2 h-4 w-4" />
                            Quay lại
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
