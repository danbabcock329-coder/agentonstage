import UseCaseCard from "@/components/UseCaseCard";
import { cardFields, getTested, FEED_PATH, SITE_URL } from "@/lib/content";
const title="Tested on a real rig";
const description="AgentOnStage workflows run on real show hardware: a Behringer X32, an ENTTEC DMX USB Pro, and an RGBW par, with photos from that bench test.";
export const metadata={title,description,alternates:{canonical:"/tested",types:{"application/feed+json":FEED_PATH}},openGraph:{type:"website",siteName:"AgentOnStage",url:"/tested",title,description},twitter:{card:"summary_large_image",title,description}};
export default function Tested(){
  const items=getTested();
  const url=`${SITE_URL}/tested`;
  const ld={"@context":"https://schema.org","@type":"CollectionPage",name:title,description,url,mainEntity:{"@type":"ItemList",numberOfItems:items.length,itemListElement:items.map((useCase,index)=>({"@type":"ListItem",position:index+1,name:useCase.title,url:`${SITE_URL}/use-cases/${useCase.slug}`}))}};
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
    <header className="page-hero"><p className="kicker">Bench notes</p><h1>Tested on a real rig</h1>
    <p>These entries were run on real gear, not just read from documentation. Each one lists the hardware, what we checked, and photos from the test. Results apply to that setup; test on your own rig before a show.</p></header>
    <ul className="stack">{items.map(u=><li key={u.slug}><UseCaseCard item={cardFields(u)} showPhotos/></li>)}</ul>
  </>);
}
