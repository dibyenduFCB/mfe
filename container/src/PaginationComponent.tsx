import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';

interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

interface PaginatedResponse {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
}

const POSTS_PER_PAGE = 5;

// Mock API function that simulates fetching posts from a server
const fetchPosts = async (page: number): Promise<PaginatedResponse> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Mock data - in real app this would come from an API
  const allPosts: Post[] = Array.from({ length: 20 }, (_, i) => ({
    id: i + 1,
    userId: Math.floor(i / 5) + 1,
    title: `Post ${i + 1}: Understanding TanStack Query Pagination`,
    body: `This is post ${i + 1}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
  }));

  const start = (page - 1) * POSTS_PER_PAGE;
  const end = start + POSTS_PER_PAGE;

  return {
    posts: allPosts.slice(start, end),
    total: allPosts.length,
    page,
    pageSize: POSTS_PER_PAGE,
  };
};

// Custom hook for pagination
const usePaginatedPosts = (page: number) => {
  return useQuery({
    queryKey: ['posts', 'paginated', page],
    queryFn: () => fetchPosts(page),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
  });
};

const PaginationComponent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const queryClient = useQueryClient();

  // Fetch current page data
  const { data, isLoading, error } = usePaginatedPosts(currentPage);

  // Calculate total pages
  const totalPages = data ? Math.ceil(data.total / POSTS_PER_PAGE) : 0;

  // Prefetch next page
  const prefetchNextPage = () => {
    if (currentPage < totalPages) {
      queryClient.prefetchQuery({
        queryKey: ['posts', 'paginated', currentPage + 1],
        queryFn: () => fetchPosts(currentPage + 1),
        staleTime: 5 * 60 * 1000,
      });
    }
  };

  // Prefetch previous page
  const prefetchPreviousPage = () => {
    if (currentPage > 1) {
      queryClient.prefetchQuery({
        queryKey: ['posts', 'paginated', currentPage - 1],
        queryFn: () => fetchPosts(currentPage - 1),
        staleTime: 5 * 60 * 1000,
      });
    }
  };

  // Handle next page click
  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      prefetchNextPage();
    }
  };

  // Handle previous page click
  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      prefetchPreviousPage();
    }
  };

  // Prefetch on mount and when current page changes
  React.useEffect(() => {
    prefetchNextPage();
    prefetchPreviousPage();
  }, [currentPage]);

  return (
    <div
      style={{
        padding: '20px',
        border: '2px solid #2196F3',
        borderRadius: '8px',
        backgroundColor: '#f5f5f5',
        margin: '20px 0',
      }}
    >
      <h2 style={{ color: '#333', marginBottom: '20px' }}>
        TanStack Query - Pagination with Prefetching
      </h2>

      {/* Error State */}
      {error && (
        <div
          style={{
            padding: '10px',
            backgroundColor: '#ffebee',
            border: '1px solid #f44336',
            borderRadius: '4px',
            color: '#c62828',
            marginBottom: '20px',
          }}
        >
          Error loading posts. Please try again.
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div
          style={{
            padding: '20px',
            textAlign: 'center',
            color: '#666',
            fontSize: '16px',
          }}
        >
          ⏳ Loading posts...
        </div>
      )}

      {/* Posts List */}
      {data && !isLoading && (
        <>
          <div
            style={{
              display: 'grid',
              gap: '15px',
              marginBottom: '30px',
            }}
          >
            {data.posts.map((post) => (
              <div
                key={post.id}
                style={{
                  padding: '15px',
                  backgroundColor: 'white',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
              >
                <h4
                  style={{
                    margin: '0 0 10px 0',
                    color: '#2196F3',
                    fontSize: '16px',
                  }}
                >
                  📝 {post.title}
                </h4>
                <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>
                  {post.body}
                </p>
                <p
                  style={{
                    margin: '10px 0 0 0',
                    color: '#999',
                    fontSize: '12px',
                  }}
                >
                  Post ID: {post.id} | User ID: {post.userId}
                </p>
              </div>
            ))}
          </div>

          {/* Pagination Info */}
          <div
            style={{
              padding: '15px',
              backgroundColor: '#e3f2fd',
              borderRadius: '4px',
              border: '1px solid #2196F3',
              marginBottom: '20px',
              textAlign: 'center',
            }}
          >
            <strong>
              Page {currentPage} of {totalPages}
            </strong>
            <p style={{ margin: '5px 0 0 0', fontSize: '14px', color: '#666' }}>
              Showing {data.posts.length} posts (Total: {data.total})
            </p>
          </div>

          {/* Pagination Controls */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              justifyContent: 'center',
              marginBottom: '20px',
            }}
          >
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              style={{
                padding: '10px 20px',
                backgroundColor: currentPage === 1 ? '#ccc' : '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              ← Previous
            </button>

            <button
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              style={{
                padding: '10px 20px',
                backgroundColor: currentPage === totalPages ? '#ccc' : '#2196F3',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                fontSize: '14px',
                fontWeight: 'bold',
              }}
            >
              Next →
            </button>
          </div>

          {/* Features Explanation */}
          <div
            style={{
              padding: '15px',
              backgroundColor: '#f3e5f5',
              borderRadius: '4px',
              border: '1px solid #9c27b0',
              fontSize: '14px',
            }}
          >
            <h4 style={{ color: '#6a1b9a', margin: '0 0 10px 0' }}>
              ✨ TanStack Query Features:
            </h4>
            <ul style={{ margin: '0', paddingLeft: '20px', color: '#333' }}>
              <li>
                <strong>useQuery:</strong> Fetches posts for current page with
                automatic caching
              </li>
              <li>
                <strong>Prefetching:</strong> Next/Previous pages are prefetched
                automatically for instant navigation
              </li>
              <li>
                <strong>QueryKey:</strong> Each page is cached separately using{' '}
                <code>['posts', 'paginated', pageNumber]</code>
              </li>
              <li>
                <strong>Loading States:</strong> Shows loading indicator while
                fetching data
              </li>
              <li>
                <strong>Smart Caching:</strong> Navigating back to a previous
                page shows cached data instantly!
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default PaginationComponent;
