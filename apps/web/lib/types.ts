export type CmsContent = Record<string, string | string[]>;

export type Course = {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryLabel: string;
  difficulty: string;
  difficultyLabel: string;
  durationHours: number;
  price: number;
  thumbnailUrl: string;
  trailerVideoUrl?: string | null;
  tags: string[];
  status: string;
  statusLabel: string;
  isFeatured: boolean;
  rejectionFeedback?: string | null;
  trainerNames: string[];
  trainerBios: Array<{
    id: string;
    name: string;
    bio?: string | null;
    avatarUrl?: string | null;
  }>;
  moduleCount: number;
  lessonCount: number;
  enrollmentCount: number;
  reviewCount: number;
  averageRating: number;
  updatedAt?: string;
  modules?: Array<{
    id: string;
    title: string;
    orderIndex: number;
    lessons: Array<{
      id: string;
      title: string;
      orderIndex: number;
      isPreview: boolean;
      contents: Array<{
        id: string;
        contentType: string;
        title?: string | null;
        contentUrl?: string | null;
        durationSeconds?: number | null;
      }>;
    }>;
  }>;
  reviews?: Array<{
    id: string;
    rating: number;
    comment?: string | null;
    studentName: string;
    studentAvatarUrl?: string | null;
    createdAt: string;
  }>;
  schedules?: Array<{
    id: string;
    startDate: string;
    endDate: string;
    sessionTime?: string | null;
  }>;
};

export type Enrollment = {
  id: string;
  progressPercent: number;
  completedAt?: string | null;
  enrolledAt: string;
  course: {
    id: string;
    title: string;
    thumbnailUrl: string;
    trainerNames: string[];
    durationHours: number;
  };
};

export type EnrollmentDetail = {
  id: string;
  progressPercent: number;
  completedAt?: string | null;
  course: {
    id: string;
    title: string;
    modules: Array<{
      id: string;
      title: string;
      lessons: Array<{
        id: string;
        title: string;
        orderIndex: number;
        contents: Array<{
          id: string;
          contentType: string;
          title?: string | null;
          contentUrl?: string | null;
          contentData?: string | null;
          durationSeconds?: number | null;
        }>;
      }>;
    }>;
  };
  progress: Array<{
    id: string;
    lessonId: string;
    completed: boolean;
  }>;
};

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: string;
  bio?: string | null;
  profilePictureUrl?: string | null;
  createdAt?: string;
  lastLoginAt?: string | null;
};
