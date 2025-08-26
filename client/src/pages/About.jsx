import React from "react";
// import Markdown from "react-markdown";
// import remarkGfm from "remark-gfm"; // For GitHub-flavored Markdown (optional)
// import './common.css'
// import DashboardSidebar from '../components/DashboardSidebar'
import useDocumentTitle from '../customHooks/UseDocumentTitle';
const markdownContent = `
# Binary Search Template

## Lowest/ Minimum/ First_True

If you want to find the lowest x satisfying f(x):

\`\`\`cpp
int l = lowest_possible_value - 1, r = highest_possible_value, m;
while (r - l > 1) {
    m = l + (r - l) / 2;

    if (f(m))
        r = m;
    else 
        l = m;
}
return r;
\`\`\`

## Highest/ Maximum/ Last_True

If you want to find the highest x satisfying g(x):

\`\`\`cpp
int l = lowest_possible_value, r = highest_possible_value + 1, m;
while (r - l > 1) {
    m = l + (r - l) / 2;
    if (g(m))
        l = m;
    else 
        r = m;
}
return l;
\`\`\`

## Lower Bound and Upper Bound

\`\`\`cpp
class Solution {
public:
    int lowerBound(vector<int>& nums, int target) {
        int l = 0, r = nums.size() - 1, ans = -1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) {
                ans = m;
                r = m - 1;
            } else if (nums[m] > target) {
                r = m - 1;
            } else {
                l = m + 1;
            }
        }
        return ans;
    }

    int upperBound(vector<int>& nums, int target) {
        int l = 0, r = nums.size() - 1, ans = -1;
        while (l <= r) {
            int m = l + (r - l) / 2;
            if (nums[m] == target) {
                ans = m;
                l = m + 1;
            } else if (nums[m] < target) {
                l = m + 1;
            } else {
                r = m - 1;
            }
        }
        return ans;
    }

    vector<int> searchRange(vector<int>& nums, int target) {
        int lb = lowerBound(nums, target);
        int ub = upperBound(nums, target);
        return {lb, ub};
    }
};
\`\`\`

---

Practice question: [Minimize Max Distance to Gas Station](https://www.naukri.com/code360/problems/minimise-max-distance_7541449)
## Common Mistakes

### Infinite Loop

- The reason for an infinite loop is when \`r\` is one more than \`l\` and \`f(l)\` evaluates to true. \`m\` will be defined as 

\`\`\`math
\lfloor \frac {l + r} 2 \rfloor = l
\`\`\`

and will thus evaluate to true, which means that \`l\` and \`r\` have not changed in the loop. By adding \`1\` to the expression:

\`\`\`math
\lfloor \frac {l + r + 1} 2 \rfloor
\`\`\`

will instead evaluate to \`r\` which will break the loop.

\`\`\`cpp
int find_max_true(int l, int r, function<bool(int)> f) {
    while (l < r) {
        int m = (l + r + 1) / 2;  // change (l + r) / 2
        if (f(m)) {
            l = m;
        } else {
            r = m - 1;
        }
    }
    return l;
}
\`\`\`

---

Best to store the answer and update \`l = m + 1\` and \`r = m - 1\` as shown in the lower and upper bound implementation.
![test image](../assets/cat.jpg)
![test image](https://i.pinimg.com/originals/e7/62/14/e76214d0fe4fcb8fedfe274d4a2537c3.jpg)
`;

// export default function About() {
//     useDocumentTitle('Resources - YetAnotherWeBLOG');
//   return (
//     <div className='min-h-screen' style={{ padding: "16px", maxWidth: "800px", margin: "0 auto" }}>
//       <span className="flex justify-center p-4"><h1 className="font-bold text-3xl font-mono underline">Resources</h1></span>
      
//     </div>
//     // </div>
//   );
// }

// export default function About() {
//   useDocumentTitle('Resources - YetAnotherWeBLOG');
  
