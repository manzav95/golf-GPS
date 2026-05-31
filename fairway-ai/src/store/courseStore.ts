import { create } from 'zustand';
import { Course } from '../types/course';
import { mockCourses, mockSavedCourses, mockRecentCourses } from '../mock/courses';

interface CourseState {
  courses: Course[];
  savedCourses: Course[];
  recentCourses: Course[];
  selectedCourse: Course | null;
  searchQuery: string;
  searchResults: Course[];
  setSelectedCourse: (course: Course | null) => void;
  setSearchQuery: (q: string) => void;
  toggleSaveCourse: (courseId: string) => void;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: mockCourses,
  savedCourses: mockSavedCourses,
  recentCourses: mockRecentCourses,
  selectedCourse: null,
  searchQuery: '',
  searchResults: [],

  setSelectedCourse: (course) => set({ selectedCourse: course }),

  setSearchQuery: (q) => {
    const { courses } = get();
    const results = q.length > 0
      ? courses.filter(c =>
          c.name.toLowerCase().includes(q.toLowerCase()) ||
          c.city.toLowerCase().includes(q.toLowerCase()) ||
          c.state.toLowerCase().includes(q.toLowerCase())
        )
      : [];
    set({ searchQuery: q, searchResults: results });
  },

  toggleSaveCourse: (courseId) => {
    set((state) => {
      const courses = state.courses.map(c =>
        c.id === courseId ? { ...c, isSaved: !c.isSaved } : c
      );
      const savedCourses = courses.filter(c => c.isSaved);
      return { courses, savedCourses };
    });
  },
}));
