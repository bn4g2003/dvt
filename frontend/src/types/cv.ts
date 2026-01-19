export interface Cv {
    id: string;
    filename: string;
    fileUrl: string;
    fileType: 'pdf' | 'docx' | 'image';
    isDefault: boolean;
    uploadedAt: string;
    parsed: CvParsed | null;
    skills: string[];
}

export interface CvParsed {
    id: string;
    name: string | null;
    email: string | null;
    phone: string | null;
    location: string | null;
    positions: string[];
    organizations: string[];
    years: string[];
    degrees: string[];
    schools: string[];
    parsedAt: string;
}

export interface CvUploadResponse {
    message: string;
    cv: {
        id: string;
        filename: string;
        fileUrl: string;
        parsed: CvParsed;
    };
}

export interface CvListResponse {
    data: Cv[];
}
