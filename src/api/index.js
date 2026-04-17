import { projectsData, skillsData, experienceData } from '../data/portfolioData';

// Simulated API calls with small delay to mimic network latency
export const fetchProjects = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(projectsData);
    }, 300);
  });
};

export const fetchSkills = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(skillsData);
    }, 200);
  });
};

export const fetchExperience = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(experienceData);
    }, 150);
  });
};
