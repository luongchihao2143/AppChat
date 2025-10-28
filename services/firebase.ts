import { db } from '@/config/firebase';
import { Conversation, Message, User } from '@/types/chat';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';

// User services
export const userService = {
  // Create user profile
  async createUser(userId: string, userData: Omit<User, 'id' | 'createdAt' | 'lastSeen'>) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      ...userData,
      createdAt: serverTimestamp(),
      lastSeen: serverTimestamp(),
    });
  },

  // Get user by ID
  async getUser(userId: string): Promise<User | null> {
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return { id: userSnap.id, ...userSnap.data() } as User;
    }
    return null;
  },

  // Update user online status
  async updateOnlineStatus(userId: string, isOnline: boolean) {
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      isOnline,
      lastSeen: serverTimestamp(),
    });
  },

  // Search users by email or name
  async searchUsers(searchTerm: string): Promise<User[]> {
    const usersRef = collection(db, 'users');
    const q = query(
      usersRef,
      where('displayName', '>=', searchTerm),
      where('displayName', '<=', searchTerm + '\uf8ff'),
      limit(10)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as User));
  },
};

// Conversation services
export const conversationService = {
  // Create conversation
  async createConversation(conversationData: Omit<Conversation, 'id' | 'createdAt' | 'updatedAt'>) {
    const conversationsRef = collection(db, 'conversations');
    const docRef = await addDoc(conversationsRef, {
      ...conversationData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return docRef.id;
  },

  // Get user conversations
  getUserConversations(userId: string, callback: (conversations: Conversation[]) => void) {
    const conversationsRef = collection(db, 'conversations');
    const q = query(
      conversationsRef,
      where('participants', 'array-contains', userId),
      orderBy('updatedAt', 'desc')
    );

    return onSnapshot(q, (snapshot) => {
      const conversations = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Conversation));
      callback(conversations);
    });
  },

  // Find direct conversation between two users
  async findDirectConversation(userId1: string, userId2: string): Promise<string | null> {
    const conversationsRef = collection(db, 'conversations');
    const q = query(
      conversationsRef,
      where('type', '==', 'direct'),
      where('participants', 'array-contains', userId1)
    );

    const querySnapshot = await getDocs(q);
    const conversation = querySnapshot.docs.find(doc => {
      const data = doc.data();
      return data.participants.includes(userId2);
    });

    return conversation ? conversation.id : null;
  },
};

// Message services
export const messageService = {
  // Send message
  async sendMessage(messageData: Omit<Message, 'id' | 'createdAt'>) {
    const messagesRef = collection(db, 'messages');
    const docRef = await addDoc(messagesRef, {
      ...messageData,
      createdAt: serverTimestamp(),
    });

    // Update conversation last message
    const conversationRef = doc(db, 'conversations', messageData.conversationId);
    await updateDoc(conversationRef, {
      lastMessage: {
        id: docRef.id,
        ...messageData,
        createdAt: serverTimestamp(),
      },
      updatedAt: serverTimestamp(),
    });

    return docRef.id;
  },

  // Get messages for conversation
  getConversationMessages(conversationId: string, callback: (messages: Message[]) => void) {
    const messagesRef = collection(db, 'messages');
    const q = query(
      messagesRef,
      where('conversationId', '==', conversationId),
      orderBy('createdAt', 'asc')
    );

    return onSnapshot(q, (snapshot) => {
      const messages = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Message));
      callback(messages);
    });
  },

  // Mark messages as read
  async markMessagesAsRead(messageIds: string[], userId: string) {
    const promises = messageIds.map(messageId => {
      const messageRef = doc(db, 'messages', messageId);
      return updateDoc(messageRef, {
        readBy: [...([] as string[]), userId], // This should be properly handled with array union
      });
    });

    await Promise.all(promises);
  },
};