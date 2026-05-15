import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, User } from 'firebase/auth'; // Added User import
import { getFirestore, collection, addDoc, getDocs, query, orderBy, serverTimestamp, doc, getDoc, updateDoc, deleteDoc, onSnapshot, DocumentReference, CollectionReference, Query, where, setDoc } from 'firebase/firestore'; // Added setDoc import
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  }
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Auth Helpers
export const loginWithGoogle = async () => {
  try {
    return await signInWithPopup(auth, googleProvider);
  } catch (error) {
    console.error('Auth Error', error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Auth Error', error);
    throw error;
  }
};

// Types
export interface Article {
  id?: string;
  title: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any;
  imageUrl?: string;
}

export interface Post {
  id?: string;
  content: string;
  authorId: string;
  authorName: string;
  authorAvatar?: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any;
}

export interface Video {
  id?: string;
  title: string;
  youtubeUrl: string;
  addedBy: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: any;
}

export interface GalleryImage {
  id?: string;
  url: string;
  alt: string;
  createdAt: any;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  bio?: string;
  location?: string;
  twitter?: string;
  github?: string;
  updatedAt: any;
}

// Service Methods
export const firebaseService = {
  // User Profile
  getUserProfile: async (uid: string) => {
    try {
      const docRef = doc(db, 'users', uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data() as UserProfile;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `users/${uid}`);
    }
  },

  updateUserProfile: async (profile: Partial<UserProfile> & { uid: string }) => {
    try {
      const docRef = doc(db, 'users', profile.uid);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        await updateDoc(docRef, {
          ...profile,
          updatedAt: serverTimestamp()
        });
      } else {
        await setDoc(docRef, {
          ...profile,
          updatedAt: serverTimestamp()
        });
      }
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${profile.uid}`);
    }
  },

  // Gallery
  getGalleryImages: (callback: (images: GalleryImage[]) => void) => {
    const q = query(collection(db, 'gallery'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const images = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as GalleryImage));
      callback(images);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'gallery');
    });
  },

  addGalleryImage: async (image: Omit<GalleryImage, 'id' | 'createdAt'>) => {
    try {
      return await addDoc(collection(db, 'gallery'), {
        ...image,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'gallery');
    }
  },

  deleteGalleryImage: async (id: string) => {
    try {
      return await deleteDoc(doc(db, 'gallery', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `gallery/${id}`);
    }
  },
  // Articles
  getArticles: (callback: (articles: Article[]) => void, user: User | null, isAdmin: boolean) => {
    let q;
    if (isAdmin) {
      q = query(collection(db, 'articles'), orderBy('createdAt', 'desc'));
    } else {
      // Regular users see approved articles
      q = query(collection(db, 'articles'), where('status', '==', 'approved'), orderBy('createdAt', 'desc'));
    }
    
    return onSnapshot(q, (snapshot) => {
      const articles = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Article));
      callback(articles);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'articles');
    });
  },

  addArticle: async (article: Omit<Article, 'id' | 'createdAt' | 'status'>) => {
    try {
      return await addDoc(collection(db, 'articles'), {
        ...article,
        status: 'pending',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'articles');
    }
  },

  updateArticleStatus: async (articleId: string, status: 'approved' | 'rejected') => {
    try {
      const articleRef = doc(db, 'articles', articleId);
      return await updateDoc(articleRef, { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `articles/${articleId}`);
    }
  },

  // Posts
  getPosts: (callback: (posts: Post[]) => void, user: User | null, isAdmin: boolean) => {
    let q;
    if (isAdmin) {
      q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    } else {
      q = query(collection(db, 'posts'), where('status', '==', 'approved'), orderBy('createdAt', 'desc'));
    }

    return onSnapshot(q, (snapshot) => {
      const posts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
      callback(posts);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'posts');
    });
  },

  addPost: async (post: Omit<Post, 'id' | 'createdAt' | 'status'>) => {
    try {
      return await addDoc(collection(db, 'posts'), {
        ...post,
        status: 'pending',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'posts');
    }
  },

  updatePostStatus: async (postId: string, status: 'approved' | 'rejected') => {
    try {
      const postRef = doc(db, 'posts', postId);
      return await updateDoc(postRef, { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `posts/${postId}`);
    }
  },

  // Videos
  getVideos: (callback: (videos: Video[]) => void, user: User | null, isAdmin: boolean) => {
    let q;
    if (isAdmin) {
      q = query(collection(db, 'videos'), orderBy('createdAt', 'desc'));
    } else {
      q = query(collection(db, 'videos'), where('status', '==', 'approved'), orderBy('createdAt', 'desc'));
    }

    return onSnapshot(q, (snapshot) => {
      const videos = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Video));
      callback(videos);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'videos');
    });
  },

  addVideo: async (video: Omit<Video, 'id' | 'createdAt' | 'status'>) => {
    try {
      return await addDoc(collection(db, 'videos'), {
        ...video,
        status: 'pending',
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'videos');
    }
  },

  updateVideoStatus: async (videoId: string, status: 'approved' | 'rejected') => {
    try {
      const videoRef = doc(db, 'videos', videoId);
      return await updateDoc(videoRef, { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `videos/${videoId}`);
    }
  }
};
