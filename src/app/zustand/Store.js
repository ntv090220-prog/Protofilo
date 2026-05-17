import { create } from "zustand";
import { persist } from "zustand/middleware";

const useStore = create(
    persist(
        (set) => ({
            actived: false,

            handleActived: (value) =>
                set({
                    actived: value,
                }),
        }),
        {
            name: "loading", 
        }
    )
);

export default useStore;