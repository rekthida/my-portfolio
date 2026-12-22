import rupp from '../assets/education/rupp-share.jpg'
import highSchool from '../assets/education/high-school.jpg'
import etec from '../assets/education/etec.JPG'

import frontendCert from '../assets/education/rupp-share.jpg'
import backendCert from '../assets/education/rupp-share.jpg'
import mobileCert from '../assets/education/rupp-share.jpg'

export const education = [
  {
    school: 'Royal University of Phnom Penh',
    degree: 'Bachelor of Computer Science',
    period: '2025 - Present',
    category: 'UNIVERSITY',
    note: 'Currently pursuing a Bachelor degree in Computer Science, focusing on software development and modern technologies.',
    skills: ['Computer Science', 'Programming', 'Web Development'],
    image: rupp,
    certificate: frontendCert,
    status: 'current',
  },
  {
    school: 'Hun Sen Angk Snoul High School',
    degree: 'High School Education',
    period: '2021 - 2024',
    category: 'HIGH SCHOOL',
    note: 'Completed general education and developed a strong academic foundation.',
    skills: ['General Education', 'Mathematics'],
    image: highSchool,
    certificate: frontendCert,
    status: 'completed',
  },
{
  school: 'ETEC Center',
  degree: 'Frontend Development',
  period: 'Completed',
  category: 'PROFESSIONAL COURSE',
  note: 'Completed practical frontend development training, learning how to build responsive and interactive web interfaces.',
  skills: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'Git', 'GitHub'],
  image: etec,
  certificate: frontendCert,
  status: 'completed',
},
{
  school: 'ETEC Center',
  degree: 'Backend Development',
  period: 'Completed',
  category: 'PROFESSIONAL COURSE',
  note: 'Completed backend development training, focusing on server-side programming, database management, and API development.',
  skills: ['PHP', 'Laravel', 'PostgreSQL', 'REST API'],
  image: etec,
  certificate: backendCert,
  status: 'completed',
},
{
  school: 'ETEC Center',
  degree: 'Mobile Application Development',
  period: 'Completed',
  category: 'PROFESSIONAL COURSE',
  note: 'Completed mobile application development training using Flutter and Dart, with Laravel APIs and PostgreSQL database integration.',
  skills: ['Dart', 'Flutter', 'Laravel', 'REST API', 'PostgreSQL'],
  image: etec,
  certificate: mobileCert,
  status: 'completed',
},
]