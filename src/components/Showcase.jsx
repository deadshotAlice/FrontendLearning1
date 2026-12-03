
import {gsap} from 'gsap';
import {useGSAP} from "@gsap/react";
import {useMediaQuery} from "react-responsive";
import {useRef} from "react";
const Showcase = () => {
    const isTablet=useMediaQuery({query:'(max-width: 1024px)'});
    const sectionRef = useRef(null);
    useGSAP(()=>{
        if(!isTablet){
            const timeline=gsap.timeline({
                scrollTrigger:{
                    trigger:sectionRef.current,
                    start:'top top',
                    end:'bottom top',
                    scrub:true,
                    pin:true,
                }
            });
            timeline.to('.mask img',{
                transform:'scale(1.05)',})
                .to('.content',{opacity:1,y:0,ease:'power1.in'});
        }
    },{ dependencies: [isTablet], revertOnUpdate: true ,scope: sectionRef});
    return (
        <section id="showcase" ref={sectionRef}>
            <div className='media'>
                <video src="/videos/game.mp4" loop muted autoPlay playsInline />
                <div className="mask">
                    <img src="/mask-logo.svg" />
                </div>
            </div>
            <div className='content'>
            <div className="content1">
                <div className="wrapper">
                    <div className="text1">
                        <span>Rocket Chip</span>
                    </div>
                    <div className="text2">
                        <p>
                            Introducing {" "}
                            <span>
                                    M4, the next generation of Apple silicon
                                </span>
                            . M4 powers
                        </p>
                        <p>
                            It drives Apple Intelligence on iPad Pro, so you can write, create, and accomplish more with ease. All in a design that’s unbelievably thin, light, and powerful.
                        </p>
                        <p>
                            A brand-new display engine delivers breathtaking precision, color accuracy, and brightness. And a next-gen GPU with hardware-accelerated ray tracing brings console-level graphics to your fingertips.
                        </p>
                    </div>
                    <p className="text3">Learn more about Apple Intelligence</p>

                </div>


            </div>

            <div className="content2">
                <div>
                    <p>Up to</p>
                    <h2>4x faster</h2>
                    <p>pro rendering performance than M2</p>
                </div>
                <div>
                    <p>Up to</p>
                    <h2>1.5x faster</h2>
                    <p>CPU performance than M2</p>
                </div>
            </div>

            </div>


        </section>

    )



}
export default Showcase
