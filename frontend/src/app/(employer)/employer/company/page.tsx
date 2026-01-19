'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Save, Building2, Globe, MapPin, Users } from 'lucide-react';
import api from '@/lib/api';
import { Company } from '@/types';

const companySizes = [
    { value: '1-10', label: '1-10' },
    { value: '11-50', label: '11-50' },
    { value: '51-200', label: '51-200' },
    { value: '201-500', label: '201-500' },
    { value: '500+', label: '500+' },
];

export default function EmployerCompanyPage() {
    const [company, setCompany] = useState<Partial<Company>>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const response = await api.get('/companies/my');
                setCompany(response.data);
            } catch (error) {
                // Company might not exist yet
                console.log('No company found');
            } finally {
                setLoading(false);
            }
        };

        fetchCompany();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!company.name) {
            toast.error('Tên công ty là bắt buộc');
            return;
        }

        setSaving(true);
        try {
            const response = await api.put('/companies/my', company);
            setCompany(response.data);
            toast.success('Cập nhật thông tin công ty thành công!');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Cập nhật thất bại');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (field: keyof Company, value: any) => {
        setCompany((prev) => ({ ...prev, [field]: value }));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Thông tin công ty</h1>
                <p className="text-muted-foreground">Cập nhật thông tin để ứng viên hiểu rõ hơn về công ty</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid gap-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Building2 className="h-5 w-5" />
                                Thông tin cơ bản
                            </CardTitle>
                            <CardDescription>Thông tin công khai của công ty</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="name">Tên công ty *</Label>
                                    <Input
                                        id="name"
                                        value={company.name || ''}
                                        onChange={(e) => handleChange('name', e.target.value)}
                                        placeholder="Công ty TNHH ABC"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="companySize">Quy mô</Label>
                                    <Select
                                        value={company.companySize || ''}
                                        onValueChange={(value) => handleChange('companySize', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn quy mô" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {companySizes.map((size) => (
                                                <SelectItem key={size.value} value={size.value}>
                                                    {size.label} nhân viên
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Địa điểm</Label>
                                    <div className="relative">
                                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="location"
                                            value={company.location || ''}
                                            onChange={(e) => handleChange('location', e.target.value)}
                                            placeholder="TP. Hồ Chí Minh"
                                            className="pl-10"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="website">Website</Label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                        <Input
                                            id="website"
                                            type="url"
                                            value={company.website || ''}
                                            onChange={(e) => handleChange('website', e.target.value)}
                                            placeholder="https://example.com"
                                            className="pl-10"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="description">Giới thiệu công ty</Label>
                                <Textarea
                                    id="description"
                                    value={company.description || ''}
                                    onChange={(e) => handleChange('description', e.target.value)}
                                    placeholder="Mô tả về công ty, văn hóa, sản phẩm/dịch vụ..."
                                    rows={6}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="logoUrl">URL Logo</Label>
                                <Input
                                    id="logoUrl"
                                    type="url"
                                    value={company.logoUrl || ''}
                                    onChange={(e) => handleChange('logoUrl', e.target.value)}
                                    placeholder="https://example.com/logo.png"
                                />
                                {company.logoUrl && (
                                    <div className="mt-2">
                                        <img
                                            src={company.logoUrl}
                                            alt="Logo preview"
                                            className="h-20 w-20 object-contain rounded-lg border"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).style.display = 'none';
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit */}
                    <div className="flex justify-end">
                        <Button type="submit" disabled={saving}>
                            {saving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang lưu...
                                </>
                            ) : (
                                <>
                                    <Save className="mr-2 h-4 w-4" />
                                    Lưu thay đổi
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </form>
        </div>
    );
}
