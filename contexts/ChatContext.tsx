import { auth } from "@/config/firebase";
import { conversationService, userService } from "@/services/firebase";
import { ChatState, Conversation, Message, User } from "@/types/chat";
import { onAuthStateChanged } from "firebase/auth";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useReducer,
} from "react";

// Action types
type ChatAction =
  | { type: "SET_USER"; payload: User | null }
  | { type: "SET_CONVERSATIONS"; payload: Conversation[] }
  | { type: "ADD_CONVERSATION"; payload: Conversation }
  | {
      type: "SET_MESSAGES";
      payload: { conversationId: string; messages: Message[] };
    }
  | { type: "ADD_MESSAGE"; payload: Message }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null };

// Initial state
const initialState: ChatState = {
  currentUser: null,
  conversations: [],
  messages: {},
  friends: [],
  friendRequests: [],
  isLoading: true,
  error: null,
};

// Reducer
function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case "SET_USER":
      return { ...state, currentUser: action.payload, isLoading: false };
    case "SET_CONVERSATIONS":
      return { ...state, conversations: action.payload };
    case "ADD_CONVERSATION":
      return {
        ...state,
        conversations: [action.payload, ...state.conversations],
      };
    case "SET_MESSAGES":
      return {
        ...state,
        messages: {
          ...state.messages,
          [action.payload.conversationId]: action.payload.messages,
        },
      };
    case "ADD_MESSAGE":
      const { conversationId } = action.payload;
      const existingMessages = state.messages[conversationId] || [];
      return {
        ...state,
        messages: {
          ...state.messages,
          [conversationId]: [...existingMessages, action.payload],
        },
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false };
    default:
      return state;
  }
}

// Context
const ChatContext = createContext<{
  state: ChatState;
  dispatch: React.Dispatch<ChatAction>;
} | null>(null);

// Provider component
export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          // Get user profile from Firestore
          const userProfile = await userService.getUser(firebaseUser.uid);

          if (userProfile) {
            dispatch({ type: "SET_USER", payload: userProfile });

            // Update online status
            await userService.updateOnlineStatus(firebaseUser.uid, true);

            // Subscribe to conversations
            const unsubscribeConversations =
              conversationService.getUserConversations(
                firebaseUser.uid,
                (conversations) => {
                  dispatch({
                    type: "SET_CONVERSATIONS",
                    payload: conversations,
                  });
                }
              );

            // Cleanup on unmount
            return () => {
              unsubscribeConversations();
              userService.updateOnlineStatus(firebaseUser.uid, false);
            };
          } else {
            dispatch({ type: "SET_ERROR", payload: "User profile not found" });
          }
        } catch (error: any) {
          console.error("Failed to load user data:", error);
          dispatch({ type: "SET_ERROR", payload: "Failed to load user data" });
        }
      } else {
        dispatch({ type: "SET_USER", payload: null });
      }
    });

    return unsubscribe;
  }, []);

  return (
    <ChatContext.Provider value={{ state, dispatch }}>
      {children}
    </ChatContext.Provider>
  );
}

// Hook to use chat context
export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}
