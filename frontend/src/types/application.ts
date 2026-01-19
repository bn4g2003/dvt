import { Job } from './job';

export type ApplicationStatus = 'pending' | 'accepted' | 'rejected';

export interface Application {
    id: string;
    jobId: string;
    cvId: string;
    matchScore: number;
    status: ApplicationStatus;
    employerNote: string | null;
    appliedAt: string;
    job?: Job;
    candidate?: {
        name: string | null;
        email: string | null;
        phone: string | null;
        location?: string | null;
        positions?: string[];
        organizations?: string[];
        years?: string[];
        degrees?: string[];
        schools?: string[];
        experience?: any[];
    };
    cv?: {
        fileUrl: string;
        filename: string;
    };
    skills?: string[];
    isParsed?: boolean;
}

export interface ApplicationListResponse {
    data: Application[];
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface CreateApplicationRequest {
    jobId: string;
    cvId?: string;
}

export interface UpdateApplicationStatusRequest {
    status: 'accepted' | 'rejected';
    note?: string;
}

export interface ApplicationFilterParams {
    page?: number;
    limit?: number;
    skills?: string[];
    matchMin?: number;
    status?: ApplicationStatus;
    sort?: 'match_desc' | 'newest';
}
