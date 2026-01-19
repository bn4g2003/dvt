// User types
export interface User {
    id: string;
    email: string;
    role: 'admin' | 'employer' | 'candidate';
    isActive: boolean;
    createdAt: string;
    candidateProfile?: CandidateProfile;
    company?: Company;
}

export interface CandidateProfile {
    id: string;
    fullName: string | null;
    phone: string | null;
    location: string | null;
    title: string | null;
    experienceYears: number;
    expectedSalary: number | null;
    workType: 'onsite' | 'remote' | 'hybrid' | null;
    bio: string | null;
}

export interface Company {
    id: string;
    name: string;
    logoUrl: string | null;
    description: string | null;
    companySize: string | null;
    location: string | null;
    website: string | null;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    role: 'candidate' | 'employer';
}

export interface AuthResponse {
    access_token: string;
    user: User;
}
