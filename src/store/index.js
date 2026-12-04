import {create} from 'zustand';

const useMacbookStore=create((set)=>({
    color:'silver',
    scale:14,
    texture:'/videos/feature-1.mp4',
    setColor:(color)=>set({color}),
    setScale:(scale)=>set({scale}),
    // setTexture:(texture)=>set({texture}),
    setTexture: (texture) =>
        set((state) => {
            if (state.texture === texture) {
                return state;
            }

            return { texture };
        }),
    reset:()=>set({color:'silver',scale:14,texture:'/videos/feature-1.mp4'}),
}));
export default useMacbookStore;
