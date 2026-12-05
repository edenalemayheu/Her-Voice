import {ArrowRight, Heart, LifeBuoy, MessageCircle, Compass, Shield, BookOpen, Scale, Sparkles} from 'lucide-react';
import type {CSSProperties} from 'react';
import {Link} from 'react-router-dom';
import './LandingPage.css';

type PortraitProps={className?:string;variant?:'center'|'left'|'right'};

function Portrait({className='',variant='center'}:PortraitProps){
  const palette={center:{skin:'#75472f',hair:'#211614',cloth:'#e9b44c'},left:{skin:'#805033',hair:'#e07a5f',cloth:'#0f766e'},right:{skin:'#75472f',hair:'#211614',cloth:'#6b3fa0'}}[variant];
  return <svg className={`landing-portrait ${className}`} viewBox="0 0 220 260" role="img" aria-label="A woman with her eyes gently closed">
    <path d="M18 260c9-57 41-85 92-85s83 28 92 85" fill={palette.cloth}/>
    <rect x="91" y="146" width="38" height="54" rx="18" fill={palette.skin}/>
    <ellipse cx="110" cy="112" rx="64" ry="78" fill={palette.skin}/>
    {variant==='left'?<path d="M48 132c-14-77 9-110 62-110 55 0 77 43 60 115-15-20-34-30-61-30-23 0-43 8-61 25Z" fill={palette.hair}/>:variant==='right'?<><circle cx="55" cy="52" r="30" fill={palette.hair}/><circle cx="166" cy="52" r="30" fill={palette.hair}/><path d="M51 128c-8-75 11-113 59-113s69 39 59 113c-20-22-37-30-59-30-24 0-42 8-59 30Z" fill={palette.hair}/></>:<path d="M40 114c-9-85 18-118 70-118s80 37 70 118c-9-34-29-49-69-49-36 0-59 15-71 49Z" fill={palette.hair}/>}
    <path d="M75 122q12 11 24 0m22 0q12 11 24 0" fill="none" stroke="#211614" strokeWidth="5" strokeLinecap="round"/>
    <path d="M97 153q13 10 26 0" fill="none" stroke="#9d4660" strokeWidth="4" strokeLinecap="round"/>
    <circle cx="48" cy="151" r="8" fill="#ffe7ae"/><circle cx="172" cy="151" r="8" fill="#ffe7ae"/>
  </svg>;
}

function LittleIcon({kind}:{kind:string}){const common={viewBox:'0 0 120 120',fill:'none',stroke:'currentColor',strokeWidth:4,strokeLinecap:'round' as const,strokeLinejoin:'round' as const,'aria-hidden':true as const};switch(kind){case'help':return <LifeBuoy size={30} aria-hidden="true"/>;case'talk':return <MessageCircle size={30} aria-hidden="true"/>;case'service':return <Compass size={30} aria-hidden="true"/>;case'report':return <Shield size={30} aria-hidden="true"/>;case'rights':return <Scale size={30} aria-hidden="true"/>;case'learn':return <BookOpen size={30} aria-hidden="true"/>;default:return <svg {...common}><path d="M60 101S17 75 17 43c0-24 30-33 43-10 13-23 43-14 43 10 0 32-43 58-43 58Z"/></svg>}}

const supportCards=[
  {title:'Get help now',text:'Urgent options and calm steps for the next few minutes, with one tap to reach people you trust.',to:'/help',icon:'help',tone:'coral'},
  {title:'Talk to a counselor',text:'Find caring professionals who speak your language and request support without making an account.',to:'/counselors',icon:'talk',tone:'plum'},
  {title:'Find a service',text:'One-stop centers, legal aid, health care and safe places near you, filtered by region and language.',to:'/services',icon:'service',tone:'gold'},
  {title:'Report safely',text:'A gentle step-by-step report. You can skip any question and share only what you choose.',to:'/report',icon:'report',tone:'teal'},
  {title:'Know your rights',text:'Plain-language articles on Ethiopian law about gender-based violence and domestic abuse.',to:'/rights',icon:'rights',tone:'lavender'},
  {title:'Learn at your pace',text:'Short drag-and-drop lessons that explain GBV simply, in under two minutes each.',to:'/learn',icon:'learn',tone:'rose'},
];

