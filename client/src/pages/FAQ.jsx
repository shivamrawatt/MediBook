// // src/components/FAQPage.js
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';

// const FAQPage = () => {
//   const [faqs, setFaqs] = useState([]);

//   useEffect(() => {
//     const fetchFAQs = async () => {
//       try {
//         const response = await axios.get('/api/faqs');
//         setFaqs(response.data.data);
//       } catch (err) {
//         console.error('Error fetching FAQs:', err);
//       }
//     };
//     fetchFAQs();
//   }, []);

//   return (
//     <div>
//       <h1>Frequently Asked Questions</h1>
//       {faqs.map(faq => (
//         <div key={faq._id}>
//           <h3>{faq.question}</h3>
//           <p>{faq.answer}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default FAQPage;
