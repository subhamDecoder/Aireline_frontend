import axios from 'axios';

export default axios.create({
    baseURL: 'https://airlinefullstackwebservice-5.onrender.com/api',
    headers: {
        'Content-Type': 'application/json',
    },
});
