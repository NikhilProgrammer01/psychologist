import React, { createContext, useState, useContext, type ReactNode } from 'react';

interface CourseContextType {
  purchasedCourses: string[];
  purchaseCourse: (courseId: string) => void;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [purchasedCourses, setPurchasedCourses] = useState<string[]>([]);

  const purchaseCourse = (courseId: string) => {
    if (!purchasedCourses.includes(courseId)) {
      setPurchasedCourses(prev => [...prev, courseId]);
    }
  };

  return (
    <CourseContext.Provider value={{ purchasedCourses, purchaseCourse }}>
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = (): CourseContextType => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};