export default function LandingPage(){return <div className="landing">
  <main id="landing-main">
    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="landing-wrap landing-hero-grid">
        <div className="landing-hero-copy">
          <p className="landing-eyebrow">A safe space, made for you</p>
          <h1 id="landing-title">You survived. You are still here.<em>Your voice matters.</em></h1>
          <p className="landing-lead">Her Voice is a private, warm place to find help, learn your rights and be heard. No account. No judgment. Go at your own pace.</p>
          <div className="landing-cta-row"><Link className="landing-btn landing-btn-primary" to="/help">I need support <ArrowRight size={18}/></Link><a className="landing-btn landing-btn-ghost" href="#words">Read something kind</a></div>
          <ul className="landing-trust"><li>No sign-up</li><li>Quick Exit on every page</li><li>English and Amharic</li></ul>
        </div>
        <div className="landing-cluster" aria-label="Illustration of three women together">
          <div className="landing-orbit landing-orbit-one"/><div className="landing-orbit landing-orbit-two"/>
          <div className="landing-person landing-person-left"><Portrait variant="left"/></div><div className="landing-person landing-person-right"><Portrait variant="right"/></div><div className="landing-person landing-person-center"><Portrait variant="center"/></div>
          <div className="landing-speech"><Heart size={30} fill="currentColor" strokeWidth={0}/></div><span className="landing-star landing-star-one">✦</span><span className="landing-star landing-star-two">✦</span><span className="landing-bubble">You are not alone</span>
        </div>
      </div>
    </section>

    <div className="landing-marquee" aria-hidden="true"><div className="landing-marquee-track"><span>It was never your fault</span><i>✦</i><span>Your story belongs to you</span><i>✦</i><span>You deserve to feel safe</span><i>✦</i><span>Speaking up is brave</span><i>✦</i><span>You are enough</span><i>✦</i><span>Rest is not weakness</span><i>✦</i><span>You are not alone</span></div></div>

    <section className="landing-section" id="words" aria-labelledby="landing-words-title"><div className="landing-wrap"><p className="landing-eyebrow landing-center">Words for you</p><h2 className="landing-section-title" id="landing-words-title">Read these slowly. Read them again tomorrow.</h2><div className="landing-affirmations">
      <figure className="landing-affirm landing-tone-1"><Portrait variant="left"/><blockquote>It was never your fault.</blockquote><figcaption>Nothing you wore, said or did gives anyone the right to hurt you.</figcaption></figure>
      <figure className="landing-affirm landing-tone-2"><Portrait variant="center"/><blockquote>Healing is not a straight line.</blockquote><figcaption>Some days are heavy. Slow days still count. You are still moving.</figcaption></figure>
      <figure className="landing-affirm landing-tone-3"><Portrait variant="right"/><blockquote>Your story is yours.</blockquote><figcaption>Share it when you want, with who you want, or never. You decide.</figcaption></figure>
      <figure className="landing-affirm landing-tone-4"><div className="landing-heart-mark"><Heart size={32} fill="currentColor"/></div><blockquote>Asking for help is strength.</blockquote><figcaption>Reaching out is one of the bravest things a person can do.</figcaption></figure>
    </div></div></section>

    <section className="landing-band"><div className="landing-wrap"><Sparkles size={25} aria-hidden="true"/><p className="landing-big-quote">Your voice is not too loud, too much, or too late.</p><p>Whenever you are ready, we are here to listen.</p></div></section>

    <section className="landing-section" id="help" aria-labelledby="landing-help-title"><div className="landing-wrap"><p className="landing-eyebrow landing-center">Everything in one safe place</p><h2 className="landing-section-title" id="landing-help-title">Support that meets you where you are</h2><div className="landing-cards">{supportCards.map((card,index)=><article className={`landing-card landing-card-${card.tone}`} key={card.to} style={{'--card-index':index} as CSSProperties}><div className="landing-card-icon"><LittleIcon kind={card.icon}/></div><h3>{card.title}</h3><p>{card.text}</p><Link to={card.to} aria-label={`${card.title}: explore support`}><span>Explore</span><ArrowRight size={17}/></Link></article>)}</div></div></section>

    <section className="landing-section landing-soft" id="safe" aria-labelledby="landing-safe-title"><div className="landing-wrap landing-safe-grid"><div><p className="landing-eyebrow">Safe by design</p><h2 className="landing-section-title landing-safe-title" id="landing-safe-title">Your safety comes first.</h2><p>We built every page around one idea: you stay in control.</p><ul className="landing-safety-list"><li><b>No account, no name.</b> Use everything without telling us who you are.</li><li><b>Quick Exit.</b> One tap on any page takes you to a neutral website.</li><li><b>Nothing sent without you.</b> We never contact anyone unless you press the button.</li><li><b>Honest limits.</b> Quick Exit cannot erase your browser history, and we tell you how to clear it.</li></ul></div><div className="landing-voices"><h3>For every voice</h3><p>Abuse can happen to anyone. This space is for everyone.</p><div className="landing-tags"><span>Women and girls</span><span>Children and teens</span><span>Men and boys</span><span>People with disabilities</span><span>Rural communities</span><span>Friends and family</span></div><div className="landing-mini-portraits" aria-hidden="true"><Portrait variant="left"/><Portrait variant="center"/><Portrait variant="right"/></div></div></div></section>

    <section className="landing-final"><div className="landing-wrap"><p className="landing-eyebrow">Ready when you are</p><h2>You are not wrong to ask for help.</h2><p>Take one small step today.</p><div className="landing-cta-row"><Link className="landing-btn landing-btn-light" to="/help">Find support <ArrowRight size={18}/></Link><a className="landing-btn landing-btn-outline" href="#words">Read kind words</a></div><Heart className="landing-final-heart" size={38} fill="currentColor" aria-hidden="true"/></div></section>
  </main>
</div>}
