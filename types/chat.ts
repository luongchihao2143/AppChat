import { Timestamp } from 'firebase/firestore';

// User interface
export interface User {
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  isOnline: boolean;
  lastSeen: Timestamp;
  createdAt: Timestamp;
}

// Message interface
export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text?: string;
  type: 'text' | 'image' | 'video' | 'file';
  mediaURL?: string;
  fileName?: string;
  fileSize?: number;
  createdAt: Timestamp;
  readBy?: string[]; // Array of user IDs who read this message
}

// Conversation interface
export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  participants: string[]; // User IDs
  participantDetails?: User[]; // Populated user details
  name?: string; // For group chats
  description?: string; // For group chats
  photoURL?: string; // For group chats
  lastMessage?: Message;
  unreadCount?: { [userId: string]: number };
  updatedAt: Timestamp;
  createdAt: Timestamp;
  createdBy: string; // User ID who created the conversation
}

// Friend Request interface
export interface FriendRequest {
  id: string;
  fromUserId: string;
  toUserId: string;
  status: 'pending' | 'accepted' | 'rejected';
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

// Chat context state
export interface ChatState {
  currentUser: User | null;
  conversations: Conversation[];
  messages: { [conversationId: string]: Message[] };
  friends: User[];
  friendRequests: FriendRequest[];
  isLoading: boolean;
  error: string | null;
}