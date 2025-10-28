const { create } = require("zustand");

const useStore = create((set)=>(
    {
        actived:false,
        handleActived:(value)=>set({actived:true})
    }
))

export default useStore;