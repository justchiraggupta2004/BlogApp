// import { Button, Spinner } from 'flowbite-react';
// import React, { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router-dom';
// import useDocumentTitle from '../customHooks/UseDocumentTitle';

// export default function PostPage() {
//   const { postSlug } = useParams();
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(false);
//   const [post, setPost] = useState(null);

//   useEffect(() => {
//     const fetchPost = async () => {
//       try {
//         setLoading(true);
//         setError(false);
//         const res = await fetch(`/api/template/gettemplate?slug=${postSlug}`);
//         const data = await res.json();
//         if (!res.ok) {
//           setError(true);
//           setLoading(false);
//           return;
//         } else {
//           console.log(data.templates[0]);
//           setPost(data.templates[0]);
//           setError(false);
//           setLoading(false);
//         }
//       } catch (error) {
//         setError(true);
//         setLoading(false);
//       }
//     };
//     fetchPost();
//   }, [postSlug]);

//   const copyToClipboard = (code) => {
//     const formattedCode = code.replace(/\\n/g, '\n');
//     navigator.clipboard.writeText(formattedCode)
//   };


//   useDocumentTitle(`${postSlug && postSlug} - YetAnotherWeBLOG`);

//   useEffect(() => {
//     // Attach event listeners to buttons after the content is rendered
//     const buttons = document.querySelectorAll(".copy-code-btn");
//     buttons.forEach((button) => {
//       button.addEventListener("click", (e) => {
//         const codeContent = e.target.getAttribute("data-code");
//         copyToClipboard(codeContent);
//       });
//     });

//     // Cleanup event listeners when component is unmounted

//     return () => {
//       buttons.forEach((button) => {
//         button.removeEventListener("click", () => {});
//       });
//     };
//   }, [post]);
//   if (loading)
//     return (
//       <div className="flex justify-center items-center min-h-screen">
//         <Spinner size="xl" />
//       </div>
//     );

//   return (
//     <div>
//       <div
//         className="p-4 max-w-4xl mx-auto post-content"
//         dangerouslySetInnerHTML={{
//           __html: post && post.content,
//         }}
//       />
//       <div className='flex flex-col p-4 max-w-4xl mx-auto post-content'>
//       <p className=" italic font-semibold">Contributer:</p>
//       <div>
//         <span><Link to={`/profile/kalpitsancheti5023`}>kalpitsancheti5023</Link></span>
//       </div>
//       </div>
//     </div>
//   );
// }
import { Button, Spinner } from "flowbite-react";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { MdContentCopy } from 'react-icons/md';
import AceEditor from "react-ace";
import useDocumentTitle from "../customHooks/UseDocumentTitle";
import { motion, useScroll } from "motion/react"
// Import Ace configurations
import "ace-builds/src-noconflict/mode-c_cpp"; // Adjust the mode as needed
import "ace-builds/src-noconflict/mode-javascript"; // Adjust the mode as needed
// import "ace-builds/src-noconflict/mode-c_cpp_highlight_rules"; // Adjust the mode as needed
import "ace-builds/src-noconflict/theme-monokai"; // Change theme if necessary
import "ace-builds/src-noconflict/ext-language_tools";

export default function PostPage() {
  const { postSlug } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [post, setPost] = useState(null);
  // const [code, setCode] = useState(""); // State for storing code string
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        setError(false);
        const res = await fetch(`/api/template/gettemplate?slug=${postSlug}`);
        const data = await res.json();

        if (!res.ok) {
          setError(true);
          setLoading(false);
          return;
        } else {
          console.log(data.templates[0]);
          setPost(data.templates[0]);
          // setCode(data.templates[0].code || ""); // Store code in state
          setError(false);
          setLoading(false);
        }
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };
    fetchPost();
  }, [postSlug]);

  const copyToClipboard = (code) => {
    navigator.clipboard.writeText(code);
  };

  useDocumentTitle(`${postSlug && postSlug} - YetAnotherWeBLOG`);

  if (loading)
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Spinner size="xl" />
      </div>
    );

  return (
    <>
      <motion.div
        id="scroll-indicator"
        style={{
          scaleX: scrollYProgress,
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 8,
          originX: 0,
          backgroundColor: "#FFCA28",
          zIndex: 50, 
        }}
      />
      <div className="p-4 max-w-4xl mx-auto">
        <h1 className="font-bold text-2xl p-4">{post && post.title}</h1>

        {/* Ace Editor Container (Relative for Sticky Button) */}
        <div className="relative">
          {/* Floating Copy Button (Sticky over Ace Editor) */}
          <Button
            className="absolute top-2 right-5 !bg-amber-400 text-black z-10 rounded-full h-10 w-10"
            onClick={() => copyToClipboard(post && post.content)}
          >
            <MdContentCopy />
          </Button>

          {/* Scrollable Ace Editor */}
          <div className="overflow-y-auto  border rounded-md">
            <AceEditor
              mode="c_cpp" // C++ syntax
              theme="monokai"
              name="code-editor"
              value={post && post.content} // Set fetched code as value
              editorProps={{ $blockScrolling: true }}
              fontSize={14}
              showPrintMargin={false}
              showGutter={true}
              highlightActiveLine={true}
              width="100%"
              minLines={10} // Minimum height for better scrolling
              maxLines={Infinity} // Auto-adjust height based on content
              className="overflow-auto"
              setOptions={{
                enableBasicAutocompletion: true,
                enableLiveAutocompletion: true,
                enableSnippets: true,
                showLineNumbers: true,
                tabSize: 4,
                readOnly: true,
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col p-4 max-w-4xl mx-auto post-content">
        <p className="italic font-semibold">Contributor:</p>
        <div>
          <span>
            <Link to={`/profile/kalpitsancheti5023`}>kalpitsancheti5023</Link>
          </span>
        </div>
      </div>


    </>
  );
}

