import { Button, Spinner } from 'flowbite-react';
import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useScroll } from "motion/react"
// import CallToAction from '../components/CallToAction';
import CommentSection from '../components/CommentSection';
// import CallToAction from '../components/CallToAction';
import PostCard from '../components/PostCardT';
import { FaShare, FaThumbsUp } from 'react-icons/fa'
import { useSelector } from 'react-redux';
import useDocumentTitle from '../customHooks/UseDocumentTitle';
// '/gettemplate/:templateSlug'
export default function PostPage() {
  const { postSlug } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [post, setPost] = useState(null);
  const [recentPosts, setRecentPosts] = useState(null);
  const [writer, setWriter] = useState();
  const [cfData, setCfData] = useState({});
  const { currentUser } = useSelector((state) => state.user);

  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        setError(false);
        const res = await fetch(`/api/post/getposts?slug=${postSlug}`);
        const data = await res.json();
        if (!res.ok) {
          setError(true);
          setLoading(false);
          return;
        }
        else {
          setPost(data.posts[0]);
          setError(false);
          setLoading(false);
        }
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    }
    fetchPost();
  }, [postSlug]);

  // console.log(post);

  useEffect(() => {
    const fetchWriter = async () => {
      try {
        const writerRes = await fetch(`/api/user/${post.userId}`);
        const data = await writerRes.json();
        if (!writerRes.ok) {
          setError(true);
          setLoading(false);
          return;
        } else {
          setWriter(data);
          setError(false);
          setLoading(false);
        }
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    }
    fetchWriter();
  }, [post]);

  useEffect(() => {
    try {
      const fetchRecentPosts = async () => {
        const res = await fetch(`/api/post/getposts?limit=3`);
        const data = await res.json();
        if (res.ok) {
          setRecentPosts(data.posts);
        }
      };
      fetchRecentPosts();
    } catch (error) {
      console.log(error.message);
    }
  }, []);

  useEffect(() => {
    const getCfData = async () => {
      const res = await fetch(`/api/user/cfprofile/${writer.cf}`);
      const data = await res.json();
      if (data.status === 'ok') {
        setCfData(data);
      }
    }
    getCfData();
  }, [writer]);

  const handleLike = async () => {
    try {
      if (!currentUser) {
        navigate('/sign-in');
        return;
      }
      const res = await fetch(`/api/post/likePost/${post._id}`,
        {
          method: 'PUT',
        }
      );
      if (res.ok) {
        const data = await res.json();
        setPost(
          {
            ...post,
            likes: data.likes,
            numberOfLikes: data.numberOfLikes,
          }
        )
      }
    } catch (error) {
      setError(error);
    }
  }

  useDocumentTitle(`${post && post.title} - YetAnotherWeBLOG`);
  if (loading) return (
    <div className='flex justify-center items-center min-h-screen'>
      <Spinner size='xl' />
    </div>
  );
  // if(writer) console.log( writer.username);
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
      <main className='p-3 flex flex-col max-w-6xl mx-auto min-h-screen'>
        <h1 className='text-3xl mt-10 p-3 text-center font-serif max-w-2xl mx-auto lg:text-4xl'>{post && post.title}</h1>
        <Link to={`/search?category=${post && post.category}`} className='self-center mt-5'>
          <Button color='gray' pill size='xs'>{post && post.category}</Button>
        </Link>
        <img src={post && post.image} alt={post && post.title} className='mt-10 p-3 max-h-[400px] w-full object-cover' />
        <div className="flex justify-between p-3 border-b border-slate-500 mx-auto w-full max-w-2xl text-xs">
          <span>{post && new Date(post.createdAt).toLocaleDateString()}</span>
          <div className='flex flex-col'>
            {writer && (<span className='italic font-semibold text-md'>By <Link to={`/profile/${writer.username}`}><span style={cfData ? { color: cfData.color } : { color: 'gray' }}>{writer.username}</span></Link></span>)}
            <span className='italic'>{post && (post.content.length / 1000).toFixed(0)} mins read</span>
          </div>
          {/* <span className='italic'>{post && (post.username)}Written by Dhananjay Singh</span> */}
        </div>
        <div className='p-3 max-w-2xl mx-auto w-full post-content' dangerouslySetInnerHTML={{ __html: post && post.content }}>
        </div>
        <div className='border-b border-t h-8 mx-auto w-full max-w-2xl'>
          <div className='flex justify-end gap-2 mx-4'>
            <button type='button' className={`text-gray-400 hover:text-blue-500 
                    ${currentUser && post && post.likes.includes(currentUser._id) && '!text-blue-500'}
          `} onClick={handleLike}>
              <FaThumbsUp className='text-sm' />
            </button>
            <p className='text-gray-500'>
              {
                ((post && post.numberOfLikes > 0) ? post.numberOfLikes : 0)
              }
            </p>
            {/* <button type='button' className={`text-gray-400 hover:text-green-500 mx-4`}>
          <FaShare  className='text-sm'/>
        </button> */}

          </div>
        </div>
        {/* <div className='max-w-4xl mx-auto w-full'>
            <CallToAction/>
        </div> */}
        <CommentSection postId={post && post._id} />
        <div className='flex flex-col justify-center items-center mb-5'>
          <h1 className='text-xl mt-5'>Recent articles</h1>
          <div className='flex flex-wrap gap-5 mt-5 justify-center'>
            {recentPosts &&
              recentPosts.map((post) => <PostCard key={post._id} post={post} />)}
          </div>
        </div>
      </main>
    </>
  )
}
