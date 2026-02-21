import { create } from "zustand";

export const useSlider = create((set) => ({
  curSlide: 0,
  direction: "start",
  items: [
    {
        image:
            "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        short: "PH",
        title: "Road",
        description: "Enjoy your peace of mind.",
        color: "#C2765E",
    },
    {
        image:
            "https://images.unsplash.com/photo-1518802508264-76256089cddb?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        short: "TK",
        title: "Track",
        color: "#844429",
        description: "Feel the nature surrounding you.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1494984919432-bce29ee84bb0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        short: "OZ",
        title: "Pond",
        color: "#5AC3C0",
        description: "Brave the unknown.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1487734092093-e5b02908580e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        short: "SK",
        title: "WaterFall",
        color: "#4A893B",
        description: "Free your mind.",
    },
    {
        image:
            "https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        short: "AU",
        title: "Beach",
        color: "#E6BCA4",
        description: "Emotions and experiences.",
    },
],
  nextSlide: () =>
    set((state) => ({
      curSlide: (state.curSlide + 1) % state.items.length,
      direction: "next",
    })),
  prevSlide: () =>
    set((state) => ({
      curSlide: (state.curSlide - 1 + state.items.length) % state.items.length,
      direction: "prev",
    })),
}));
