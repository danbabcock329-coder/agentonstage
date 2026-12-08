import { SITE_URL } from "@/lib/content";
const title="Sponsor a directory listing";
const description="Sponsor AgentOnStage with a featured listing or a newsletter slot and reach AV, live-event, and stage-tech pros who are adopting AI agents for shows.";
export const metadata={title,description,alternates:{canonical:"/sponsor",types:{"application/feed+json":"/feed.json"}},openGraph:{type:"website",siteName:"AgentOnStage",title,description,url:"/sponsor"},twitter:{card:"summary_large_image",title,description}};
const tiers=[{name:"Featured listing",desc:"Your tool pinned at the top of a category for 30 days.",link:process.env.NEXT_PUBLIC_STRIPE_LINK_FEATURED},{name:"Newsletter slot",desc:"One sponsored slot in the AI on Stage weekly issue.",link:process.env.NEXT_PUBLIC_STRIPE_LINK_NEWSLETTER}];
export default function Sponsor(){
  const url=`${SITE_URL}/sponsor`;
  const ld={"@context":"https://schema.org","@type":"WebPage",name:title,description,url};
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
  <header className="page-hero"><p className="kicker">Partners</p><h1>Sponsor AgentOnStage</h1><p>Reach AV, live-event and stage-tech pros who are adopting AI agents.</p></header>
  <div className="tiers">{tiers.map(t=><div className="card tier" key={t.name}><h2>{t.name}</h2><p>{t.desc}</p>{t.link?<a href={t.link}>Book with Stripe →</a>:<em>Booking opens soon.</em>}</div>)}</div></>); }
