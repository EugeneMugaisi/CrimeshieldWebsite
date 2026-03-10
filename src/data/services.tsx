import React from 'react';
import { 
  Users, 
  ShieldCheck, 
  GraduationCap, 
  UserPlus, 
  Trophy, 
  Truck,
  Car,
  Building,
  Banknote,
  Briefcase,
  Wrench,
  Camera
} from 'lucide-react';

// Import local images
import imgEvent from '../assets/Images/IMG_0330.jpg';
import imgEscort from '../assets/Images/IMG_0332.jpg';
import imgCorporate from '../assets/Images/IMG_0336.jpg';
import imgBank from '../assets/Images/IMG_0362.jpg';
import imgBusiness from '../assets/Images/IMG_0410.jpg';
import imgExec from '../assets/Images/IMG_0587.jpg';
import imgRepair from '../assets/Images/IMG_0650.jpg';
import imgCctv from '../assets/Images/IMG_0722.jpg';
import imgMobile from '../assets/Images/IMG_0815.jpg';

export interface Service {
  id: string;
  icon: React.ReactNode;
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
}

export const services: Service[] = [
  {
    id: 'event-security',
    icon: <Users size={40} />,
    title: 'Event Security',
    shortDescription: 'Comprehensive crowd control and VIP management for events of all sizes.',
    fullDescription: 'Specialized security management for high-capacity events, ranging from corporate galas and international conferences to large-scale music festivals and weddings.',
    image: imgEvent
  },
  {
    id: 'vehicle-escort',
    icon: <Car size={40} />,
    title: 'Vehicle Escort',
    shortDescription: 'Secure transit and escort services for valuable cargo and personnel.',
    fullDescription: 'Professional vehicle escort services ensuring the safe passage of high-value assets and personnel across various terrains and security environments.',
    image: imgEscort
  },
  {
    id: 'corporate-guards',
    icon: <Building size={40} />,
    title: 'Corporate Guarding',
    shortDescription: 'Professional guarding services for corporate offices and institutions.',
    fullDescription: 'Elite manned guarding solutions tailored for corporate environments, focusing on professionalism, access control, and asset protection.',
    image: imgCorporate
  },
  {
    id: 'bank-security',
    icon: <Banknote size={40} />,
    title: 'Bank Security',
    shortDescription: 'Specialized security protocols for financial institutions and cash-in-transit.',
    fullDescription: 'High-level security measures for banks and financial institutions, including vault protection, armed response coordination, and secure cash handling.',
    image: imgBank
  },
  {
    id: 'business-security',
    icon: <Briefcase size={40} />,
    title: 'Business Security',
    shortDescription: 'Comprehensive security strategies for businesses of all scales.',
    fullDescription: 'Integrated security solutions for small to large businesses, encompassing risk assessment, surveillance, and on-site security personnel.',
    image: imgBusiness
  },
  {
    id: 'executive-protection',
    icon: <UserPlus size={40} />,
    title: 'Executive Protection',
    shortDescription: 'Discreet and highly trained close protection for high-profile individuals.',
    fullDescription: 'Discreet and highly professional close protection services for VIPs, diplomats, and high-net-worth individuals.',
    image: imgExec
  },
  {
    id: 'repair-service',
    icon: <Wrench size={40} />,
    title: 'Repair & Service',
    shortDescription: 'Maintenance and technical support for security hardware and systems.',
    fullDescription: 'Expert maintenance and repair services for all your security infrastructure, from electronic locks to surveillance hardware.',
    image: imgRepair
  },
  {
    id: 'cctv-installation',
    icon: <Camera size={40} />,
    title: 'CCTV Installation',
    shortDescription: 'Advanced surveillance system design and professional installation.',
    fullDescription: 'State-of-the-art CCTV system deployment, offering real-time monitoring, remote access, and high-definition recording capabilities.',
    image: imgCctv
  },
  {
    id: 'mobile-command-center',
    icon: <Truck size={40} />,
    title: 'Mobile Command Center',
    shortDescription: 'On-site surveillance and coordination via our advanced mobile operations unit.',
    fullDescription: 'Our flagship service featuring a state-of-the-art mobile operations unit equipped with advanced monitoring and coordination tech.',
    image: imgMobile
  }
];
