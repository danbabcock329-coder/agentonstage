import { SITE_URL } from "@/lib/content";
const title="Submit a live-event use case";
const description="Submit a real AI or agent workflow you use on a live event, with a public source link, so it can be reviewed for the AgentOnStage directory.";
export const metadata={title,description,alternates:{canonical:"/submit",types:{"application/feed+json":"/feed.json"}},openGraph:{type:"website",siteName:"AgentOnStage",title,description,url:"/submit"},twitter:{card:"summary_large_image",title,description}};
export default function Submit(){ const url=process.env.NEXT_PUBLIC_SUBMIT_URL;
  const pageUrl=`${SITE_URL}/submit`;
  const ld={"@context":"https://schema.org","@type":"WebPage",name:title,description,url:pageUrl};
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
  <header className="page-hero"><p className="kicker">Contribute</p><h1>Submit a use case</h1><p>Send us a real AI or agent workflow you've used in live events. Include a public source link (repo, video, post or docs), the tools involved, and a few sentences on how it works. Every entry is reviewed and needs a verifiable source.</p>
  {url?<a className="ghost" href={url}>Open the submission form →</a>:<p><em className="status">The submission form is coming soon.</em></p>}</header></>); }
