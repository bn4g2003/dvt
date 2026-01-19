'use client';

import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    FileText,
    Upload,
    Trash2,
    Star,
    Eye,
    Loader2,
    CheckCircle,
    User,
    Mail,
    Phone,
    MapPin,
    Briefcase,
    GraduationCap,
    Building2,
} from 'lucide-react';
import api, { uploadFile } from '@/lib/api';
import { Cv, CvParsed } from '@/types';

function CvCardSkeleton() {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                    <Skeleton className="h-12 w-12 rounded" />
                    <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-48" />
                        <Skeleton className="h-4 w-32" />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function CvManagementPage() {
    const [cvs, setCvs] = useState<Cv[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [selectedCv, setSelectedCv] = useState<Cv | null>(null);
    const [viewDialogOpen, setViewDialogOpen] = useState(false);

    const fetchCvs = useCallback(async () => {
        try {
            const response = await api.get('/cv/my');
            setCvs(response.data.data || response.data);
        } catch (error) {
            console.error('Failed to fetch CVs:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCvs();
    }, [fetchCvs]);

    const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file size (10MB)
        if (file.size > 10 * 1024 * 1024) {
            toast.error('File quá lớn. Tối đa 10MB');
            return;
        }

        setUploading(true);
        try {
            await uploadFile('/cv/upload', file);
            toast.success('Upload CV thành công! AI đang phân tích...');
            fetchCvs();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Upload thất bại');
        } finally {
            setUploading(false);
            e.target.value = '';
        }
    };

    const handleSetDefault = async (cvId: string) => {
        try {
            await api.put(`/cv/${cvId}/default`);
            toast.success('Đã đặt làm CV mặc định');
            fetchCvs();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Thao tác thất bại');
        }
    };

    const handleDelete = async (cvId: string) => {
        if (!confirm('Bạn có chắc muốn xóa CV này?')) return;

        try {
            await api.delete(`/cv/${cvId}`);
            toast.success('Đã xóa CV');
            fetchCvs();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Xóa thất bại');
        }
    };

    const handleView = (cv: Cv) => {
        setSelectedCv(cv);
        setViewDialogOpen(true);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Quản lý CV</h1>
                    <p className="text-muted-foreground">Upload và quản lý CV của bạn</p>
                </div>
                <div>
                    <input
                        type="file"
                        id="cv-upload"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                        onChange={handleUpload}
                        disabled={uploading}
                    />
                    <Button asChild disabled={uploading}>
                        <label htmlFor="cv-upload" className="cursor-pointer">
                            {uploading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang upload...
                                </>
                            ) : (
                                <>
                                    <Upload className="mr-2 h-4 w-4" />
                                    Upload CV mới
                                </>
                            )}
                        </label>
                    </Button>
                </div>
            </div>

            {/* Upload Info */}
            <Card className="border-dashed">
                <CardContent className="p-6 text-center">
                    <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <h3 className="font-semibold mb-2">Upload CV để AI phân tích</h3>
                    <p className="text-sm text-muted-foreground mb-4">
                        Hệ thống sẽ tự động trích xuất thông tin từ CV của bạn như tên, email, kỹ năng, kinh nghiệm...
                    </p>
                    <p className="text-xs text-muted-foreground">
                        Hỗ trợ: PDF, DOC, DOCX, PNG, JPG (Tối đa 10MB)
                    </p>
                </CardContent>
            </Card>

            {/* CV List */}
            <div>
                <h2 className="text-xl font-semibold mb-4">CV của bạn ({cvs.length})</h2>
                <div className="space-y-4">
                    {loading ? (
                        <>
                            <CvCardSkeleton />
                            <CvCardSkeleton />
                        </>
                    ) : cvs.length > 0 ? (
                        cvs.map((cv) => (
                            <Card key={cv.id}>
                                <CardContent className="p-4">
                                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                                        <div className="h-12 w-12 rounded bg-muted flex items-center justify-center shrink-0">
                                            <FileText className="h-6 w-6 text-muted-foreground" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-medium truncate">{cv.filename}</h3>
                                                {cv.isDefault && (
                                                    <Badge variant="default" className="shrink-0">
                                                        <Star className="h-3 w-3 mr-1" />
                                                        Mặc định
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                Upload: {new Date(cv.uploadedAt).toLocaleDateString('vi-VN')}
                                            </p>
                                            {cv.parsed && (
                                                <div className="flex flex-wrap gap-1 mt-2">
                                                    {cv.skills?.slice(0, 5).map((skill, i) => (
                                                        <Badge key={i} variant="secondary" className="text-xs">
                                                            {skill}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex gap-2">
                                            <Button variant="outline" size="sm" onClick={() => handleView(cv)}>
                                                <Eye className="h-4 w-4 mr-1" />
                                                Xem
                                            </Button>
                                            {!cv.isDefault && (
                                                <Button variant="outline" size="sm" onClick={() => handleSetDefault(cv.id)}>
                                                    <Star className="h-4 w-4 mr-1" />
                                                    Mặc định
                                                </Button>
                                            )}
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                className="text-destructive hover:text-destructive"
                                                onClick={() => handleDelete(cv.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))
                    ) : (
                        <Card>
                            <CardContent className="p-12 text-center">
                                <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                                <h3 className="font-semibold text-lg mb-2">Chưa có CV nào</h3>
                                <p className="text-muted-foreground">
                                    Upload CV đầu tiên để bắt đầu ứng tuyển
                                </p>
                            </CardContent>
                        </Card>
                    )}
                </div>
            </div>

            {/* View CV Dialog */}
            <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
                <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Chi tiết CV</DialogTitle>
                        <DialogDescription>{selectedCv?.filename}</DialogDescription>
                    </DialogHeader>

                    {selectedCv?.parsed && (
                        <div className="space-y-6">
                            {/* Personal Info */}
                            <div>
                                <h3 className="font-semibold mb-3 flex items-center gap-2">
                                    <User className="h-4 w-4" />
                                    Thông tin cá nhân
                                </h3>
                                <div className="grid gap-2 text-sm">
                                    {selectedCv.parsed.name && (
                                        <div className="flex items-center gap-2">
                                            <User className="h-4 w-4 text-muted-foreground" />
                                            <span>{selectedCv.parsed.name}</span>
                                        </div>
                                    )}
                                    {selectedCv.parsed.email && (
                                        <div className="flex items-center gap-2">
                                            <Mail className="h-4 w-4 text-muted-foreground" />
                                            <span>{selectedCv.parsed.email}</span>
                                        </div>
                                    )}
                                    {selectedCv.parsed.phone && (
                                        <div className="flex items-center gap-2">
                                            <Phone className="h-4 w-4 text-muted-foreground" />
                                            <span>{selectedCv.parsed.phone}</span>
                                        </div>
                                    )}
                                    {selectedCv.parsed.location && (
                                        <div className="flex items-center gap-2">
                                            <MapPin className="h-4 w-4 text-muted-foreground" />
                                            <span>{selectedCv.parsed.location}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Positions */}
                            {selectedCv.parsed.positions?.length > 0 && (
                                <div>
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <Briefcase className="h-4 w-4" />
                                        Vị trí
                                    </h3>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                        {selectedCv.parsed.positions.map((pos, i) => (
                                            <li key={i}>{pos}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Organizations */}
                            {selectedCv.parsed.organizations?.length > 0 && (
                                <div>
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <Building2 className="h-4 w-4" />
                                        Kinh nghiệm
                                    </h3>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                        {selectedCv.parsed.organizations.map((org, i) => (
                                            <li key={i}>{org}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Education */}
                            {(selectedCv.parsed.degrees?.length > 0 || selectedCv.parsed.schools?.length > 0) && (
                                <div>
                                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                                        <GraduationCap className="h-4 w-4" />
                                        Học vấn
                                    </h3>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                        {selectedCv.parsed.degrees?.map((deg, i) => (
                                            <li key={`deg-${i}`}>{deg}</li>
                                        ))}
                                        {selectedCv.parsed.schools?.map((school, i) => (
                                            <li key={`school-${i}`}>{school}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Skills */}
                            {selectedCv.skills?.length > 0 && (
                                <div>
                                    <h3 className="font-semibold mb-3">Kỹ năng</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedCv.skills.map((skill, i) => (
                                            <Badge key={i} variant="secondary">
                                                {skill}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* View Original */}
                            {selectedCv.fileUrl && (
                                <div className="pt-4 border-t">
                                    <Button variant="outline" asChild>
                                        <a
                                            href={`${process.env.NEXT_PUBLIC_API_URL?.replace('/api', '')}${selectedCv.fileUrl}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            <FileText className="h-4 w-4 mr-2" />
                                            Xem file gốc
                                        </a>
                                    </Button>
                                </div>
                            )}
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
