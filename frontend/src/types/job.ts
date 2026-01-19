import { Company } from './user';

export interface Skill {
    id: number;
    name: string;
    category: 'language' | 'framework' | 'database' | 'devops' | 'tool' | 'other';
}

export interface Job {
    id: string;
    title: string;
    level: 'intern' | 'fresher' | 'junior' | 'middle' | 'senior' | 'lead';
    experienceMin: number | null;
    experienceMax: number | null;
    salaryMin: number | null;
    salaryMax: number | null;
    salaryVisible: boolean;
    location: string;
    workType: 'onsite' | 'remote' | 'hybrid';
    description: string;
    requirements: string | null;
    benefits: string | null;
    isActive: boolean;
    quantity: number;
    gender: string | null;
    workingHours: string | null;
    deadline: string | null;
    createdAt: string;
    company: Company;
    skills: Skill[];
}

export interface JobListResponse {
    data: Job[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface JobFilterParams {
    page?: number;
    limit?: number;
    keyword?: string;
    location?: string;
    level?: string;
    skills?: string[];
    salaryMin?: number;
    salaryMax?: number;
    workType?: string;
    sort?: 'newest' | 'salary_desc';
}

export interface CreateJobRequest {
    title: string;
    level: string;
    experienceMin?: number;
    experienceMax?: number;
    salaryMin?: number;
    salaryMax?: number;
    salaryVisible?: boolean;
    location: string;
    workType: string;
    description: string;
    requirements?: string;
    benefits?: string;
    skillIds: number[];
    deadline?: string;
    quantity?: number;
    gender?: string;
    workingHours?: string;
}
