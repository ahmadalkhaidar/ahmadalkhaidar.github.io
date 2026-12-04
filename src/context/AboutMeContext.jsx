import { createContext } from 'react';
import { aboutMeData } from '../data/aboutMeData';
import { educationsData, educationsHeading } from '../data/educationsData';
import { skillsData, skillsHeading } from '../data/skillsData';

const AboutMeContext = createContext();
const value = { aboutMe: aboutMeData, educationsData, educationsHeading, skillsData, skillsHeading };

export const AboutMeProvider = ({ children }) => (
	<AboutMeContext.Provider value={value}>{children}</AboutMeContext.Provider>
);

export default AboutMeContext;
