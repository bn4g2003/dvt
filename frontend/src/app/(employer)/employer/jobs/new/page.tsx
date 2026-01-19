'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Loader2, Save, Plus, X } from 'lucide-react';
import api from '@/lib/api';
import { Skill } from '@/types';

const levels = [
    { value: 'intern', label: 'Intern' },
    { value: 'fresher', label: 'Fresher' },
    { value: 'junior', label: 'Junior' },
    { value: 'middle', label: 'Middle' },
    { value: 'senior', label: 'Senior' },
    { value: 'lead', label: 'Lead' },
];

const workTypes = [
    { value: 'onsite', label: 'Onsite' },
    { value: 'remote', label: 'Remote' },
    { value: 'hybrid', label: 'Hybrid' },
];

export default function CreateJobPage() {
    const router = useRouter();
    const [saving, setSaving] = useState(false);
    const [skills, setSkills] = useState<Skill[]>([]);
    const [selectedSkills, setSelectedSkills] = useState<number[]>([]);
    const [skillSearch, setSkillSearch] = useState('');

    // Form data
    const [form, setForm] = useState({
        title: '',
        level: '',
        experienceMin: '',
        experienceMax: '',
        salaryMin: '',
        salaryMax: '',
        salaryVisible: true,
        location: '',
        workType: 'onsite',
        description: '',
        requirements: '',
        benefits: '',
        deadline: '',
        quantity: '1',
        gender: 'Không yêu cầu',
        workingHours: 'Thứ 2 - Thứ 6 (8:30 - 18:00)',
    });

    useEffect(() => {
        const fetchSkills = async () => {
            try {
                const response = await api.get('/skills');
                setSkills(response.data);
            } catch (error) {
                console.error('Failed to fetch skills:', error);
            }
        };
        fetchSkills();
    }, []);

    const handleChange = (field: string, value: any) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.title || !form.level || !form.location || !form.description) {
            toast.error('Vui lòng điền đầy đủ thông tin bắt buộc');
            return;
        }

        setSaving(true);
        try {
            const payload = {
                title: form.title,
                level: form.level,
                experienceMin: form.experienceMin ? parseInt(form.experienceMin) : null,
                experienceMax: form.experienceMax ? parseInt(form.experienceMax) : null,
                salaryMin: form.salaryMin ? parseInt(form.salaryMin) : null,
                salaryMax: form.salaryMax ? parseInt(form.salaryMax) : null,
                salaryVisible: form.salaryVisible,
                location: form.location,
                workType: form.workType,
                description: form.description,
                requirements: form.requirements || null,
                benefits: form.benefits || null,
                skillIds: selectedSkills,
                deadline: form.deadline || null,
                quantity: form.quantity ? parseInt(form.quantity) : 1,
                gender: form.gender,
                workingHours: form.workingHours,
            };

            await api.post('/jobs', payload);
            toast.success('Đăng tin tuyển dụng thành công!');
            router.push('/employer/jobs');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Đăng tin thất bại');
        } finally {
            setSaving(false);
        }
    };

    const toggleSkill = (skillId: number) => {
        setSelectedSkills((prev) =>
            prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]
        );
    };

    const filteredSkills = skills.filter((s) =>
        s.name.toLowerCase().includes(skillSearch.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold">Đăng tin tuyển dụng</h1>
                <p className="text-muted-foreground">Tạo tin tuyển dụng mới để tìm kiếm ứng viên</p>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid gap-6">
                    {/* Basic Info */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Thông tin công việc</CardTitle>
                            <CardDescription>Thông tin cơ bản về vị trí tuyển dụng</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Tiêu đề công việc *</Label>
                                <Input
                                    id="title"
                                    value={form.title}
                                    onChange={(e) => handleChange('title', e.target.value)}
                                    placeholder="VD: Senior Backend Developer"
                                    required
                                />
                            </div>

                            <div className="grid gap-4 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label htmlFor="level">Cấp bậc *</Label>
                                    <Select value={form.level} onValueChange={(v) => handleChange('level', v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn cấp bậc" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {levels.map((l) => (
                                                <SelectItem key={l.value} value={l.value}>
                                                    {l.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="experienceMin">Kinh nghiệm (năm)</Label>
                                    <div className="flex gap-2 items-center">
                                        <Input
                                            type="number"
                                            min="0"
                                            value={form.experienceMin}
                                            onChange={(e) => handleChange('experienceMin', e.target.value)}
                                            placeholder="Min"
                                        />
                                        <span>-</span>
                                        <Input
                                            type="number"
                                            min="0"
                                            value={form.experienceMax}
                                            onChange={(e) => handleChange('experienceMax', e.target.value)}
                                            placeholder="Max"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="workType">Hình thức *</Label>
                                    <Select value={form.workType} onValueChange={(v) => handleChange('workType', v)}>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Chọn hình thức" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {workTypes.map((w) => (
                                                <SelectItem key={w.value} value={w.value}>
                                                    {w.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid gap-4 md:grid-cols-2">
                                <div className="space-y-2">
                                    <Label htmlFor="location">Địa điểm làm việc *</Label>
                                    <Input
                                        id="location"
                                        value={form.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        placeholder="TP. Hồ Chí Minh"
                                        required
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="deadline">Hạn nộp hồ sơ</Label>
                                    <Input
                                        id="deadline"
                                        type="date"
                                        value={form.deadline}
                                        onChange={(e) => handleChange('deadline', e.target.value)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Schedule & Others */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Chế độ & Tiêu chuẩn khác</CardTitle>
                            <CardDescription>Thời gian làm việc và các yêu cầu cơ bản khác</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid gap-6 md:grid-cols-3">
                                <div className="space-y-2">
                                    <Label htmlFor="workingHours">Thời gian làm việc *</Label>
                                    <Input
                                        id="workingHours"
                                        value={form.workingHours}
                                        onChange={(e) => handleChange('workingHours', e.target.value)}
                                        placeholder="VD: Thứ 2 - Thứ 6 (8:30 - 18:00)"
                                        required
                                    />
                                    <p className="text-[11px] text-muted-foreground italic">Ứng viên rất quan tâm đến thời gian này.</p>
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="quantity">Số lượng cần tuyển</Label>
                                    <Input
                                        id="quantity"
                                        type="number"
                                        min="1"
                                        value={form.quantity}
                                        onChange={(e) => handleChange('quantity', e.target.value)}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="gender">Yêu cầu giới tính</Label>
                                    <Select value={form.gender} onValueChange={(v) => handleChange('gender', v)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Không yêu cầu">Không yêu cầu</SelectItem>
                                            <SelectItem value="Nam">Nam</SelectItem>
                                            <SelectItem value="Nữ">Nữ</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Salary */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Mức lương</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-4 items-end">
                                <div className="flex-1 space-y-2">
                                    <Label>Khoảng lương (VNĐ/tháng)</Label>
                                    <div className="flex gap-2 items-center">
                                        <Input
                                            type="number"
                                            min="0"
                                            step="1000000"
                                            value={form.salaryMin}
                                            onChange={(e) => handleChange('salaryMin', e.target.value)}
                                            placeholder="Min"
                                        />
                                        <span>-</span>
                                        <Input
                                            type="number"
                                            min="0"
                                            step="1000000"
                                            value={form.salaryMax}
                                            onChange={(e) => handleChange('salaryMax', e.target.value)}
                                            placeholder="Max"
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="salaryVisible"
                                    checked={form.salaryVisible}
                                    onCheckedChange={(checked) => handleChange('salaryVisible', checked)}
                                />
                                <Label htmlFor="salaryVisible">Hiển thị mức lương trên tin tuyển dụng</Label>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Skills */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Kỹ năng yêu cầu</CardTitle>
                            <CardDescription>Chọn các kỹ năng cần có cho vị trí này</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {selectedSkills.length > 0 && (
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {selectedSkills.map((skillId) => {
                                        const skill = skills.find((s) => s.id === skillId);
                                        return skill ? (
                                            <Badge key={skillId} variant="secondary" className="gap-1">
                                                {skill.name}
                                                <button type="button" onClick={() => toggleSkill(skillId)}>
                                                    <X className="h-3 w-3" />
                                                </button>
                                            </Badge>
                                        ) : null;
                                    })}
                                </div>
                            )}
                            <Input
                                placeholder="Tìm kỹ năng..."
                                value={skillSearch}
                                onChange={(e) => setSkillSearch(e.target.value)}
                            />
                            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                                {filteredSkills.slice(0, 30).map((skill) => (
                                    <Badge
                                        key={skill.id}
                                        variant={selectedSkills.includes(skill.id) ? 'default' : 'outline'}
                                        className="cursor-pointer"
                                        onClick={() => toggleSkill(skill.id)}
                                    >
                                        {selectedSkills.includes(skill.id) ? '✓ ' : '+ '}
                                        {skill.name}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Description */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Mô tả chi tiết</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="description">Mô tả công việc *</Label>
                                <Textarea
                                    id="description"
                                    value={form.description}
                                    onChange={(e) => handleChange('description', e.target.value)}
                                    placeholder="Mô tả chi tiết về công việc, trách nhiệm..."
                                    rows={6}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="requirements">Yêu cầu ứng viên</Label>
                                <Textarea
                                    id="requirements"
                                    value={form.requirements}
                                    onChange={(e) => handleChange('requirements', e.target.value)}
                                    placeholder="Yêu cầu về kỹ năng, kinh nghiệm..."
                                    rows={4}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="benefits">Quyền lợi</Label>
                                <Textarea
                                    id="benefits"
                                    value={form.benefits}
                                    onChange={(e) => handleChange('benefits', e.target.value)}
                                    placeholder="Lương, thưởng, bảo hiểm, phúc lợi..."
                                    rows={4}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit */}
                    <div className="flex justify-end gap-4">
                        <Button type="button" variant="outline" onClick={() => router.back()}>
                            Hủy
                        </Button>
                        <Button type="submit" disabled={saving}>
                            {saving ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Đang đăng...
                                </>
                            ) : (
                                <>
                                    <Plus className="mr-2 h-4 w-4" />
                                    Đăng tin
                                </>
                            )}
                        </Button>
                    </div>
                </div>
            </form >
        </div >
    );
}
