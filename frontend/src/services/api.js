import axios from 'axios';

// API কল করার বেস ইউআরএল সেট করা
const API = axios.create({
    // লোকাল সার্ভারে টেস্ট করার জন্য এটি ব্যবহার হবে। 
    // পরে Render.com এ ব্যাকএন্ড হোস্ট করার পর এখানকার লিংকটি পরিবর্তন করে Render এর লিংক দিতে হবে।
    baseURL: 'http://localhost:5000/api', 
});

// প্রতিটি রিকোয়েস্টের আগে ইউজারের লগইন টোকেন চেক করে যুক্ত করা
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const { token } = JSON.parse(userInfo);
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;