//   return (
//     <div className='min-h-screen' style={{ padding: "16px", maxWidth: "800px", margin: "0 auto" }}>
//       <span className="flex justify-center p-4">
//         <h1 className="font-bold text-3xl font-mono underline">Tech Placement Resources</h1>
//       </span>
      
//       <div className="mt-8 px-4">
//         <p className="text-lg text-gray-700 mb-8 text-center">
//           A curated collection of high-quality resources for tech placement preparation. 
//           Each section includes video tutorials, documentation, and practice platforms.
//         </p>
        
//         <div className="overflow-x-auto">
//           <table className="w-full border-collapse border border-gray-300 bg-white shadow-lg rounded-lg">
//             <thead>
//               <tr className="bg-gray-100">
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
//                   Subject / Technology
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
//                   Video Tutorial
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
//                   Documentation / Blog
//                 </th>
//                 <th className="border border-gray-300 px-4 py-3 text-left font-semibold text-gray-800">
//                   Practice Website
//                 </th>
//               </tr>
//             </thead>
//             <tbody>
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   Competitive Programming
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=xAeiXy8-9Y8" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Competitive Programming for Beginners – freeCodeCamp (4h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://cp-algorithms.com/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     CP-Algorithms online handbook
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://codeforces.com/problemset" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Codeforces problemset & contests
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   System Design
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=UzLMhqg3_Wc" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     System Design Concepts – freeCodeCamp (≈1h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.geeksforgeeks.org/system-design-tutorial/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     GeeksforGeeks System Design Tutorial
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://codemia.io/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Codemia.io – system design drills
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   DBMS
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=HXV3zeQKqGY" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Complete DBMS – CodeHelp (11h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.geeksforgeeks.org/dbms/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     GeeksforGeeks DBMS Tutorial
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="http://sqlfiddle.com/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     SQLFiddle online playground
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   OOPS
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=Ej_02ICOIgs" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     OOP with Python – freeCodeCamp (2h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     MDN OOP primer
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.w3resource.com/python-exercises/oop/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     W3Resource Python OOP exercises
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   Operating Systems (OS)
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=bkSWJJZNgf8" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Complete OS – Love Babbar (16h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.geeksforgeeks.org/operating-systems/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     GeeksforGeeks OS tutorial
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.sanfoundry.com/operating-system-questions-answers/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Sanfoundry OS tests & quizzes
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   Computer Networks (CN)
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=qiQR5rTSshw" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Computer Networking – freeCodeCamp (4h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.scaler.com/topics/computer-network/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Scaler Computer Network tutorial
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.khanacademy.org/computing/computers-and-internet" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Khan Academy CN practice
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   MySQL / SQL
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=HXV3zeQKqGY" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     MySQL Full Course – freeCodeCamp (3h)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://dev.mysql.com/doc/refman/8.4/en/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Official MySQL 8.4 Reference Manual
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.w3schools.com/mysql/mysql_exercises.asp" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     W3Schools MySQL exercises
//                   </a>
//                 </td>
//               </tr>
              
//               <tr className="hover:bg-gray-50">
//                 <td className="border border-gray-300 px-4 py-3 font-medium text-blue-700">
//                   General Project Guide
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.youtube.com/watch?v=JwSS70SZdyM" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Build ML Web App – Dataquest (37min)
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://github.com/practical-tutorials/project-based-learning" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     GitHub Project-Based Learning
//                   </a>
//                 </td>
//                 <td className="border border-gray-300 px-4 py-3">
//                   <a 
//                     href="https://www.kaggle.com/" 
//                     target="_blank" 
//                     rel="noopener noreferrer"
//                     className="text-blue-600 hover:text-blue-800 underline"
//                   >
//                     Kaggle – ML datasets & notebooks
//                   </a>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
        
//         <div className="mt-12 bg-blue-50 p-6 rounded-lg">
//           <h2 className="text-2xl font-bold text-blue-800 mb-4">How to Use This Page</h2>
//           <ol className="list-decimal list-inside space-y-2 text-gray-700">
//             <li><strong>Start with video</strong> – gain conceptual clarity quickly</li>
//             <li><strong>Read the docs</strong> – deepen theory; note common interview FAQs</li>
//             <li><strong>Code daily on practice sites</strong> – consistency matters more than total hours</li>
//           </ol>
//         </div>
        
