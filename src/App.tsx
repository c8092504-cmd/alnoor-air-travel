import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  Map as MapIcon,
  Briefcase,
  Landmark,
  Menu,
  X,
  Search,
  MessageCircle,
  MapPin,
  Star,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Heart,
  Share2,
  Calendar,
  Users,
  ShieldCheck,
  Headphones,
  Globe,
  BadgeDollarSign,
  Clock,
  Languages,
  Coins,
  Sun,
  Check,
  XCircle,
  ArrowRight,
  Filter,
  Plane,
  Hotel,
  Utensils,
  Phone,
  Mail,
  Lock,
  Sparkles,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';

// =============================================================================
// CONFIGURATION & DATA
// =============================================================================
const WHATSAPP_NUMBER = '252631234567';

const HERO_SLIDES = [
  {
    id: 'makkah-madinah',
    type: 'composite',
    leftImg: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1000&q=80',
    rightImg: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=1000&q=80',
    showPlane: true,
    badge: 'Trusted Hajj, Umrah & Worldwide Travel',
    headlineTop: 'Your Journey Begins With',
    headlineHighlight: 'ALNOOR',
    subtitle: 'Explore the world with trusted travel services for Hajj, Umrah and beyond.',
  },
  {
    id: 'alnoor-umrah',
    type: 'single',
    img: '/images/home-alnoor-umrah.png',
    showPlane: false,
    badge: 'Let’s Perform Umrah Together',
    headlineTop: 'A Spiritual Journey With',
    headlineHighlight: 'ALNOOR',
    subtitle: 'Travel with trust, comfort and peace of mind.',
  },
  {
    id: 'travel-airport',
    type: 'single',
    img: '/images/home-travel-airport.png',
    showPlane: true,
    badge: 'Flights & Complete Travel Support',
    headlineTop: 'Travel Comfortably From',
    headlineHighlight: 'EVERYWHERE',
    subtitle: 'Reliable flight bookings, airport transfers and carefully planned journeys.',
  },
  {
    id: 'umrah-ad',
    type: 'single',
    img: '/images/home-umrah-ad.png',
    showPlane: false,
    badge: 'A Best Journey For Umrah',
    headlineTop: 'Experience a Blessed',
    headlineHighlight: 'UMRAH',
    subtitle: 'Flights, visas, hotels and transport arranged for a peaceful pilgrimage.',
  },
  {
    id: 'umrah-packages',
    type: 'single',
    img: '/images/home-umrah-packages.png',
    showPlane: false,
    badge: 'Special Umrah Packages',
    headlineTop: 'Peaceful Umrah',
    headlineHighlight: 'PACKAGES',
    subtitle: 'Discover curated Umrah journeys with comfortable stays and guided support.',
  },
  {
    id: 'umrah-boarding',
    type: 'single',
    img: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1600&q=80',
    showPlane: true,
    badge: 'Umrah Packages With Loved Ones',
    headlineTop: 'Fly Together For',
    headlineHighlight: 'UMRAH',
    subtitle: 'Seamless flights, comfortable hotels, and guided spiritual journeys from start to finish.',
  },
  {
    id: 'kaaba-sunset',
    type: 'single',
    img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1600&q=80',
    showPlane: false,
    badge: 'Makkah & Madinah 2026',
    headlineTop: 'Peaceful Moments At',
    headlineHighlight: 'AL-HARAM',
    subtitle: 'Book verified 4-star and 5-star accommodations steps away from the sacred mosques.',
  },
  {
    id: 'dua-view',
    type: 'single',
    img: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1600&q=80',
    showPlane: false,
    badge: 'Global Destinations & Holidays',
    headlineTop: 'Discover The World With',
    headlineHighlight: 'CONFIDENCE',
    subtitle: 'From Dubai and Istanbul to Zanzibar and London, we plan every detail for you.',
  },
];

