import { useState, useEffect } from 'react';
import defaultContent from '../data/siteContent.json';

export const useSiteContent = () => {
  const [siteContent, setSiteContent] = useState(defaultContent);

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem('siteContent');
    if (savedContent) {
      try {
        const parsedContent = JSON.parse(savedContent);
        setSiteContent({ ...defaultContent, ...parsedContent });
      } catch (error) {
        console.error('Error parsing site content:', error);
        setSiteContent(defaultContent);
      }
    }
  }, []);

  const updateContent = (sectionKey, newContent) => {
    const updatedContent = {
      ...siteContent,
      [sectionKey]: newContent
    };
    setSiteContent(updatedContent);
    localStorage.setItem('siteContent', JSON.stringify(updatedContent));
  };

  return {
    siteContent,
    updateContent
  };
};