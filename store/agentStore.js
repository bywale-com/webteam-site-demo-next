import { create } from 'zustand';

export const useAgentStore = create((set) => ({
  messages: [],
  isOpen: false,
  hasOpened: false,

  visitor: {
    name: null,
    email: null,
    business: null,
    intent: null,
    qualified: false,
  },

  context: {
    referrer: null,
    referrerDomain: null,
    utm: {},
    device: null,
    language: null,
    timezone: null,
    localHour: null,
    dayOfWeek: null,
    timeOfDay: null,
    returning: false,
    visitCount: 0,
    scrollDepthAtOpen: null,
    timeOnPageAtOpen: null,
    sectionsViewed: [],
  },

  notegraphOpen: false,
  tldrawEditor: null,

  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),

  setOpen: (val) => set({ isOpen: val }),

  updateVisitor: (fields) =>
    set((state) => ({ visitor: { ...state.visitor, ...fields } })),

  updateContext: (fields) =>
    set((state) => ({ context: { ...state.context, ...fields } })),

  setNotegraphOpen: (val) => set({ notegraphOpen: val }),

  setTldrawEditor: (editor) => set({ tldrawEditor: editor }),
}));