const DESTINATIONS = [
  {
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    categories: ['Luxury', 'Family', 'City', 'Couple'],
    rating: 4.8,
    reviews: 1250,
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    description:
      'Dubai is a global city and business hub of the Middle East, famous for its luxury shopping, ultramodern architecture, vibrant nightlife, golden desert safaris, and pristine beaches along the Arabian Gulf.',
    travelInfo: { language: 'Arabic / English', currency: 'UAE Dirham (AED)', timeZone: 'GMT +4', bestTime: 'Nov – Mar' },
    gallery: [
      { title: 'Burj Khalifa Skyline', url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Burj Al Arab', url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Palm Jumeirah', url: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Dubai Marina', url: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Desert Safari', url: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Burj Khalifa', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80' },
      { name: 'Burj Al Arab', img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=600&q=80' },
      { name: 'Palm Jumeirah', img: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=600&q=80' },
      { name: 'Desert Safari', img: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'makkah',
    name: 'Makkah',
    country: 'Saudi Arabia',
    region: 'Middle East',
    categories: ['Hajj & Umrah', 'Culture', 'Family'],
    rating: 5.0,
    reviews: 3420,
    heroImage: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    description:
      'Makkah al-Mukarramah is the holiest city in Islam and the birthplace of the Prophet Muhammad (peace be upon him). Millions of pilgrims visit annually to perform Hajj and Umrah at the Sacred Masjid al-Haram.',
    travelInfo: { language: 'Arabic', currency: 'Saudi Riyal (SAR)', timeZone: 'GMT +3', bestTime: 'Oct – Mar' },
    gallery: [
      { title: 'The Holy Kaaba', url: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Masjid al-Haram', url: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Abraj Al Bait', url: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Pilgrims in Tawaf', url: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Masjid al-Haram', img: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=600&q=80' },
      { name: 'Abraj Al Bait', img: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=600&q=80' },
      { name: 'Safa & Marwah', img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=600&q=80' },
      { name: 'Jabal al-Nour', img: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'madinah',
    name: 'Madinah',
    country: 'Saudi Arabia',
    region: 'Middle East',
    categories: ['Hajj & Umrah', 'Culture', 'Family'],
    rating: 5.0,
    reviews: 2890,
    heroImage: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=1200&q=80',
    description:
      'Madinah al-Munawwarah, the radiant city, is home to Al-Masjid an-Nabawi (the Prophet’s Mosque) and offers a deeply serene and welcoming atmosphere for pilgrims and visitors from across the globe.',
    travelInfo: { language: 'Arabic', currency: 'Saudi Riyal (SAR)', timeZone: 'GMT +3', bestTime: 'Oct – Mar' },
    gallery: [
      { title: 'Al-Masjid an-Nabawi', url: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=1200&q=80' },
      { title: 'The Green Dome', url: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Evening Courtyard', url: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Masjid Quba', url: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Green Dome', img: 'https://images.unsplash.com/photo-1565552645632-d725f8bfc19a?auto=format&fit=crop&w=600&q=80' },
      { name: 'Masjid Quba', img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&w=600&q=80' },
      { name: 'Mount Uhud', img: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=600&q=80' },
      { name: 'Prophet’s Mosque', img: 'https://images.unsplash.com/photo-1580418827493-f2b22c0a76cb?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'istanbul',
    name: 'Istanbul',
    country: 'Turkey',
    region: 'Europe',
    categories: ['Culture', 'Family', 'Couple', 'City'],
    rating: 4.9,
    reviews: 1840,
    heroImage: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    description:
      'Straddling Europe and Asia across the Bosphorus Strait, Istanbul blends centuries of Ottoman heritage with lively modern cafes, grand bazaars, and breathtaking waterfront mosques.',
    travelInfo: { language: 'Turkish', currency: 'Turkish Lira (TRY)', timeZone: 'GMT +3', bestTime: 'Apr – Jun, Sep – Oct' },
    gallery: [
      { title: 'Blue Mosque', url: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Hagia Sophia', url: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Bosphorus View', url: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Galata Tower', url: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Blue Mosque', img: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=600&q=80' },
      { name: 'Hagia Sophia', img: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80' },
      { name: 'Bosphorus Cruise', img: 'https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=600&q=80' },
      { name: 'Grand Bazaar', img: 'https://images.unsplash.com/photo-1519817650390-64a93db51149?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'zanzibar',
    name: 'Zanzibar',
    country: 'Tanzania',
    region: 'Africa',
    categories: ['Beach', 'Couple', 'Luxury', 'Family'],
    rating: 4.8,
    reviews: 920,
    heroImage: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80',
    description:
      'Zanzibar is an idyllic Indian Ocean archipelago known for its powdery white-sand beaches, turquoise coral reefs, spice plantations, and the UNESCO-listed alleys of historic Stone Town.',
    travelInfo: { language: 'Swahili / English', currency: 'Tanzanian Shilling (TZS)', timeZone: 'GMT +3', bestTime: 'Jun – Oct' },
    gallery: [
      { title: 'Nungwi Beach', url: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Turquoise Coast', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Island Resort', url: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Sunset Dhow', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Nungwi Beach', img: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=600&q=80' },
      { name: 'Stone Town', img: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=600&q=80' },
      { name: 'Kendwa Coast', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80' },
      { name: 'Dhow Cruise', img: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'nairobi',
    name: 'Nairobi',
    country: 'Kenya',
    region: 'Africa',
    categories: ['Family', 'City', 'Culture'],
    rating: 4.6,
    reviews: 780,
    heroImage: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=1200&q=80',
    description:
      'Kenya’s energetic capital combines a modern skyline with incredible wildlife right on its doorstep at Nairobi National Park, plus world-class dining and vibrant East African culture.',
    travelInfo: { language: 'Swahili / English', currency: 'Kenyan Shilling (KES)', timeZone: 'GMT +3', bestTime: 'Jul – Oct' },
    gallery: [
      { title: 'Nairobi Skyline', url: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Safari Wildlife', url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Savannah Sunset', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80' },
      { title: 'City View', url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'National Park', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80' },
      { name: 'Giraffe Centre', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80' },
      { name: 'City Center', img: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=600&q=80' },
      { name: 'Safari Tour', img: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'cairo',
    name: 'Cairo',
    country: 'Egypt',
    region: 'Africa',
    categories: ['Culture', 'Family', 'City'],
    rating: 4.7,
    reviews: 1120,
    heroImage: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1200&q=80',
    description:
      'Egypt’s sprawling capital sits along the River Nile and is home to the iconic Great Pyramids of Giza, the Sphinx, Islamic Cairo’s historic mosques, and bustling Khan el-Khalili bazaar.',
    travelInfo: { language: 'Arabic', currency: 'Egyptian Pound (EGP)', timeZone: 'GMT +2', bestTime: 'Oct – Apr' },
    gallery: [
      { title: 'Pyramids of Giza', url: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Cairo Skyline', url: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Historic Mosque', url: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=1200&q=80' },
      { title: 'River Nile', url: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Giza Pyramids', img: 'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=600&q=80' },
      { name: 'Nile Cruise', img: 'https://images.unsplash.com/photo-1568322445389-f64ac2515020?auto=format&fit=crop&w=600&q=80' },
      { name: 'Islamic Cairo', img: 'https://images.unsplash.com/photo-1553913861-c0fddf2619ee?auto=format&fit=crop&w=600&q=80' },
      { name: 'City Citadel', img: 'https://images.unsplash.com/photo-1572252009286-268acec5ca0a?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'kuala-lumpur',
    name: 'Kuala Lumpur',
    country: 'Malaysia',
    region: 'Asia',
    categories: ['Family', 'City', 'Luxury'],
    rating: 4.8,
    reviews: 980,
    heroImage: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80',
    description:
      'Kuala Lumpur dazzles with the soaring Petronas Twin Towers, lush tropical parks, halal culinary diversity, and seamless access to island getaways across Malaysia.',
    travelInfo: { language: 'Malay / English', currency: 'Malaysian Ringgit (MYR)', timeZone: 'GMT +8', bestTime: 'May – Jul' },
    gallery: [
      { title: 'Petronas Twin Towers', url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=1200&q=80' },
      { title: 'KL Night Skyline', url: 'https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Modern Architecture', url: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=1200&q=80' },
      { title: 'City Lights', url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Petronas Towers', img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?auto=format&fit=crop&w=600&q=80' },
      { name: 'KLCC Park', img: 'https://images.unsplash.com/photo-1508062878650-88b52897f298?auto=format&fit=crop&w=600&q=80' },
      { name: 'Batu Caves', img: 'https://images.unsplash.com/photo-1565967511849-76a60a516170?auto=format&fit=crop&w=600&q=80' },
      { name: 'Bukit Bintang', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'doha',
    name: 'Doha',
    country: 'Qatar',
    region: 'Middle East',
    categories: ['Luxury', 'City', 'Culture'],
    rating: 4.8,
    reviews: 640,
    heroImage: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?auto=format&fit=crop&w=1200&q=80',
    description:
      'Qatar’s capital shines on the Arabian Gulf with futuristic towers, the Museum of Islamic Art, traditional Souq Waqif, and peaceful coastal promenades.',
    travelInfo: { language: 'Arabic / English', currency: 'Qatari Riyal (QAR)', timeZone: 'GMT +3', bestTime: 'Nov – Mar' },
    gallery: [
      { title: 'Doha Corniche', url: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?auto=format&fit=crop&w=1200&q=80' },
      { title: 'West Bay', url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Desert Dunes', url: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Night Harbor', url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Doha Corniche', img: 'https://images.unsplash.com/photo-1568454537842-d933259bb258?auto=format&fit=crop&w=600&q=80' },
      { name: 'Souq Waqif', img: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=600&q=80' },
      { name: 'The Pearl', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=600&q=80' },
      { name: 'Inland Sea', img: 'https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'london',
    name: 'London',
    country: 'United Kingdom',
    region: 'Europe',
    categories: ['City', 'Family', 'Culture'],
    rating: 4.8,
    reviews: 1510,
    heroImage: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80',
    description:
      'London unites royal landmarks, world-renowned museums, lush green parks, shopping along Oxford Street, and diverse neighborhoods ideal for families and business travelers.',
    travelInfo: { language: 'English', currency: 'British Pound (GBP)', timeZone: 'GMT +0', bestTime: 'May – Sep' },
    gallery: [
      { title: 'Tower Bridge', url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Big Ben', url: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=1200&q=80' },
      { title: 'London Eye', url: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=1200&q=80' },
      { title: 'City Evening', url: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Tower Bridge', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80' },
      { name: 'Big Ben', img: 'https://images.unsplash.com/photo-1529655683826-aba9b3e77383?auto=format&fit=crop&w=600&q=80' },
      { name: 'London Eye', img: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=600&q=80' },
      { name: 'Hyde Park', img: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'kampala',
    name: 'Kampala',
    country: 'Uganda',
    region: 'Africa',
    categories: ['City', 'Culture', 'Family'],
    rating: 4.5,
    reviews: 430,
    heroImage: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80',
    description:
      'Built across lush green hills near Lake Victoria, Kampala offers warm Ugandan hospitality, lively markets, historic landmarks, and easy access to scenic countryside retreats.',
    travelInfo: { language: 'English / Luganda', currency: 'Ugandan Shilling (UGX)', timeZone: 'GMT +3', bestTime: 'Dec – Feb, Jun – Aug' },
    gallery: [
      { title: 'Kampala Hills', url: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Lake Victoria', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Green Landscape', url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80' },
      { title: 'City Sunset', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Gaddafi Mosque', img: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=600&q=80' },
      { name: 'Lake Victoria', img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80' },
      { name: 'City Markets', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80' },
      { name: 'Ndere Centre', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80' },
    ],
  },
  {
    slug: 'addis-ababa',
    name: 'Addis Ababa',
    country: 'Ethiopia',
    region: 'Africa',
    categories: ['City', 'Culture'],
    rating: 4.5,
    reviews: 510,
    heroImage: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80',
    description:
      'Addis Ababa is Ethiopia’s highland capital and a major East African aviation hub, celebrated for its rich coffee culture, historic museums, and panoramic mountain views.',
    travelInfo: { language: 'Amharic / English', currency: 'Ethiopian Birr (ETB)', timeZone: 'GMT +3', bestTime: 'Oct – Feb' },
    gallery: [
      { title: 'Addis Highland', url: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=1200&q=80' },
      { title: 'City View', url: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Mountain Horizon', url: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1200&q=80' },
      { title: 'Sunset View', url: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1200&q=80' },
    ],
    attractions: [
      { name: 'Entoto Park', img: 'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=600&q=80' },
      { name: 'National Museum', img: 'https://images.unsplash.com/photo-1611348524140-53c9a25263d6?auto=format&fit=crop&w=600&q=80' },
      { name: 'Unity Park', img: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=600&q=80' },
      { name: 'Merkato', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=600&q=80' },
    ],
  },
];

const PACKAGES = [
  {
    id: 'dubai-holiday',
    title: 'Dubai Holiday Package',
    destinationSlug: 'dubai',
    destinationName: 'Dubai',
    category: 'Couple',
    duration: '5 Days',
    durationSub: '5 Days / 4 Nights',
    price: 450,
    summary: 'Hotel + Breakfast',
    hotel: '4-Star Downtown Dubai Hotel',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1', title: 'Arrival & Marina Evening', desc: 'Airport pickup, hotel check-in, and relaxing evening stroll along Dubai Marina.' },
      { day: 'Day 2', title: 'Dubai City Tour', desc: 'Guided visit to Burj Khalifa exterior, Dubai Mall, Burj Al Arab photo stop, and Jumeirah Mosque.' },
      { day: 'Day 3', title: 'Desert Safari & BBQ Dinner', desc: 'Afternoon 4x4 dune bashing, camel riding, and traditional buffet dinner in the desert camp.' },
      { day: 'Day 4', title: 'Leisure & Shopping', desc: 'Free day for shopping, beaches, or optional visits to Palm Jumeirah and Global Village.' },
      { day: 'Day 5', title: 'Departure', desc: 'Breakfast at hotel followed by private transfer to Dubai International Airport.' },
    ],
    included: ['4 nights hotel accommodation', 'Daily buffet breakfast', 'Return airport transfers', 'Dubai half-day city tour', 'Evening desert safari with dinner'],
    excluded: ['International airfare (available on request)', 'UAE tourist visa fees', 'Personal expenses & travel insurance'],
  },
  {
    id: 'dubai-family',
    title: 'Dubai Family Package',
    destinationSlug: 'dubai',
    destinationName: 'Dubai',
    category: 'Family',
    duration: '7 Days',
    durationSub: '7 Days / 6 Nights',
    price: 750,
    summary: 'Hotel + Breakfast + Transfers',
    hotel: '4-Star Family Suite Hotel',
    image: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1', title: 'Welcome to Dubai', desc: 'Private family airport pickup and check-in to spacious family rooms.' },
      { day: 'Day 2', title: 'City Icons & Aquarium', desc: 'Visit Dubai Mall, Fountain Show, and Dubai Aquarium & Underwater Zoo.' },
      { day: 'Day 3', title: 'Desert Adventure', desc: 'Family-friendly dune safari, henna painting, and BBQ dinner.' },
      { day: 'Day 4', title: 'Theme Park Fun', desc: 'Optional trip to IMG Worlds or Dubai Parks and Resorts.' },
      { day: 'Day 5', title: 'Palm Jumeirah & Beach', desc: 'Relax at JBR beach and enjoy views from The Pointe.' },
      { day: 'Day 6', title: 'Dhow Cruise Dinner', desc: 'Evening cruise along Dubai Marina with live entertainment and dinner.' },
      { day: 'Day 7', title: 'Airport Transfer', desc: 'Check-out and comfortable transfer to the airport.' },
    ],
    included: ['6 nights family accommodation', 'Daily breakfast', 'Private airport transfers', 'City tour & Desert safari', 'Marina Dhow cruise dinner'],
    excluded: ['International flights', 'Visa charges', 'Meals not specified'],
  },
  {
    id: 'umrah-standard',
    title: 'Umrah Spiritual Package',
    destinationSlug: 'makkah',
    destinationName: 'Makkah',
    category: 'Hajj & Umrah',
    duration: '10 Days',
    durationSub: '10 Days / 9 Nights',
    price: 1150,
    summary: 'Makkah & Madinah + Visa + Transfers',
    hotel: '4-Star Hotels Near Haram',
    image: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Jeddah & Transfer to Makkah', desc: 'Meet & assist at the airport, transfer to Makkah hotel, and perform Umrah.' },
      { day: 'Day 2–5', title: 'Ibadah & Ziyarat in Makkah', desc: 'Daily prayers at Masjid al-Haram plus guided Ziyarat tour of historical sites.' },
      { day: 'Day 6', title: 'Journey to Madinah', desc: 'Comfortable air-conditioned coach transfer to Madinah al-Munawwarah.' },
      { day: 'Day 7–9', title: 'Prayers & Ziyarat in Madinah', desc: 'Visit Al-Masjid an-Nabawi, Masjid Quba, and Mount Uhud.' },
      { day: 'Day 10', title: 'Departure', desc: 'Transfer to Madinah or Jeddah airport for your return flight home.' },
    ],
    included: ['Umrah visa processing', '5 nights Makkah + 4 nights Madinah', 'Daily breakfast', 'Guided Ziyarat tours', 'Ground transport between cities'],
    excluded: ['Personal expenses', 'Lunch and dinner', 'Extra luggage charges'],
  },
  {
    id: 'dubai-abudhabi',
    title: 'Dubai & Abu Dhabi Package',
    destinationSlug: 'dubai',
    destinationName: 'Dubai',
    category: 'Group',
    duration: '10 Days',
    durationSub: '10 Days / 9 Nights',
    price: 950,
    summary: 'Hotel + Breakfast + Tours',
    hotel: '4-Star Central Hotel',
    image: 'https://images.unsplash.com/photo-1582672060674-bc2bd808a8b5?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1–3', title: 'Dubai Highlights', desc: 'Airport pickup, Dubai city tour, Burj Khalifa area, and Desert Safari.' },
      { day: 'Day 4–5', title: 'Abu Dhabi Excursion', desc: 'Guided visit to Sheikh Zayed Grand Mosque, Corniche, and Emirates Palace photo stop.' },
      { day: 'Day 6–9', title: 'Shopping & Leisure', desc: 'Explore Global Village, Miracle Garden (seasonal), and beaches.' },
      { day: 'Day 10', title: 'Departure', desc: 'Private transfer back to the airport.' },
    ],
    included: ['9 nights hotel stay', 'Daily breakfast', 'Abu Dhabi guided day tour', 'Airport transfers', 'Desert Safari'],
    excluded: ['Flights', 'Tourist visa', 'Optional park tickets'],
  },
  {
    id: 'dubai-luxury',
    title: 'Dubai Luxury Package',
    destinationSlug: 'dubai',
    destinationName: 'Dubai',
    category: 'Luxury',
    duration: '6 Days',
    durationSub: '6 Days / 5 Nights',
    price: 1450,
    summary: '5-Star Hotel + Chauffeur + Yacht',
    hotel: '5-Star Palm Jumeirah Resort',
    image: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1', title: 'VIP Arrival', desc: 'Private luxury sedan transfer to your 5-star Palm Jumeirah resort.' },
      { day: 'Day 2', title: 'Private Yacht Tour', desc: '2-hour sunset yacht cruise around Dubai Marina and Atlantis.' },
      { day: 'Day 3–5', title: 'Fine Dining & Exclusive Tours', desc: 'At The Top Burj Khalifa, private desert safari, and spa leisure.' },
      { day: 'Day 6', title: 'VIP Departure', desc: 'Chauffeur transfer to Dubai International Airport.' },
    ],
    included: ['5 nights 5-star resort', 'Daily gourmet breakfast', 'Private chauffeur transfers', 'Sunset yacht cruise', 'Burj Khalifa observatory tickets'],
    excluded: ['Flights', 'Personal shopping', 'Spa treatments'],
  },
  {
    id: 'istanbul-holiday',
    title: 'Istanbul Heritage Tour',
    destinationSlug: 'istanbul',
    destinationName: 'Istanbul',
    category: 'Family',
    duration: '6 Days',
    durationSub: '6 Days / 5 Nights',
    price: 680,
    summary: 'Hotel + Breakfast + Bosphorus Cruise',
    hotel: '4-Star Taksim / Sultanahmet Hotel',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    itinerary: [
      { day: 'Day 1', title: 'Arrival in Istanbul', desc: 'Airport greeting and hotel check-in.' },
      { day: 'Day 2', title: 'Old City Tour', desc: 'Blue Mosque, Hagia Sophia, Hippodrome, and Grand Bazaar.' },
      { day: 'Day 3', title: 'Bosphorus Strait Cruise', desc: 'Full-day sightseeing cruise with lunch and Dolmabahçe view.' },
      { day: 'Day 4–5', title: 'Princes’ Islands & Leisure', desc: 'Day trip to Büyükada and free time for shopping.' },
      { day: 'Day 6', title: 'Departure', desc: 'Transfer to Istanbul Airport.' },
    ],
    included: ['5 nights hotel', 'Daily breakfast', 'Airport transfers', 'Old City guided tour', 'Bosphorus cruise'],
    excluded: ['International flights', 'Visa fees', 'Personal expenses'],
  },
];

// =============================================================================
// BRAND LOGO COMPONENT (Matched to official ALNOOR Air Travel storefront logo)
// =============================================================================
const AlnoorLogo = ({ compact = false }) => (
  <div className="flex items-center gap-2 select-none">
    {/* Stylized Blue & Green Emblem Mark */}
    <div className={`relative shrink-0 flex items-center justify-center ${compact ? 'w-8 h-8' : 'w-10 h-10'}`}>
      <svg viewBox="0 0 48 44" className="w-full h-full" fill="none">
        {/* Blue curved swoosh / crest */}
        <path
          d="M14 6C9.5 10 8 17 12.5 22C15 24.8 18.8 25.5 21.5 23.5"
          stroke="#4A65AC"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Blue left pillar of stylized 'A' */}
        <path
          d="M14.5 38L24.5 9L29.5 9L19.5 38H14.5Z"
          fill="#4A65AC"
        />
        {/* Green right pillar of stylized 'A' */}
        <path
          d="M27.5 18L36 38H30.5L24.5 23.5L27.5 18Z"
          fill="#63BC88"
        />
        {/* Inner crossbar accent */}
        <path
          d="M20.5 30H30"
          stroke="#4A65AC"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    </div>

    {/* Wide Geometric Wordmark + Flanked Subtitle */}
    <div className="flex flex-col items-center leading-none">
      <div
        className={`font-black tracking-[0.14em] text-[#4A65AC] uppercase ${
          compact ? 'text-[17px]' : 'text-[22px]'
        }`}
        style={{ fontFamily: "'Manrope', 'Inter', sans-serif" }}
      >
        ALNOOR
      </div>
      <div className="flex items-center gap-1.5 w-full mt-0.5">
        <span className="h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#63BC88] rounded-full" />
        <span
          className={`font-bold text-[#63BC88] tracking-[0.08em] whitespace-nowrap ${
            compact ? 'text-[9px]' : 'text-[10.5px]'
          }`}
        >
          Air Travel
        </span>
        <span className="h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#63BC88] rounded-full" />
      </div>
    </div>
  </div>
);

// =============================================================================
// MAIN APP COMPONENT
// =============================================================================
export default function App() {
  // Navigation & Routing State
  const [activeView, setActiveView] = useState('home'); // 'home' | 'destinations' | 'destination-detail' | 'packages' | 'package-detail' | 'booking'
  const [selectedDestSlug, setSelectedDestSlug] = useState('dubai');
  const [selectedPackageId, setSelectedPackageId] = useState('dubai-holiday');
  const [menuOpen, setMenuOpen] = useState(false);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [packageFilter, setPackageFilter] = useState('All Packages');

  // Homepage Quick Search State
  const [heroWhere, setHeroWhere] = useState('');
  const [heroCategory, setHeroCategory] = useState('All Categories');
  const [heroDate, setHeroDate] = useState('');

  // UI Interactions State
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = window.localStorage.getItem('alnoor-favorite-destinations');
      return savedFavorites ? JSON.parse(savedFavorites) : ['dubai'];
    } catch {
      return ['dubai'];
    }
  });
  const [readMore, setReadMore] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [touchStartX, setTouchStartX] = useState(null);
  const [openItineraryDay, setOpenItineraryDay] = useState(0);
  const [toast, setToast] = useState('');
  const [heroSlideIndex, setHeroSlideIndex] = useState(0);

  useEffect(() => {
    window.localStorage.setItem('alnoor-favorite-destinations', JSON.stringify(favorites));
  }, [favorites]);

  // Auto-advance homepage hero slideshow every 5 seconds
  useEffect(() => {
    if (activeView !== 'home') return;
    const timer = setInterval(() => {
      setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activeView]);

  // 3-Step Booking Form State
  const [bookingStep, setBookingStep] = useState(1); // 1 = Details, 2 = Review, 3 = WhatsApp
  const [bookingForm, setBookingForm] = useState({
    fullName: '',
    phone: '',
    destination: 'Dubai',
    travelPackage: 'Dubai Holiday Package',
    departureDate: '',
    returnDate: '',
    travelers: '2 Adults',
    travelType: 'Round Trip',
    notes: '',
  });
  const [bookingErrors, setBookingErrors] = useState<Record<string, string>>({});

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  // Scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, selectedDestSlug, selectedPackageId]);

  // Derived active destination & package
  const currentDest = useMemo(
    () => DESTINATIONS.find((d) => d.slug === selectedDestSlug) || DESTINATIONS[0],
    [selectedDestSlug]
  );

  const currentPackage = useMemo(
    () => PACKAGES.find((p) => p.id === selectedPackageId) || PACKAGES[0],
    [selectedPackageId]
  );

  const packageDestGallery = useMemo(() => {
    const dest = DESTINATIONS.find((d) => d.slug === currentPackage.destinationSlug);
    return dest ? dest.gallery : [];
  }, [currentPackage]);

  const recommendedDestinations = useMemo(() => {
    const otherDestinations = DESTINATIONS.filter((dest) => dest.slug !== currentDest.slug);
    const sameRegion = otherDestinations.filter((dest) => dest.region === currentDest.region);
    const otherRegions = otherDestinations.filter((dest) => dest.region !== currentDest.region);
    return [...sameRegion, ...otherRegions].slice(0, 4);
  }, [currentDest]);

  // Filtered Destinations
  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((dest) => {
      const matchesRegion = selectedRegion === 'All Regions' || dest.region === selectedRegion;
      const matchesCategory = selectedCategory === 'All' || dest.categories.includes(selectedCategory);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.country.toLowerCase().includes(q) ||
        dest.region.toLowerCase().includes(q);
      return matchesRegion && matchesCategory && matchesSearch;
    });
  }, [selectedRegion, selectedCategory, searchQuery]);

  // Filtered Packages
  const filteredPackages = useMemo(() => {
    if (packageFilter === 'All Packages') return PACKAGES;
    return PACKAGES.filter((p) => p.category === packageFilter);
  }, [packageFilter]);

  // Navigation Helpers
  const openDestination = (slug) => {
    setSelectedDestSlug(slug);
    setReadMore(false);
    setActiveView('destination-detail');
  };

  const openPackage = (id) => {
    setSelectedPackageId(id);
    const pkg = PACKAGES.find((item) => item.id === id);
    if (pkg) setSelectedDestSlug(pkg.destinationSlug);
    setOpenItineraryDay(0);
    setActiveView('package-detail');
  };

  const startBooking = (destName = '', pkgTitle = '') => {
    setBookingForm((prev) => ({
      ...prev,
      destination: destName || prev.destination || 'Dubai',
      travelPackage: pkgTitle || prev.travelPackage || 'Dubai Holiday Package',
    }));
    setBookingStep(1);
    setBookingErrors({});
    setActiveView('booking');
  };

  const toggleFavorite = (slug) => {
    setFavorites((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    showToast(favorites.includes(slug) ? 'Removed from saved' : 'Saved to favorites');
  };

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setSearchQuery(heroWhere);
    setSelectedRegion('All Regions');
    if (heroCategory === 'Hajj & Umrah') {
      setPackageFilter('Hajj & Umrah');
      setActiveView('packages');
    } else {
      setSelectedCategory(heroCategory === 'All Categories' ? 'All' : heroCategory);
      setActiveView('destinations');
    }
  };

  // Validate & Move to Step 2
  const handleContinueToReview = (e) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (!bookingForm.fullName.trim()) errs.fullName = 'Please enter your full name.';
    if (!bookingForm.phone.trim()) errs.phone = 'Please enter a valid phone number.';
    if (!bookingForm.departureDate) errs.departureDate = 'Select a departure date.';
    setBookingErrors(errs);
    if (Object.keys(errs).length === 0) {
      setBookingStep(2);
    }
  };

  // Build formatted WhatsApp message
  const whatsappMessage = useMemo(() => {
    return [
      'Hello ALNOOR AIR TRAVEL! 👋',
      'I would like to request a travel booking.',
      '',
      '*Booking Details:*',
      `Name: ${bookingForm.fullName || 'Guest'}`,
      `Phone: ${bookingForm.phone || '-'}`,
      `Destination: ${bookingForm.destination}`,
      `Package: ${bookingForm.travelPackage}`,
      `Departure Date: ${bookingForm.departureDate || 'Flexible'}`,
      `Return Date: ${bookingForm.returnDate || 'Not specified'}`,
      `Travelers: ${bookingForm.travelers}`,
      `Travel Type: ${bookingForm.travelType}`,
      bookingForm.notes ? `Notes: ${bookingForm.notes}` : '',
      '',
      'Please contact me to confirm availability and pricing. Thank you!',
    ]
      .filter(Boolean)
      .join('\n');
  }, [bookingForm]);

  const openWhatsAppLink = (customText = whatsappMessage) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(customText)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  // Determine active bottom nav item
  const activeNavTab = useMemo(() => {
    if (activeView === 'home') return 'home';
    if (activeView === 'destinations' || activeView === 'destination-detail') return 'destinations';
    if (activeView === 'packages' && packageFilter === 'Hajj & Umrah') return 'hajj';
    if (activeView === 'packages' || activeView === 'package-detail') return 'packages';
    return 'destinations';
  }, [activeView, packageFilter]);

  return (
    <div
      className="min-h-screen bg-[#F7F9FC] text-[#17243B] antialiased selection:bg-[#E9F7F0] selection:text-[#173B82]"
      style={{ fontFamily: "'Inter', 'Manrope', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Google Fonts Injection */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Manrope:wght@600;700;800&display=swap');
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-up { animation: fadeUp 0.35s ease-out both; }
      `}</style>

      {/* ================================================================= */}
      {/* DESKTOP STICKY TOP NAVIGATION (>= 768px)                          */}
      {/* ================================================================= */}
      <header className="hidden md:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <button onClick={() => setActiveView('home')} className="cursor-pointer">
            <AlnoorLogo />
          </button>

          <nav className="flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button
              onClick={() => setActiveView('home')}
              className={`hover:text-[#173B82] transition-colors ${activeView === 'home' ? 'text-[#173B82]' : ''}`}
            >
              Home
            </button>
            <button
              onClick={() => setActiveView('destinations')}
              className={`hover:text-[#173B82] transition-colors ${activeView === 'destinations' || activeView === 'destination-detail' ? 'text-[#173B82]' : ''}`}
            >
              Destinations
            </button>
            <button
              onClick={() => {
                setPackageFilter('All Packages');
                setActiveView('packages');
              }}
              className={`hover:text-[#173B82] transition-colors ${activeView === 'packages' && packageFilter !== 'Hajj & Umrah' ? 'text-[#173B82]' : ''}`}
            >
              Packages
            </button>
            <button
              onClick={() => {
                setPackageFilter('Hajj & Umrah');
                setActiveView('packages');
              }}
              className={`hover:text-[#173B82] transition-colors ${activeView === 'packages' && packageFilter === 'Hajj & Umrah' ? 'text-[#173B82]' : ''}`}
            >
              Hajj & Umrah
            </button>
            <button onClick={() => setMenuOpen(true)} className="hover:text-[#173B82] transition-colors">
              About & Contact
            </button>
          </nav>

          <button
            onClick={() => openWhatsAppLink('Hello ALNOOR AIR TRAVEL! I would like to inquire about flights and travel packages.')}
            className="flex items-center gap-2 bg-[#43B982] hover:bg-[#36a170] text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-sm transition-all active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp Us
          </button>
        </div>
      </header>

      {/* ================================================================= */}
      {/* MOBILE COMPACT HEADER (< 768px)                                   */}
      {/* ================================================================= */}
      {activeView === 'home' && (
        <header className="md:hidden sticky top-0 z-40 bg-white/95 backdrop-blur-md px-4 h-16 flex items-center justify-between border-b border-slate-100">
          <AlnoorLogo compact />
          <button
            onClick={() => openWhatsAppLink('Hello ALNOOR AIR TRAVEL! I need assistance with a trip.')}
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-xl bg-[#43B982] text-white flex items-center justify-center shadow-sm active:scale-95 transition"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
        </header>
      )}

      {/* ================================================================= */}
      {/* MAIN CONTENT AREA                                                 */}
      {/* ================================================================= */}
      <main className="pb-24 md:pb-12">
        {/* --------------------------------------------------------------- */}
        {/* 1. HOMEPAGE                                                     */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'home' && (
          <div className="animate-fade-up">
            {/* Hero Section — Auto-changing 5-Second Slideshow */}
            <section className="relative w-full min-h-[480px] md:min-h-[590px] flex flex-col justify-end overflow-hidden bg-[#0E244E]">
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === heroSlideIndex;
                return (
                  <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                      isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
                    }`}
                  >
                    {slide.type === 'composite' ? (
                      <div className="absolute inset-0 grid grid-cols-2">
                        <div className="relative overflow-hidden">
                          <img
                            src={slide.leftImg}
                            alt="Sacred Kaaba in Makkah"
                            className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                              isActive ? 'scale-110' : 'scale-100'
                            }`}
                          />
                        </div>
                        <div className="relative overflow-hidden">
                          <img
                            src={slide.rightImg}
                            alt="Al-Masjid an-Nabawi Green Dome in Madinah"
                            className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                              isActive ? 'scale-110' : 'scale-100'
                            }`}
                          />
                        </div>
                      </div>
                    ) : (
                      <img
                        src={slide.img}
                        alt={slide.badge}
                        className={`w-full h-full object-cover object-center transition-transform duration-[5000ms] ease-out ${
                          isActive ? 'scale-105' : 'scale-100'
                        }`}
                      />
                    )}
                  </div>
                );
              })}

              {/* Golden-Hour Warm Sky Blend */}
              <div className="absolute inset-0 bg-gradient-to-b from-amber-500/20 via-transparent to-transparent pointer-events-none z-[1]" />

              {/* Commercial Airplane Flying Overhead */}
              {HERO_SLIDES[heroSlideIndex].showPlane && (
                <div className="absolute top-6 right-5 sm:top-10 sm:right-12 md:top-12 md:right-24 z-10 pointer-events-none flex items-center transition-opacity duration-700">
                  <div className="relative flex items-center">
                    <div className="w-16 sm:w-28 h-[2px] bg-gradient-to-r from-transparent to-white/75 rounded-full mr-1 -rotate-12" />
                    <Plane className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-white drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)] -rotate-12 fill-white/95" />
                  </div>
                </div>
              )}

              {/* Smooth Dark-Navy Bottom Gradient Overlay for Crisp Text Contrast */}
              <div className="absolute inset-0 bg-gradient-to-b from-[#0E244E]/20 via-[#0E244E]/45 to-[#08152E]/95 z-[2]" />

              {/* Manual Slide Controls (Prev / Next) */}
              <button
                type="button"
                aria-label="Previous slide"
                onClick={() =>
                  setHeroSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                }
                className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-sm text-white items-center justify-center transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={() => setHeroSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length)}
                className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/25 hover:bg-black/45 backdrop-blur-sm text-white items-center justify-center transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div className="relative z-10 max-w-4xl mx-auto px-5 pt-28 pb-24 md:pb-28 text-center">
                <div className="inline-flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-xs font-semibold px-3.5 py-1 rounded-full mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#43B982]" />
                  <span>{HERO_SLIDES[heroSlideIndex].badge}</span>
                </div>

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight drop-shadow-md">
                  <span className="block">{HERO_SLIDES[heroSlideIndex].headlineTop}</span>
                  <span className="block text-5xl sm:text-6xl md:text-7xl font-black text-[#43B982] mt-1 tracking-wide drop-shadow-[0_4px_18px_rgba(67,185,130,0.35)]">
                    {HERO_SLIDES[heroSlideIndex].headlineHighlight}
                  </span>
                </h1>
                <p className="mt-3 text-sm sm:text-base md:text-lg text-white/95 max-w-xl mx-auto leading-relaxed font-medium drop-shadow">
                  {HERO_SLIDES[heroSlideIndex].subtitle}
                </p>

                <div className="mt-7 flex items-center justify-center gap-3 max-w-md mx-auto">
                  <button
                    onClick={() => setActiveView('destinations')}
                    className="flex-1 bg-[#43B982] hover:bg-[#36a170] text-white font-bold text-xs sm:text-sm px-4 sm:px-6 py-3.5 rounded-2xl shadow-lg shadow-[#43B982]/30 transition active:scale-95 whitespace-nowrap"
                  >
                    Explore Destinations
                  </button>
                  <button
                    onClick={() => {
                      setPackageFilter('Hajj & Umrah');
                      setActiveView('packages');
                    }}
                    className="flex-1 bg-white hover:bg-slate-50 text-[#17243B] font-bold text-xs sm:text-sm px-4 sm:px-6 py-3.5 rounded-2xl shadow-lg transition active:scale-95 whitespace-nowrap"
                  >
                    Hajj & Umrah Packages
                  </button>
                </div>

                {/* Slide Indicator Dots */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setHeroSlideIndex(idx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        idx === heroSlideIndex
                          ? 'w-7 bg-[#43B982]'
                          : 'w-2 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Overlapping Floating Search Card */}
            <section className="max-w-4xl mx-auto px-4 -mt-16 relative z-20">
              <form
                onSubmit={handleHeroSearch}
                className="bg-white rounded-2xl shadow-xl shadow-slate-900/10 border border-slate-100 p-4 md:p-5"
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div className="md:col-span-2 grid grid-cols-2 gap-3">
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#173B82] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={heroWhere}
                        onChange={(e) => setHeroWhere(e.target.value)}
                        placeholder="Where to?"
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20 focus:border-[#173B82]"
                      />
                    </div>
                    <select
                      value={heroCategory}
                      onChange={(e) => setHeroCategory(e.target.value)}
                      className="w-full px-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20 focus:border-[#173B82] text-slate-700"
                    >
                      <option>All Categories</option>
                      <option>Hajj & Umrah</option>
                      <option>Luxury</option>
                      <option>Family</option>
                      <option>Beach</option>
                      <option>City</option>
                    </select>
                  </div>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="date"
                      value={heroDate}
                      onChange={(e) => setHeroDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20 focus:border-[#173B82] text-slate-700"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#173B82] hover:bg-[#2456A4] text-white font-bold text-sm py-2.5 px-4 rounded-xl shadow-sm transition active:scale-[0.98]"
                  >
                    Search
                  </button>
                </div>
              </form>
            </section>

            {/* Trust Badges */}
            <section className="max-w-5xl mx-auto px-4 mt-7">
              <div className="grid grid-cols-4 gap-2 sm:gap-4 bg-white rounded-2xl border border-slate-100 p-4 shadow-sm">
                {[
                  { icon: BadgeDollarSign, title: 'Best Prices', sub: 'Guaranteed', color: 'text-[#173B82] bg-blue-50' },
                  { icon: Headphones, title: '24/7 Support', sub: 'We are here', color: 'text-[#43B982] bg-[#E9F7F0]' },
                  { icon: ShieldCheck, title: 'Trusted', sub: 'Travel Agency', color: 'text-[#173B82] bg-blue-50' },
                  { icon: Globe, title: 'Worldwide', sub: 'Destinations', color: 'text-[#43B982] bg-[#E9F7F0]' },
                ].map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div key={idx} className="flex flex-col items-center text-center">
                      <div className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center mb-1.5 ${item.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-bold text-[#17243B] leading-tight">{item.title}</span>
                      <span className="text-[10px] sm:text-[11px] text-slate-500 mt-0.5 hidden sm:block">{item.sub}</span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Popular Destinations */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-2xl font-extrabold text-[#17243B]">Popular Destinations</h2>
                <button
                  onClick={() => setActiveView('destinations')}
                  className="text-xs md:text-sm font-bold text-[#2456A4] hover:underline flex items-center gap-1"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 md:gap-4">
                {DESTINATIONS.slice(0, 6).map((dest) => (
                  <button
                    key={dest.slug}
                    onClick={() => openDestination(dest.slug)}
                    className="group text-left bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={dest.heroImage}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-2.5">
                      <div className="font-bold text-xs sm:text-sm text-[#17243B] truncate">{dest.name}</div>
                      <div className="text-[10px] sm:text-xs text-slate-500 truncate">{dest.country}</div>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Popular Travel Packages */}
            <section className="max-w-7xl mx-auto px-4 md:px-6 mt-9 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg md:text-2xl font-extrabold text-[#17243B]">Popular Packages</h2>
                <button
                  onClick={() => {
                    setPackageFilter('All Packages');
                    setActiveView('packages');
                  }}
                  className="text-xs md:text-sm font-bold text-[#2456A4] hover:underline flex items-center gap-1"
                >
                  View All <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PACKAGES.slice(0, 3).map((pkg) => (
                  <div
                    key={pkg.id}
                    onClick={() => openPackage(pkg.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openPackage(pkg.id);
                      }
                    }}
                    className="group bg-white rounded-3xl overflow-hidden border border-slate-100 hover:border-[#2456A4]/30 shadow-sm hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer flex flex-col"
                  >
                    <div className="relative h-60 md:h-64 w-full overflow-hidden">
                      <img
                        src={pkg.image}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#173B82] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        {pkg.duration}
                      </span>
                    </div>
                    <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-extrabold text-[#17243B] text-lg">{pkg.title}</h3>
                        <p className="text-xs text-slate-500 mt-1">{pkg.durationSub} • {pkg.summary}</p>
                        <div className="mt-3">
                          <span className="text-[11px] text-slate-400">From </span>
                          <span className="text-xl font-extrabold text-[#173B82]">${pkg.price}</span>
                        </div>
                      </div>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          startBooking(pkg.destinationName, pkg.title);
                        }}
                        className="mt-4 w-full py-3.5 text-sm font-bold text-white bg-[#43B982] hover:bg-[#36a170] rounded-2xl shadow-sm transition active:scale-[0.98]"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* 2. DESTINATIONS DISCOVERY PAGE                                  */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'destinations' && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 md:pt-8 animate-fade-up">
            {/* Mobile Top Back Header */}
            <div className="flex items-center gap-3 mb-4 md:mb-6">
              <button
                onClick={() => setActiveView('home')}
                className="md:hidden p-2 -ml-2 rounded-full hover:bg-slate-200/60"
              >
                <ChevronLeft className="w-5 h-5 text-[#17243B]" />
              </button>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#17243B]">Explore Destinations</h1>
            </div>

            {/* Search Input */}
            <div className="flex gap-2 mb-4 max-w-xl">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#173B82]/20 focus:border-[#173B82] shadow-sm"
                />
              </div>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedRegion('All Regions');
                  setSelectedCategory('All');
                }}
                title="Reset filters"
                className="px-3.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 shadow-sm"
              >
                <SlidersHorizontal className="w-4 h-4" />
              </button>
            </div>

            {/* Region Filter Pills */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
              {['All Regions', 'Middle East', 'Africa', 'Asia', 'Europe'].map((region) => (
                <button
                  key={region}
                  onClick={() => setSelectedRegion(region)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${
                    selectedRegion === region
                      ? 'bg-[#173B82] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* Category Chips */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-4 pt-1">
              {['All', 'Hajj & Umrah', 'Luxury', 'Family', 'Couple', 'Beach', 'City', 'Culture'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 px-3 py-1 rounded-lg text-[11px] font-semibold transition ${
                    selectedCategory === cat
                      ? 'bg-[#E9F7F0] text-[#43B982] border border-[#43B982]/30'
                      : 'bg-transparent text-slate-500 border border-slate-200 hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Destination Cards (Compact horizontal on mobile, 4-col grid on desktop) */}
            {filteredDestinations.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center">
                <p className="text-slate-500 text-sm">No destinations match your filters.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedRegion('All Regions');
                    setSelectedCategory('All');
                  }}
                  className="mt-3 text-sm font-bold text-[#173B82] hover:underline"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
                {filteredDestinations.map((dest) => (
                  <button
                    key={dest.slug}
                    onClick={() => openDestination(dest.slug)}
                    className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-lg transition-all overflow-hidden flex flex-col text-left"
                  >
                    <div className="relative w-full h-52 md:h-56 overflow-hidden">
                      <img
                        src={dest.heroImage}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 right-3 bg-black/55 backdrop-blur text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                        {dest.gallery.length} photos
                      </span>
                    </div>
                    <div className="p-4 w-full">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-extrabold text-[#17243B] text-base truncate">{dest.name}</h3>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-amber-400" /> {dest.rating}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">{dest.country}</p>
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#2456A4] mt-2.5 group-hover:translate-x-0.5 transition-transform">
                        Explore <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* 3. DESTINATION DETAILS PAGE                                     */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'destination-detail' && (
          <div className="animate-fade-up pb-16 md:pb-0">
            {/* Hero Image */}
            <div className="relative h-72 sm:h-80 md:h-[420px] w-full bg-slate-900">
              <img
                src={currentDest.heroImage}
                alt={currentDest.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

              {/* Top Controls */}
              <div className="absolute top-4 left-4 right-4 max-w-7xl mx-auto flex items-center justify-between">
                <button
                  onClick={() => setActiveView('destinations')}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-[#17243B] flex items-center justify-center shadow"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => toggleFavorite(currentDest.slug)}
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow"
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        favorites.includes(currentDest.slug)
                          ? 'fill-rose-500 text-rose-500'
                          : 'text-[#17243B]'
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => showToast(`Link copied for ${currentDest.name}`)}
                    className="w-10 h-10 rounded-full bg-white/90 backdrop-blur text-[#17243B] flex items-center justify-center shadow"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Hero Overlay Info */}
              <div className="absolute bottom-5 left-4 right-4 max-w-7xl mx-auto flex items-end justify-between text-white">
                <div>
                  <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">{currentDest.name}</h1>
                  <div className="flex items-center gap-1.5 text-sm text-white/90 mt-1">
                    <MapPin className="w-4 h-4 text-[#43B982]" />
                    <span>{currentDest.country}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs mt-1.5">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{currentDest.rating}</span>
                    <span className="text-white/80">({currentDest.reviews.toLocaleString()} reviews)</span>
                  </div>
                </div>
                <div className="bg-black/55 backdrop-blur px-3 py-1 rounded-full text-xs font-semibold">
                  1/{currentDest.gallery.length}
                </div>
              </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 md:px-6 mt-5 space-y-6">
              {/* Swipeable Image Gallery */}
              <div>
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {currentDest.gallery.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => setLightboxIndex(idx)}
                      className="shrink-0 w-24 h-20 md:w-36 md:h-24 rounded-xl overflow-hidden border-2 border-white shadow-sm hover:border-[#43B982] transition"
                    >
                      <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* About Section */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <h2 className="text-lg font-extrabold text-[#17243B]">About {currentDest.name}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">
                  {readMore ? currentDest.description : `${currentDest.description.slice(0, 145)}...`}
                </p>
                <button
                  onClick={() => setReadMore(!readMore)}
                  className="mt-2 text-xs font-bold text-[#2456A4] flex items-center gap-1 hover:underline"
                >
                  {readMore ? (
                    <>Read Less <ChevronUp className="w-3.5 h-3.5" /></>
                  ) : (
                    <>Read More <ChevronDown className="w-3.5 h-3.5" /></>
                  )}
                </button>
              </div>

              {/* Travel Information 2x2 Grid */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <h2 className="text-base font-extrabold text-[#17243B] mb-4">Travel Information</h2>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Languages, label: 'Language', val: currentDest.travelInfo.language },
                    { icon: Coins, label: 'Currency', val: currentDest.travelInfo.currency },
                    { icon: Clock, label: 'Time Zone', val: currentDest.travelInfo.timeZone },
                    { icon: Sun, label: 'Best Time to Visit', val: currentDest.travelInfo.bestTime },
                  ].map((info, i) => {
                    const Icon = info.icon;
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-[#E9F7F0] text-[#43B982] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-[11px] text-slate-400 font-medium">{info.label}</div>
                          <div className="text-xs sm:text-sm font-bold text-[#17243B]">{info.val}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Top Attractions */}
              <div>
                <h2 className="text-lg font-extrabold text-[#17243B] mb-3">Top Attractions</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {currentDest.attractions.map((attr, i) => (
                    <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                      <img src={attr.img} alt={attr.name} className="w-full h-24 object-cover" />
                      <div className="p-2.5 text-xs font-bold text-[#17243B] text-center truncate">{attr.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Discover More Favorite Places */}
              <div>
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#43B982]">Keep Exploring</p>
                    <h2 className="text-lg font-extrabold text-[#17243B]">Discover More Favorite Places</h2>
                  </div>
                  <button
                    onClick={() => setActiveView('destinations')}
                    className="text-xs font-bold text-[#2456A4] hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {recommendedDestinations.map((dest) => (
                    <div
                      key={dest.slug}
                      className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                    >
                      <div className="relative h-32 md:h-36 overflow-hidden">
                        <button
                          onClick={() => openDestination(dest.slug)}
                          className="block w-full h-full"
                          aria-label={`Explore ${dest.name}`}
                        >
                          <img
                            src={dest.heroImage}
                            alt={dest.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                        <button
                          onClick={() => toggleFavorite(dest.slug)}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow"
                          aria-label={favorites.includes(dest.slug) ? `Remove ${dest.name} from favorites` : `Add ${dest.name} to favorites`}
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              favorites.includes(dest.slug)
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-[#17243B]'
                            }`}
                          />
                        </button>
                      </div>
                      <button onClick={() => openDestination(dest.slug)} className="w-full p-3 text-left">
                        <div className="font-extrabold text-sm text-[#17243B] truncate">{dest.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 truncate">{dest.country}</div>
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-500 mt-1.5">
                          <Star className="w-3 h-3 fill-amber-400" /> {dest.rating}
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons (Desktop / Inline) */}
              <div className="hidden md:flex gap-4 pt-2">
                <button
                  onClick={() => {
                    setPackageFilter('All Packages');
                    setActiveView('packages');
                  }}
                  className="flex-1 py-3.5 rounded-xl border-2 border-slate-200 bg-white text-[#17243B] font-bold text-sm hover:bg-slate-50 transition"
                >
                  View Packages
                </button>
                <button
                  onClick={() => startBooking(currentDest.name, `${currentDest.name} Holiday Package`)}
                  className="flex-1 py-3.5 rounded-xl bg-[#43B982] hover:bg-[#36a170] text-white font-bold text-sm shadow-lg shadow-[#43B982]/25 transition"
                >
                  Book It Now
                </button>
              </div>
            </div>

            {/* Mobile Sticky Booking Bar above Bottom Navigation */}
            <div className="md:hidden fixed bottom-[68px] left-0 right-0 z-30 bg-white/95 backdrop-blur border-t border-slate-200 px-4 py-3 flex gap-3 shadow-lg">
              <button
                onClick={() => {
                  setPackageFilter('All Packages');
                  setActiveView('packages');
                }}
                className="flex-1 py-3 rounded-xl border border-slate-200 bg-white text-[#17243B] font-bold text-xs"
              >
                View Packages
              </button>
              <button
                onClick={() => startBooking(currentDest.name, `${currentDest.name} Holiday Package`)}
                className="flex-1 py-3 rounded-xl bg-[#43B982] text-white font-bold text-xs shadow-sm"
              >
                Book It Now
              </button>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* 4. PACKAGES PAGE (INCLUDING HAJJ & UMRAH)                       */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'packages' && (
          <div className="max-w-7xl mx-auto px-4 md:px-6 pt-5 md:pt-8 animate-fade-up">
            <div className="flex items-center gap-3 mb-4">
              <button onClick={() => setActiveView('home')} className="md:hidden p-2 -ml-2 rounded-full hover:bg-slate-200/60">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl md:text-3xl font-extrabold text-[#17243B]">
                {packageFilter === 'Hajj & Umrah' ? 'Hajj & Umrah Packages' : 'Travel Packages'}
              </h1>
            </div>

            {/* Filter Pills */}
            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-5">
              {['All Packages', 'Family', 'Couple', 'Group', 'Luxury', 'Hajj & Umrah'].map((f) => (
                <button
                  key={f}
                  onClick={() => setPackageFilter(f)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-bold transition ${
                    packageFilter === f
                      ? 'bg-[#173B82] text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredPackages.map((pkg) => (
                <div
                  key={pkg.id}
                  onClick={() => openPackage(pkg.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openPackage(pkg.id);
                    }
                  }}
                  className="group bg-white rounded-3xl border border-slate-100 hover:border-[#2456A4]/30 shadow-sm hover:shadow-lg transition-all active:scale-[0.99] cursor-pointer overflow-hidden flex flex-col"
                >
                  <div className="relative w-full h-60 md:h-64 overflow-hidden shrink-0">
                    <img
                      src={pkg.image}
                      alt={pkg.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-white/95 text-[#173B82] text-xs font-bold px-3 py-1 rounded-full shadow">
                      {pkg.duration}
                    </span>
                  </div>
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-extrabold text-[#17243B] text-lg">{pkg.title}</h3>
                      <p className="text-xs text-slate-500 mt-1">{pkg.durationSub}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                        <Hotel className="w-3.5 h-3.5 text-[#43B982]" /> {pkg.summary}
                      </p>
                      <div className="mt-3">
                        <span className="text-[11px] text-slate-400">From </span>
                        <span className="text-xl font-extrabold text-[#173B82]">${pkg.price}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        startBooking(pkg.destinationName, pkg.title);
                      }}
                      className="mt-4 w-full py-3.5 text-sm font-bold text-white bg-[#43B982] hover:bg-[#36a170] rounded-2xl shadow-sm transition active:scale-[0.98]"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* 5. PACKAGE DETAILS PAGE                                         */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'package-detail' && (
          <div className="animate-fade-up">
            <div className="relative h-64 md:h-96 w-full">
              <img src={currentPackage.image} alt={currentPackage.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <button
                onClick={() => setActiveView('packages')}
                className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 text-[#17243B] flex items-center justify-center shadow"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="absolute bottom-5 left-4 right-4 max-w-4xl mx-auto text-white">
                <span className="bg-[#43B982] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
                  {currentPackage.duration}
                </span>
                <h1 className="text-2xl md:text-4xl font-extrabold mt-2">{currentPackage.title}</h1>
                <p className="text-sm text-white/90 mt-1">{currentPackage.destinationName} • {currentPackage.durationSub}</p>
              </div>
            </div>

            <div className="max-w-4xl mx-auto px-4 md:px-6 mt-5 space-y-5">
              {/* Destination Photo Mini-Gallery Strip */}
              {packageDestGallery.length > 0 && (
                <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                  {packageDestGallery.map((photo, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setSelectedDestSlug(currentPackage.destinationSlug);
                        setLightboxIndex(idx);
                      }}
                      className="shrink-0 w-24 h-20 md:w-32 md:h-24 rounded-2xl overflow-hidden border-2 border-white shadow-sm hover:border-[#43B982] transition"
                    >
                      <img src={photo.url} alt={photo.title} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}

              {/* Price & Hotel Summary */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Hotel Stay</div>
                  <div className="text-sm font-bold text-[#17243B] flex items-center gap-1.5 mt-0.5">
                    <Hotel className="w-4 h-4 text-[#173B82]" /> {currentPackage.hotel}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400">Starting From</div>
                  <div className="text-2xl font-extrabold text-[#173B82]">${currentPackage.price}</div>
                </div>
              </div>

              {/* Itinerary Accordion */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <h2 className="text-lg font-extrabold text-[#17243B] mb-3">Day-by-Day Itinerary</h2>
                <div className="space-y-2.5">
                  {currentPackage.itinerary.map((item, idx) => (
                    <div key={idx} className="border border-slate-100 rounded-xl overflow-hidden">
                      <button
                        onClick={() => setOpenItineraryDay(openItineraryDay === idx ? -1 : idx)}
                        className="w-full flex items-center justify-between px-4 py-3 text-left bg-slate-50/70 hover:bg-slate-50"
                      >
                        <div className="text-sm font-bold text-[#17243B]">
                          <span className="text-[#173B82] mr-2">{item.day}:</span>
                          {item.title}
                        </div>
                        {openItineraryDay === idx ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                      {openItineraryDay === idx && (
                        <div className="px-4 py-3 text-xs sm:text-sm text-slate-600 bg-white border-t border-slate-100">
                          {item.desc}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Included / Excluded */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                  <h3 className="font-extrabold text-[#17243B] mb-3">Included Services</h3>
                  <ul className="space-y-2">
                    {currentPackage.included.map((inc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-[#43B982] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                  <h3 className="font-extrabold text-[#17243B] mb-3">Excluded Services</h3>
                  <ul className="space-y-2">
                    {currentPackage.excluded.map((exc, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600">
                        <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Discover More Favorite Places */}
              <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
                <div className="flex items-end justify-between mb-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#43B982]">Keep Exploring</p>
                    <h3 className="text-lg font-extrabold text-[#17243B]">Discover More Favorite Places</h3>
                  </div>
                  <button
                    onClick={() => setActiveView('destinations')}
                    className="text-xs font-bold text-[#2456A4] hover:underline"
                  >
                    View all
                  </button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {recommendedDestinations.map((dest) => (
                    <div
                      key={dest.slug}
                      className="group bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:shadow-md transition-all"
                    >
                      <div className="relative h-28 md:h-32 overflow-hidden">
                        <button
                          onClick={() => openDestination(dest.slug)}
                          className="block w-full h-full"
                          aria-label={`Explore ${dest.name}`}
                        >
                          <img
                            src={dest.heroImage}
                            alt={dest.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                        <button
                          onClick={() => toggleFavorite(dest.slug)}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow"
                          aria-label={favorites.includes(dest.slug) ? `Remove ${dest.name} from favorites` : `Add ${dest.name} to favorites`}
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              favorites.includes(dest.slug)
                                ? 'fill-rose-500 text-rose-500'
                                : 'text-[#17243B]'
                            }`}
                          />
                        </button>
                      </div>
                      <button onClick={() => openDestination(dest.slug)} className="w-full p-3 text-left">
                        <div className="font-extrabold text-sm text-[#17243B] truncate">{dest.name}</div>
                        <div className="text-[11px] text-slate-500 mt-0.5 truncate">{dest.country}</div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => startBooking(currentPackage.destinationName, currentPackage.title)}
                className="w-full py-4 rounded-xl bg-[#43B982] hover:bg-[#36a170] text-white font-bold text-base shadow-lg shadow-[#43B982]/25 transition active:scale-[0.99]"
              >
                Book This Package
              </button>
            </div>
          </div>
        )}

        {/* --------------------------------------------------------------- */}
        {/* 6. 3-STEP MOBILE BOOKING FORM                                   */}
        {/* --------------------------------------------------------------- */}
        {activeView === 'booking' && (
          <div className="max-w-xl mx-auto px-4 pt-5 md:pt-8 animate-fade-up">
            <div className="flex items-center gap-3 mb-5">
              <button
                onClick={() => (bookingStep > 1 ? setBookingStep(bookingStep - 1) : setActiveView('home'))}
                className="p-2 -ml-2 rounded-full hover:bg-slate-200/60"
              >
                <ChevronLeft className="w-5 h-5 text-[#17243B]" />
              </button>
              <h1 className="text-xl md:text-2xl font-extrabold text-[#17243B]">
                {bookingStep === 3 ? 'WhatsApp Preview' : 'Book Your Trip'}
              </h1>
            </div>

            {/* 3-Step Indicator */}
            <div className="flex items-center justify-between mb-6 px-2">
              {[
                { step: 1, label: 'Details' },
                { step: 2, label: 'Review' },
                { step: 3, label: 'WhatsApp' },
              ].map((s, idx) => (
                <React.Fragment key={s.step}>
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center transition ${
                        bookingStep >= s.step
                          ? 'bg-[#173B82] text-white'
                          : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {s.step}
                    </div>
                    <span
                      className={`text-xs font-bold ${
                        bookingStep >= s.step ? 'text-[#17243B]' : 'text-slate-400'
                      }`}
                    >
                      {s.label}
                    </span>
                  </div>
                  {idx < 2 && <div className="flex-1 h-0.5 mx-2 bg-slate-200" />}
                </React.Fragment>
              ))}
            </div>

            {/* STEP 1: DETAILS FORM */}
            {bookingStep === 1 && (
              <form
                onSubmit={handleContinueToReview}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-[#17243B] mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={bookingForm.fullName}
                    onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                  />
                  {bookingErrors.fullName && <p className="text-[11px] text-rose-500 mt-1">{bookingErrors.fullName}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17243B] mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={bookingForm.phone}
                    onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                    placeholder="Enter your phone number"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                  />
                  {bookingErrors.phone && <p className="text-[11px] text-rose-500 mt-1">{bookingErrors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17243B] mb-1.5">Destination</label>
                  <select
                    value={bookingForm.destination}
                    onChange={(e) => setBookingForm({ ...bookingForm, destination: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>{d.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17243B] mb-1.5">Travel Package</label>
                  <select
                    value={bookingForm.travelPackage}
                    onChange={(e) => setBookingForm({ ...bookingForm, travelPackage: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                  >
                    {PACKAGES.map((p) => (
                      <option key={p.id} value={p.title}>{p.title}</option>
                    ))}
                    <option value="Custom Flight & Hotel">Custom Flight & Hotel</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#17243B] mb-1.5">Departure Date</label>
                    <input
                      type="date"
                      value={bookingForm.departureDate}
                      onChange={(e) => setBookingForm({ ...bookingForm, departureDate: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                    />
                    {bookingErrors.departureDate && <p className="text-[11px] text-rose-500 mt-1">{bookingErrors.departureDate}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17243B] mb-1.5">Return Date</label>
                    <input
                      type="date"
                      value={bookingForm.returnDate}
                      onChange={(e) => setBookingForm({ ...bookingForm, returnDate: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#17243B] mb-1.5">Travelers</label>
                    <select
                      value={bookingForm.travelers}
                      onChange={(e) => setBookingForm({ ...bookingForm, travelers: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl bg-white"
                    >
                      <option>1 Traveler</option>
                      <option>2 Adults</option>
                      <option>3 Travelers</option>
                      <option>4+ Family / Group</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#17243B] mb-1.5">Travel Type</label>
                    <select
                      value={bookingForm.travelType}
                      onChange={(e) => setBookingForm({ ...bookingForm, travelType: e.target.value })}
                      className="w-full px-3 py-2.5 text-xs sm:text-sm border border-slate-200 rounded-xl bg-white"
                    >
                      <option>Round Trip</option>
                      <option>One Way</option>
                      <option>Hajj & Umrah</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#17243B] mb-1.5">Additional Notes</label>
                  <textarea
                    rows={3}
                    value={bookingForm.notes}
                    onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                    placeholder="Any special requests or hotel preferences..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#173B82]/20"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#43B982] hover:bg-[#36a170] text-white font-bold text-sm shadow-md transition"
                >
                  Continue to Review
                </button>
              </form>
            )}

            {/* STEP 2: REVIEW SUMMARY */}
            {bookingStep === 2 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-4">
                <h2 className="font-extrabold text-base text-[#17243B]">Review Booking Details</h2>
                <div className="divide-y divide-slate-100 text-sm">
                  {[
                    ['Full Name', bookingForm.fullName],
                    ['Phone Number', bookingForm.phone],
                    ['Destination', bookingForm.destination],
                    ['Travel Package', bookingForm.travelPackage],
                    ['Departure Date', bookingForm.departureDate],
                    ['Return Date', bookingForm.returnDate || 'Flexible'],
                    ['Travelers', bookingForm.travelers],
                    ['Travel Type', bookingForm.travelType],
                  ].map(([k, v]) => (
                    <div key={k} className="py-2.5 flex justify-between gap-4">
                      <span className="text-slate-500">{k}</span>
                      <span className="font-bold text-[#17243B] text-right">{v}</span>
                    </div>
                  ))}
                  {bookingForm.notes && (
                    <div className="py-2.5">
                      <span className="text-slate-500 block mb-1">Additional Notes</span>
                      <p className="font-medium text-[#17243B] text-xs bg-slate-50 p-2.5 rounded-xl">
                        {bookingForm.notes}
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => setBookingStep(1)}
                    className="flex-1 py-3 rounded-xl border border-slate-200 font-bold text-sm text-[#17243B]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => setBookingStep(3)}
                    className="flex-1 py-3 rounded-xl bg-[#43B982] hover:bg-[#36a170] text-white font-bold text-sm shadow"
                  >
                    Confirm & Continue
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: WHATSAPP PREVIEW */}
            {bookingStep === 3 && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 space-y-5">
                {/* Realistic WhatsApp Bubble */}
                <div className="bg-[#E7F8E8] border border-[#cdeccf] rounded-2xl rounded-tl-sm p-4 shadow-sm">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#17243B] leading-relaxed">
                    {whatsappMessage}
                  </pre>
                  <div className="text-right text-[10px] text-slate-500 mt-1.5">Just now ✓✓</div>
                </div>

                <div className="text-center space-y-3">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Click the button below to open WhatsApp with your details pre-filled.{' '}
                    <strong className="text-[#17243B]">
                      Please press Send inside WhatsApp to submit your booking request.
                    </strong>
                  </p>
                  <button
                    onClick={() => openWhatsAppLink()}
                    className="w-full py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-white font-bold text-sm shadow-lg flex items-center justify-center gap-2 transition active:scale-[0.98]"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Send via WhatsApp
                  </button>
                  <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Your information is sent directly to our official WhatsApp.</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* ================================================================= */}
      {/* FULL-SCREEN LIGHTBOX MODAL FOR GALLERY                            */}
      {/* ================================================================= */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-4"
          onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX === null) return;
            const deltaX = e.changedTouches[0].clientX - touchStartX;
            if (deltaX > 50) {
              setLightboxIndex(
                (lightboxIndex - 1 + currentDest.gallery.length) % currentDest.gallery.length
              );
            } else if (deltaX < -50) {
              setLightboxIndex((lightboxIndex + 1) % currentDest.gallery.length);
            }
            setTouchStartX(null);
          }}
        >
          <button
            onClick={() => setLightboxIndex(null)}
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative max-w-4xl w-full flex items-center justify-center">
            <button
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + currentDest.gallery.length) % currentDest.gallery.length
                )
              }
              className="absolute left-2 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <img
              src={currentDest.gallery[lightboxIndex].url}
              alt={currentDest.gallery[lightboxIndex].title}
              className="max-h-[75vh] w-auto rounded-xl object-contain"
            />

            <button
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % currentDest.gallery.length)
              }
              className="absolute right-2 w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center hover:bg-white/30"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          <div className="text-center text-white mt-4">
            <p className="font-bold text-sm">{currentDest.gallery[lightboxIndex].title}</p>
            <p className="text-xs text-white/70 mt-0.5">
              {lightboxIndex + 1} / {currentDest.gallery.length}
            </p>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* SLIDE-OVER MENU DRAWER (About Us, Contact, Quick Links)           */}
      {/* ================================================================= */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40 backdrop-blur-[2px]" onClick={() => setMenuOpen(false)} />
          <div className="relative w-80 max-w-[85vw] bg-white h-full shadow-2xl p-6 flex flex-col justify-between z-10 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-slate-100">
                <AlnoorLogo compact />
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-100"
                >
                  <X className="w-5 h-5 text-slate-600" />
                </button>
              </div>

              <div className="mt-5 space-y-1">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
                  Quick Links
                </div>
                {[
                  { label: 'Home', action: () => setActiveView('home') },
                  { label: 'Explore Destinations', action: () => setActiveView('destinations') },
                  { label: 'Travel Packages', action: () => { setPackageFilter('All Packages'); setActiveView('packages'); } },
                  { label: 'Hajj & Umrah', action: () => { setPackageFilter('Hajj & Umrah'); setActiveView('packages'); } },
                  { label: 'Book a Trip', action: () => startBooking('Dubai', 'Dubai Holiday Package') },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.action();
                      setMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-[#17243B] hover:bg-slate-50"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                  About Us
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  ALNOOR AIR TRAVEL provides reliable flight bookings, curated international holidays,
                  and trusted Hajj & Umrah services with 24/7 customer support.
                </p>
              </div>

              <div className="mt-5 space-y-2.5 text-xs text-slate-600">
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#43B982]" />
                  <span>+252 63 123 4567</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#173B82]" />
                  <span>info@alnoorairtravel.com</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setMenuOpen(false);
                openWhatsAppLink('Hello ALNOOR AIR TRAVEL! I would like to speak with an agent.');
              }}
              className="mt-6 w-full py-3 rounded-xl bg-[#43B982] text-white font-bold text-sm flex items-center justify-center gap-2 shadow"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </button>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* FIXED 5-ITEM MOBILE BOTTOM NAVIGATION (< 768px)                   */}
      {/* ================================================================= */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <div className="grid grid-cols-5 h-[68px] items-center">
          {[
            { id: 'home', label: 'Home', icon: Home, onClick: () => setActiveView('home') },
            { id: 'destinations', label: 'Destinations', icon: MapIcon, onClick: () => setActiveView('destinations') },
            {
              id: 'packages',
              label: 'Packages',
              icon: Briefcase,
              onClick: () => {
                setPackageFilter('All Packages');
                setActiveView('packages');
              },
            },
            {
              id: 'hajj',
              label: 'Hajj & Umrah',
              icon: Landmark,
              onClick: () => {
                setPackageFilter('Hajj & Umrah');
                setActiveView('packages');
              },
            },
            { id: 'menu', label: 'Menu', icon: Menu, onClick: () => setMenuOpen(true) },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = item.id !== 'menu' && activeNavTab === item.id;
            return (
              <button
                key={item.id}
                onClick={item.onClick}
                className="flex flex-col items-center justify-center gap-1 h-full active:scale-95 transition"
              >
                <Icon
                  className={`w-5 h-5 transition-colors ${
                    isActive ? 'text-[#173B82] stroke-[2.4]' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`text-[10px] font-bold leading-none ${
                    isActive ? 'text-[#173B82]' : 'text-slate-500'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Subtle Toast Notification */}
      {toast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#17243B] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}