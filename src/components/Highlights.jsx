
import {gsap} from 'gsap';
import {useGSAP} from "@gsap/react";
import {useMediaQuery} from "react-responsive";
import {useRef} from "react";

const Highlights = () => {
    const isMobile=useMediaQuery({query:'(max-width: 1024px)'});
    const sectionRef = useRef(null);
    useGSAP(()=>{
        gsap.to(['.left-column','.right-column'], {
            scrollTrigger:{
                trigger:sectionRef.current,
                start:isMobile?'bottom bottom':'top center',
            },
            y:0,
            opacity:1,
            stagger: 0.5,
            duration: 1,
            ease: 'power1.inOut'
        });
    },{dependencies:[isMobile],revertOnUpdate:true,scope:sectionRef});
    return(
        <section id="highlights" ref={sectionRef}>
            <div className='Headline'>There’s never been a better time to upgrade.</div>
            <div className='SubHeadline'>Here’s what you get with the new MacBook Pro.</div>

            <div className="masonry">
                <div className="left-column">
                    <div>
                    <div className="laptop">
                        <img src="/laptop.png" alt="Laptop" />
                        <p className='text-white'>Fly through demanding tasks up to 9.8x faster.</p>
                    </div>
                    </div>
                    <div>
                        <div>
                        <img src="/sun.png" alt="Sun" />
                        <p>A stunning <br />
                            Liquid Retina XDR <br/>
                            display.</p>
                        </div>
                    </div>
                </div>
                <div className="right-column">
                    <div className="apple-gradient">
                        <img src="/ai.png" alt="AI" />
                        <p>Built for <br />
                            <span>Apple Intelligence.</span></p>
                    </div>
                    <div>
                        <img src="/battery.png" alt="Battery" />
                        <p>Up to
                            <span className="green-gradient">{' '}14 more hours{' '}</span>
                            battery life.
                            <span className="text-dark-100">{' '}(Up to 24 hours total.)
                            </span></p>
                    </div>
                </div>
            </div>
        </section>
    )

}

export default Highlights