//         <div className="mt-8 bg-green-50 p-6 rounded-lg">
//           <h3 className="text-xl font-bold text-green-800 mb-4">Additional Tips</h3>
//           <ul className="list-disc list-inside space-y-2 text-gray-700">
//             <li>Maintain a single "knowledge notebook" for summarizing each topic</li>
//             <li>Simulate interview conditions: set 90-minute mock contests (CP), 45-minute whiteboard sessions (System Design/OOPS)</li>
//             <li>After solving a problem, always write a brief retrospective (what went well, pitfalls, new tricks)</li>
//           </ul>
//           <p className="mt-4 text-center text-green-700 font-semibold">
//             Good luck with your tech placement preparation! 🚀
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }

export default function About() {
  useDocumentTitle('Resources - YetAnotherWeBLOG');

  // Resource data (add/remove/expand as needed)
  const resources = [
    {
      title: "Competitive Programming",
      videos: [
        { label: "Competitive Programming for Beginners", url: "https://www.youtube.com/watch?v=xAeiXy8-9Y8" },
        { label: "Striver’s A2Z DSA Sheet Series", url: "https://www.youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz" },
        { label: "Data Structure and Algorithms - Luv", url: "https://www.youtube.com/playlist?list=PLauivoElc3ggagradg8MfOZreCMmXMmJ-" }
          
      ],
      docs: [
        { label: "CP-Algorithms", url: "https://cp-algorithms.com/" },
        { label: "USACO CP Guide", url: "https://usaco.guide/dashboard/" }
      ],
      practice: [
        { label: "Codeforces", url: "https://codeforces.com/problemset" },
        { label: "AtCoder", url: "https://atcoder.jp/" },
        { label: "LeetCode", url: "https://leetcode.com/problemset/all/" },
        {label: "CSES", url:"https://cses.fi/problemset/"}
      ]
    },
    {
      title: "DBMS",
      videos: [
        { label: "Complete DBMS – CodeHelp", url: "https://www.youtube.com/playlist?list=PLDzeHZWIZsTpukecmA2p5rhHM14bl2dHU" }
      ],
      docs: [
        { label: "GFG DBMS Tutorials", url: "https://www.geeksforgeeks.org/dbms/" }
      ],
      practice: [
        { label: "SQLFiddle", url: "http://sqlfiddle.com/" },
        { label: "LeetCode Database", url: "https://leetcode.com/problemset/database/" }
      ]
    },
    
    {
      title: "Operating Systems (OS)",
      videos: [
        { label: "Complete OS – Love Babbar", url: "https://www.youtube.com/playlist?list=PLDzeHZWIZsTr3nwuTegHLa2qlI81QweYG" }
      ],
      docs: [
        { label: "GFG OS Tutorials", url: "https://www.geeksforgeeks.org/operating-systems/" }
      ],
      practice: [
        { label: "Sanfoundry OS Tests", url: "https://www.sanfoundry.com/operating-system-questions-answers/" }
      ]
    },
    {
      title: "Computer Networks (CN)",
      videos: [
        { label: "Computer Networking – freeCodeCamp", url: "https://www.youtube.com/watch?v=qiQR5rTSshw" }
      ],
      docs: [
        { label: "Scaler CN Tutorials", url: "https://www.scaler.com/topics/computer-network/" }
      ],
      practice: [
        { label: "Khan Academy CN Practice", url: "https://www.khanacademy.org/computing/computers-and-internet" }
      ]
    },
    {
      title: "MySQL / SQL",
      videos: [
        { label: "MySQL Full Course – freeCodeCamp", url: "https://www.youtube.com/watch?v=HXV3zeQKqGY" }
      ],
      docs: [
        { label: "Official MySQL 8.4 Manual", url: "https://dev.mysql.com/doc/refman/8.4/en/" }
      ],
      practice: [
        { label: "W3Schools MySQL Exercises", url: "https://www.w3schools.com/mysql/mysql_exercises.asp" }
      ]
    },
    {
      title: "OOPS",
      videos: [
        { label: "OOP with C++ – freeCodeCamp", url: "https://www.youtube.com/watch?v=wN0x9eZLix4" }
      ],
      docs: [
        { label: "MDN OOP Primer", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object-oriented_programming" }
      ],
      practice: [
        { label: "W3Resource Python OOP Exercises", url: "https://www.w3resource.com/python-exercises/oop/" }
      ]
    },
    {
      title: "System Design",
      videos: [
        { label: "System Design Concepts – freeCodeCamp", url: "https://www.youtube.com/watch?v=UzLMhqg3_Wc" },
        { label: "System Design Primer – Gaurav Sen", url: "https://www.youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX" }
      ],
      docs: [
        { label: "GFG System Design Tutorials", url: "https://www.geeksforgeeks.org/system-design-tutorial/" },
        { label: "System Design Primer (GitHub)", url: "https://github.com/donnemartin/system-design-primer" }
      ],
      practice: [
        { label: "Codemia.io", url: "https://codemia.io/" }
      ]
    },
    {
      title: "General Project Guide (AI/ML/Web/App)",
      videos: [
        { label: "Developer Roadmaps", url: "https://roadmap.sh/" }
      ],
      docs: [
        { label: "Project-Based Learning (GitHub)", url: "https://github.com/practical-tutorials/project-based-learning" }
      ],
      practice: [
        { label: "Kaggle", url: "https://www.kaggle.com/" }
      ]
    }
  ];

  return (
    <div className='min-h-screen' style={{ padding: "16px", maxWidth: "800px", margin: "0 auto" }}>
      <span className="flex justify-center p-4">
        <h1 className="font-bold text-3xl font-mono underline">Resources</h1>
      </span>

      <div className="flex flex-col space-y-8 mt-6">
        {resources.map((section, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-blue-800 mb-2">{section.title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex flex-row md:flex-col">
                <h3 className="font-semibold text-gray-700 mb-1">Tutorials</h3>
                <ul className="list-disc list-inside space-y-1">
                  {section.videos.map((v, i) => (
                    <li key={i}>
                      <a href={v.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{v.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-1">Documentation / Blogs</h3>
                <ul className="list-disc list-inside space-y-1">
                  {section.docs.map((d, i) => (
                    <li key={i}>
                      <a href={d.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{d.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-700 mb-1">Practice Websites</h3>
                <ul className="list-disc list-inside space-y-1">
                  {section.practice.map((p, i) => (
                    <li key={i}>
                      <a href={p.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">{p.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-blue-50 p-6 rounded-lg">
        <h2 className="text-2xl font-bold text-blue-800 mb-4">How to Use This Page</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li><strong>Start with video</strong> – gain conceptual clarity quickly</li>
          <li><strong>Read the docs</strong> – deepen theory; note common interview FAQs</li>
          <li><strong>Code daily on practice sites</strong> – consistency matters more than total hours</li>
        </ol>
      </div>

      <div className="mt-8 bg-green-50 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-green-800 mb-4">Additional Tips</h3>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Maintain a single "knowledge notebook" for summarizing each topic</li>
          <li>Simulate interview conditions: set 90-minute mock contests (CP), 45-minute whiteboard sessions (System Design/OOPS)</li>
          <li>After solving a problem, always write a brief retrospective (what went well, pitfalls, new tricks)</li>
        </ul>
        <p className="mt-4 text-center text-green-700 font-semibold">
          Good luck with your tech placement preparation!
        </p>
      </div>
    </div>
  );
}




// https://www.youtube.com/watch?v=AEmy6FXdzyk
// https://www.youtube.com/watch?v=DXFc8MNUZQM
// https://www.npmjs.com/package/react-markdown
//https://www.npmjs.com/package/react-syntax-highlighter
// what learn
// markdown likh css likh react markdown ka use kar ke render
