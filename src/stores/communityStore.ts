import { create } from 'zustand';
import type { Post } from '@/types';
import { posts as initialPosts } from '@/data/staticData';

interface CommunityStore {
  posts: Post[];
  currentFilter: string;
  addPost: (content: string, languageId: string) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  setFilter: (filter: string) => void;
}

export const useCommunityStore = create<CommunityStore>((set) => ({
  posts: initialPosts,
  currentFilter: 'all',

  addPost: (content: string, languageId: string) => {
    const newPost: Post = {
      id: 'p' + Date.now(),
      userId: 'u1',
      languageId,
      content,
      images: [],
      likes: 0,
      comments: [],
      createdAt: new Date(),
    };
    set((state) => ({ posts: [newPost, ...state.posts] }));
  },

  likePost: (postId: string) => {
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId ? { ...post, likes: post.likes + 1 } : post
      ),
    }));
  },

  addComment: (postId: string, content: string) => {
    set((state) => ({
      posts: state.posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              comments: [
                ...post.comments,
                {
                  id: 'c' + Date.now(),
                  postId,
                  userId: 'u1',
                  content,
                  createdAt: new Date(),
                },
              ],
            }
          : post
      ),
    }));
  },

  setFilter: (filter: string) => {
    set({ currentFilter: filter });
  },
}));
