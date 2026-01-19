'use client';

import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Save, User } from 'lucide-react';
import api from '@/lib/api';
import { CandidateProfile } from '@/types';

export default function CandidateProfilePage() {
    const [profile, setProfile] = useState<Partial<CandidateProfile>>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await api.get('/profile/me');
                setProfile(response.data);
            } catch (error) {
                console.error('Failed to fetch profile:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            const response = await api.put('/profile/me', profile);
            setProfile(response.data.profile);
            toast.success('Cập nhật hồ sơ thành công!');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Cập nhật thất bại');
        } finally {
            setSaving(false);
        }
    };

    const handleChange = (field: keyof CandidateProfile, value: any) => {
        setProfile((prev) => ({ ...prev, [field]: value }));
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
                <h1 className="text-3xl font-bold">Hồ sơ cá nhân</h1>
                <p className="text-muted-foreground">Cập nhật thông tin để nhà tuyển dụng hiểu rõ hơn về bạn</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid gap-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="h-5 w-5" />
                                Thông tin cơ bản
                            </CardTitle>
                            <CardDescription>Thông tin liên hệ và giới thiệu</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="fullName">Họ và tên</Label>
                                    <Input
                                        id="fullName"
                                        value={profile.fullName || ''}
                                        onChange={(e) => handleChange('fullName', e.target.value)}
                                        placeholder="Nguyễn Văn A"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="phone">Số điện thoại</Label>
                                    <Input
                                        id="phone"
                                        value={profile.phone || ''}
                                        onChange={(e) => handleChange('phone', e.target.value)}
                                        placeholder="0912 345 678"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Địa điểm</Label>
                                    <Input
                                        id="location"
                                        value={profile.location || ''}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        placeholder="TP. Hồ Chí Minh"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="title">Vị trí mong muốn</Label>
                                    <Input
                                        id="title"
                                        value={profile.title || ''}
                                        onChange={(e) => handleChange('title', e.target.value)}
                                        placeholder="Backend Developer"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio">Giới thiệu bản thân</Label>
                                <Textarea
                                    id="bio"
                                    value={profile.bio || ''}
                                    onChange={(e) => handleChange('bio', e.target.value)}
                                    placeholder="Mô tả ngắn về bản thân, kinh nghiệm và mục tiêu nghề nghiệp..."
                                    rows={4}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Work Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Thông tin công việc</CardTitle>
                            <CardDescription>Kinh nghiệm và mong muốn về công việc</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label htmlFor="experienceYears">Số năm kinh nghiệm</Label>
                                    <Input
                                        id="experienceYears"
                                        type="number"
                                        min="0"
                                        value={profile.experienceYears || 0}
                                        onChange={(e) => handleChange('experienceYears', parseInt(e.target.value) || 0)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="expectedSalary">Mức lương mong muốn (VNĐ)</Label>
                                    <Input
                                        id="expectedSalary"
                                        type="number"
                                        min="0"
                                        step="1000000"
                                        value={profile.expectedSalary || ''}
                                        onChange={(e) => handleChange('expectedSalary', parseInt(e.target.value) || null)}
                                        placeholder="25000000"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="workType">Hình thức làm việc</Label>
                                    <Select
                                        value={profile.workType || ''}
                                        onValueChange={(value) => handleChange('workType', value)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn hình thức" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="onsite">Onsite</SelectItem>
                                            <SelectItem value="remote">Remote</SelectItem>
                                            <SelectItem value="hybrid">Hybrid</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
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
