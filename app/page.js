'use client';
import {useState} from 'react';
import {Menu,X,ArrowRight,ArrowUpRight,BookOpen,ChevronLeft,ChevronRight,MapPin,Phone,Sunrise,UsersRound} from 'lucide-react';

const verses = [
  ['Be still, and know that I am God', 'Psalm 46:10'],
  ['Thy word is a lamp unto my feet, and a light unto my path.', 'Psalm 119:105'],
  ['Let all your things be done with charity.', '1 Corinthians 16:14'],
];
const mission = 'https://www.thebiblemission.com/';
const contacts = [
  ['Rev. Omega Varma', '(708) 302-0723', '+17083020723'],
  ['Rev. Raju Pasumarthi', '(847) 854-9987', '+18478549987'],
  ['Rev. Peter Pereira', '(630) 347-3003', '+16303473003'],
  ['Paul Korlapati', '(312) 617-1773', '+13126171773'],
  ['Suresh Manikonda', '(312) 404-8582', '+13124048582'],
  ['Benjohnson Kodipally', '(708) 668-2166', '+17086682166'],
];
function Brand(){
  return <a className="brand" href="#home">
    <svg width="54" height="54" viewBox="0 0 60 60" fill="none" aria-hidden="true">
      <path stroke="#b4772b" strokeWidth="4" d="M30 3v33M20 14h20"/>
      <path stroke="#b4772b" strokeWidth="1.6" d="M10 22l7 3M14 10l4 5M50 22l-7 3M46 10l-4 5"/>
      <path stroke="currentColor" strokeWidth="2.7" d="M30 43Q21 32 7 31v14q13 0 23 7 10-7 23-7V31Q39 32 30 43v9M2 36v14q15 0 28 6 13-6 28-6V36"/>
    </svg>
    <span>Bible Mission<small>Chicago</small></span>
  </a>
}
export default function Home(){
  const [open,toggle] = useState(false);
  const [i,set] = useState(0);
  return <>
    <header id="home"><div className="wrap bar">
      <Brand/>
      <nav className={open?'open':''} onClick={()=>toggle(false)}>
        <a href="#home">Home</a><a href="#about">Our Story</a><a href="#faith">Our Faith</a><a href="#resources">Resources</a>
      </nav>
      <a className="button" href="#visit" onClick={()=>toggle(false)}>Visit Us <ArrowRight/></a>
      <button className="menu" aria-label="Navigation" aria-expanded={open} onClick={()=>toggle(!open)}>{open?<X/>:<Menu/>}</button>
    </div></header>
    <main>
      <section className="hero"><div className="wrap">
        <small>Welcome to</small>
        <h1>Bible Mission<br/><em>Chicago</em></h1>
        <p>A Telugu Christian fellowship in Chicago, rooted in prayer, Scripture, and the love of Jesus Christ.</p>
        <div className="actions"><a className="button" href="#visit">Join Us <ArrowRight/></a><a className="button outline" href="#about"><BookOpen/> Our Story</a></div>
      </div></section>
      <section className="verse" aria-label="Scripture readings">
        <button aria-label="Previous verse" onClick={()=>set((i+verses.length-1)%verses.length)}><ChevronLeft/></button>
        <div aria-live="polite"><BookOpen/><blockquote>“{verses[i][0]}”</blockquote><small>{verses[i][1]}</small></div>
        <button aria-label="Next verse" onClick={()=>set((i+1)%verses.length)}><ChevronRight/></button>
      </section>
      <section id="about" className="wrap split">
        <div><small>Our story</small><h2>From Andhra Pradesh<br/>to Chicago</h2></div>
        <div><p>Bible Mission traces its beginnings to January 31, 1938, when Father M. Devadasu described a vision of the words “Bible Mission” in golden letters. In 1949 he settled in Guntur, where he continued teaching Scripture and guiding the growing fellowship.</p>
        <p>Here in Chicago, we carry that Telugu heritage into our homes and prayers. Wherever you come from, you’re welcome to seek Christ with us.</p>
        <a href={mission+'roots/about_the_history.php'}>Read the Mission’s history <ArrowUpRight/></a></div>
      </section>
      <section id="faith"><div className="wrap">
        <small>Our faith</small><h2>Life in Christ</h2>
        <div className="columns">{[
          [Sunrise,'Prayer','Daiva Sannidhi means being in God’s presence. We make time for silence, listening, and prayer for one another.'],
          [BookOpen,'Scripture','We read the Bible to know Jesus Christ, follow his teachings, and live in hope of his return.'],
          [UsersRound,'Fellowship','We welcome Christians across languages and denominations to worship together and serve our neighbors.']
        ].map(([Icon,name,copy])=><article key={name}><Icon/><h3>{name}</h3><p>{copy}</p></article>)}</div>
      </div></section>
      <section id="resources" className="wrap split">
        <div><small>Resources</small><h2>Explore Bible Mission</h2></div>
        <div>{[['Bible Mission Guntur',mission],['Mission leadership history',mission+'roots/Bible_Mission_Leadership_History.php'],['Bible Mission app for Android','https://play.google.com/store/apps/details?id=com.kavod.biblemission']].map(([title,url])=><a key={title} href={url}>{title}<ArrowUpRight/></a>)}</div>
      </section>
      <section id="visit">
        <div className="wrap">
          {/* Hidden until Chicago meeting location and worship times are confirmed:
          <MapPin/><h2>Join us in Chicago</h2><p>We’ll share our Chicago meeting location and worship times here once confirmed.</p>
          */}
          <div className="contacts">
            <small>For prayer requests or additional info</small>
            <div className="contact-grid">
              {contacts.map(([name,phone,tel])=><div className="contact-card" key={tel}><h3>{name}</h3><a href={`tel:${tel}`}><Phone aria-hidden="true"/>{phone}</a></div>)}
            </div>
          </div>
          <a className="button" href="#home">Back to top ↑</a>
        </div>
      </section>
    </main>
    <footer className="wrap bar"><Brand/><span>Chicago, Illinois</span></footer>
  </>
}
