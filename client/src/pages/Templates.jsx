import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import PostCardT from '../components/PostCardT';
import { Button, Select, TextInput } from 'flowbite-react';
import { useLocation, useNavigate } from 'react-router-dom';
import useDocumentTitle from '../customHooks/UseDocumentTitle';
export default function Templates() {
  // const [posts, setPosts] = useState([]);

  const [sidebarData, setSidebarData] = useState({
    searchTerm: '',
    order: 'desc',
    category: 'uncategorized',
  });

  // console.log(sidebarData);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  const navigate = useNavigate();

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get('searchTerm');
    const sortFromUrl = urlParams.get('order');
    const categoryFromUrl = urlParams.get('category');
    if (searchTermFromUrl || sortFromUrl || categoryFromUrl) {
      setSidebarData({
        ...sidebarData,
        searchTerm: searchTermFromUrl,
        order: sortFromUrl,
        category: categoryFromUrl,
      });
    }

    const fetchPosts = async () => {
      setLoading(true);
      const searchQuery = urlParams.toString();
      const res = await fetch(`/api/template/gettemplate?${searchQuery}`);
      if (!res.ok) {
        setLoading(false);
        return;
      }
      if (res.ok) {
        const data = await res.json();
        setPosts(data.templates);
        setLoading(false);
      }
    };
    fetchPosts();
  }, [location.search]);

  const handleChange = (e) => {
    if (e.target.id === 'searchTerm') {
      setSidebarData({ ...sidebarData, searchTerm: e.target.value });
    }
    if (e.target.id === 'order') {
      const order = e.target.value || 'desc';
      setSidebarData({ ...sidebarData, order });
    }
    if (e.target.id === 'category') {
      const category = e.target.value || 'uncategorized';
      setSidebarData({ ...sidebarData, category });
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(location.search);
    urlParams.set('searchTerm', sidebarData.searchTerm);
    urlParams.set('order', sidebarData.order);
    urlParams.set('category', sidebarData.category || 'uncategorized');
    const searchQuery = urlParams.toString();
    navigate(`/templates?${searchQuery}`);
  };
  useDocumentTitle(`Templates - YetAnotherWeBLOG`);
  return (
    <div className='max-w-7xl mx-auto flex flex-col gap-8 py-7 min-h-screen'>
      <div className='p-7 border-1 border-gray-300 '>
        <form className='flex flex-col gap-8 md:flex-row justify-center' onSubmit={handleSubmit}>
          <div className='flex   items-center gap-2'>
            <label className='whitespace-nowrap font-semibold'>
              Search Term:
            </label>
            <TextInput
              placeholder='Search...'
              id='searchTerm'
              type='text'
              value={sidebarData.searchTerm}
              onChange={handleChange}
            />
          </div>
          <div className='flex items-center gap-2'>
            <label className='font-semibold'>Sort:</label>
            <Select onChange={handleChange} value={sidebarData.order} id='order'>
              <option value='desc'>Latest</option>
              <option value='asc'>Oldest</option>
            </Select>
          </div>
          <div className='flex items-center gap-2'>
            <label className='font-semibold'>Category:</label>
            <Select
              onChange={handleChange}
              value={sidebarData.category}
              id='category'
            >
              <option value='uncategorized'>Uncategorized</option>
              <option value='Union Find'>Union Find</option>
              <option value='Range Query'>Range Query</option>
              <option value='Rolling Hash'>Rolling Hash</option>
              <option value='Searching'>Searching</option>
              <option value='Trie'>Trie</option>
              <option value='Binary Lifting'>Binary Lifting</option>
              <option value='Number Theory'>Number Theory</option>
            </Select>
          </div>
          <Button type='submit' className='bg-amber-400 text-black dark:bg-amber-400 dark:text-black'>
            Apply Filters
          </Button>
        </form>
      </div>

      <div className='max-w-7xl mx-auto p-3 flex flex-col gap-8 py-7'>
        {posts && posts.length > 0 && (
          <div className='flex flex-col gap-6'>
            <div className='flex flex-wrap gap-4'>
              {!loading && posts.length === 0 && (
                <p className='text-xl text-gray-500'>No posts found.</p>
              )}
              {loading && <p className='text-xl text-gray-500'>Loading...</p>}
              {posts.length === 0 && (<p>No such Template found</p>)}
              {!loading && posts &&posts.map((post) => (
                <PostCardT key={post._id} post={post} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}