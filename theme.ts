import {loadFont} from '@remotion/google-fonts/HindSiliguri';
export const {fontFamily: FONT} = loadFont('normal', {weights: ['400', '600', '700'], subsets: ['bengali', 'latin']});
export const W = 1080, H = 1920, FPS = 30;
export const OUT = '#222222';
export const C = {gold: '#ffd166', red: '#e63946', green: '#2a9d8f', blue: '#3a86ff', pink: '#f48fb1', orange: '#ff8a1f', navy: '#1d2b53', cream: '#fff8e7'};
export const bn = (n: number | string) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[+d]);
// ক্যাপশনে এই শব্দগুলো আলাদা রঙে বোল্ড হবে
export const KEYS = ['নাসির', 'পার্সেল', 'বোনাস', 'পাঁচ হাজার', 'মিথ্যা', 'মিথ্যে', 'বৃষ্টি', 'ঠিকানা', 'শাড়ি', 'গায়ে হলুদ', 'সত্যি', 'ভুল', 'Delivered', 'রিপোর্ট', 'গাবতলী', 'সাভার', 'রাজশাহী', 'আজিজ', 'বাইশটা', 'বাইক', 'ভর্তি', 'চাঁদা', 'বন্ধ', 'মুছে', 'দাওয়াত', 'শিখলাম', 'বারো', 'একুশ', 'সই', 'চাকরি', 'ছোট বোন', 'গোলাপি', 'শফিক', 'সালমা', 'তিশা'];
