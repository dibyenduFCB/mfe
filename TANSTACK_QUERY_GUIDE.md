# TanStack Query - Pagination with Prefetching

## Overview

This component demonstrates **TanStack Query** (formerly React Query) with **pagination** and **prefetching**. It's a real-world pattern used in production applications.

## Key Features

### 1. **useQuery Hook**
Fetches posts for the current page:
```typescript
const { data, isLoading, error } = usePaginatedPosts(currentPage);
```

**What it does:**
- ✅ Fetches data from the API
- ✅ Caches the response automatically
- ✅ Manages loading/error states
- ✅ Handles refetching

### 2. **Prefetching Next/Previous Pages**
Automatically prefetches adjacent pages:
```typescript
queryClient.prefetchQuery({
  queryKey: ['posts', 'paginated', nextPage],
  queryFn: () => fetchPosts(nextPage),
});
```

**Benefits:**
- ✅ When user clicks "Next", data is **already cached** → instant load!
- ✅ Previous page is also prefetched → back button is instant too
- ✅ User has smooth, fast experience
- ✅ API calls happen in background

### 3. **Smart QueryKey Strategy**
```typescript
queryKey: ['posts', 'paginated', page]
```

**Why this matters:**
- Each page is cached **separately**
- `['posts', 'paginated', 1]` is different from `['posts', 'paginated', 2]`
- Navigating between pages uses **cached data** when available
- Perfect for pagination!

### 4. **Caching Strategy**
```typescript
staleTime: 5 * 60 * 1000,      // 5 minutes
gcTime: 10 * 60 * 1000,        // 10 minutes (garbage collection)
```

**How it works:**
- **staleTime (5 min):** Data is considered "fresh" for 5 minutes
- **gcTime (10 min):** Unused cached data is garbage collected after 10 minutes
- User can instantly navigate back to page 1 (cached) if within 10 minutes

## How It Works - Visual Flow

```
User on Page 1
  ↓
useQuery fetches posts for page 1
  ↓
Data cached in QueryClient
  ↓
useEffect triggers prefetchNextPage()
  ↓
Page 2 is fetched in background (user doesn't wait)
  ↓
User clicks "Next"
  ↓
Page 2 is already cached → shows instantly! ⚡
  ↓
useEffect triggers prefetchNextPage() for page 3
  ↓
Page 3 is fetched in background
  ↓
User clicks "Next" → Page 3 shows instantly! ⚡
```

## Code Example

### Setup QueryClientProvider (index.tsx)
```typescript
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,  // Don't refetch on window focus
      retry: 1,                      // Retry failed requests once
    },
  },
});

<QueryClientProvider client={queryClient}>
  <App />
</QueryClientProvider>
```

### Custom Hook
```typescript
const usePaginatedPosts = (page: number) => {
  return useQuery({
    queryKey: ['posts', 'paginated', page],
    queryFn: () => fetchPosts(page),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};
```

### Prefetch Logic
```typescript
const prefetchNextPage = () => {
  if (currentPage < totalPages) {
    queryClient.prefetchQuery({
      queryKey: ['posts', 'paginated', currentPage + 1],
      queryFn: () => fetchPosts(currentPage + 1),
      staleTime: 5 * 60 * 1000,
    });
  }
};
```

### Handle Navigation
```typescript
const handleNextPage = () => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1);
    prefetchNextPage();  // Prefetch page after next
  }
};
```

## Interview Talking Points

### Basic Understanding
> "I use TanStack Query's useQuery hook to fetch posts. Each page is cached separately using a queryKey that includes the page number."

### Prefetching
> "When user navigates to the next page, I use queryClient.prefetchQuery to load the next page in the background. This way, when user clicks 'Next', the data is already cached and shows instantly."

### Performance
> "This approach is much better than manually managing loading states and API calls. TanStack Query handles caching, refetching, and synchronization automatically."

### Caching Strategy
> "I set staleTime to 5 minutes so data stays fresh, and gcTime to 10 minutes so cached pages can be accessed even after leaving and coming back."

## Real-World Applications

- **Product Listings** - E-commerce sites
- **User Comments** - Social media platforms
- **Search Results** - Google-like search interfaces
- **Feed Pages** - Instagram, Twitter-like feeds
- **Data Tables** - Admin dashboards with large datasets
- **Blog Posts** - WordPress-like pagination

## API Integration

To use with a real API:

```typescript
const fetchPosts = async (page: number) => {
  const response = await fetch(`/api/posts?page=${page}&limit=5`);
  if (!response.ok) throw new Error('Failed to fetch posts');
  return response.json();
};
```

## DevTools

To debug TanStack Query, install DevTools:

```bash
npm install @tanstack/react-query-devtools
```

Add to your app:
```typescript
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

<QueryClientProvider client={queryClient}>
  <App />
  <ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
```

## Benefits Summary

✅ **Automatic Caching** - No manual cache management
✅ **Prefetching** - Background data loading
✅ **Performance** - Instant page navigation
✅ **Error Handling** - Built-in error states
✅ **Loading States** - Automatic loading indicators
✅ **Synchronization** - Keeps data fresh
✅ **Simple API** - Easy to use hooks
✅ **Production Ready** - Used by thousands of apps

## Common Patterns

### Infinite Query (instead of pagination)
```typescript
const { data, hasNextPage, fetchNextPage } = useInfiniteQuery({
  queryKey: ['posts'],
  queryFn: ({ pageParam = 1 }) => fetchPosts(pageParam),
  getNextPageParam: (lastPage) => lastPage.nextPage,
});
```

### Manual Refetch
```typescript
const { refetch } = useQuery({...});

<button onClick={() => refetch()}>Refresh</button>
```

### Dependent Queries
```typescript
const { data: userId } = useQuery({...});

const { data: posts } = useQuery({
  queryKey: ['posts', userId],
  queryFn: () => fetchPostsByUser(userId),
  enabled: !!userId,  // Only run if userId is available
});
```

## Next Steps

1. Try navigating between pages - notice the instant loads!
2. Check browser DevTools to see prefetch API calls
3. Replace mock API with real endpoint
4. Add error handling
5. Implement infinite scroll (useInfiniteQuery)
