import Directory from "@/components/Directory";
import GoButton from "@/components/GoButton";
import UseCaseCard from "@/components/UseCaseCard";
import CategoryArt from "@/components/CategoryArt";
import HeroStage from "@/components/StageArt";
import { getAll, getTested, CATEGORY_HUBS, cardFields, toCues, newestEntries, FEED_PATH, SITE_URL } from "@/lib/content";
import { FEATURED_PROTOCOLS, categoryGel, protocolsFor } from "@/lib/visual";

const title="AgentOnStage: AI agent use cases for live events";
const description="Sourced AI agent use cases for live events and stage tech, covering show control, LED and video, audio, lighting, TouchDesigner, and production ops.";
export const metadata={title:{absolute:title},description,alternates:{canonical:"/",types:{"application/feed+json":FEED_PATH}},openGraph:{type:"website",siteName:"AgentOnStage",url:"/",title,description},twitter:{card:"summary_large_image",title,description}};
export default function Home(){
  const all=getAll();
  const tested=getTested();
  const latest=newestEntries(all,12,tested.map(useCase=>useCase.slug));
  const featured=[...tested,...latest].slice(0,20);
  const counts=new Map<string,number>();
  const protoCounts=new Map<string,number>();
  for(const useCase of all){
    counts.set(useCase.category,(counts.get(useCase.category)??0)+1);
    for(const name of protocolsFor(useCase.tools)) protoCounts.set(name,(protoCounts.get(name)??0)+1);
  }
  const spotlight=FEATURED_PROTOCOLS.filter((id)=>protoCounts.has(id)).map((id)=>({id,count:protoCounts.get(id)??0}));
  const ld={"@context":"https://schema.org","@type":"CollectionPage",name:title,description,url:SITE_URL,mainEntity:{"@type":"ItemList",numberOfItems:featured.length,itemListElement:featured.map((useCase,index)=>({"@type":"ListItem",position:index+1,name:useCase.title,url:`${SITE_URL}/use-cases/${useCase.slug}`}))}};
  return (<><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(ld).replace(/</g,"\\u003c")}}/>
    <aside aria-label="Free tools" style={{margin:"0.9rem 0 0",padding:"0.9rem 1.1rem",border:"1px solid var(--line-strong)",borderLeft:"4px solid var(--amber)",borderRadius:10,display:"grid",gap:"0.9rem"}}>
      <div style={{display:"flex",flexWrap:"wrap",gap:"0.8rem 1.2rem",alignItems:"center",justifyContent:"space-between"}}>
        <div style={{flex:"1 1 320px"}}>
          <p className="kicker" style={{margin:0}}>New free tool</p>
          <strong style={{fontSize:"1.15rem"}}>AgentOnStage Dante QuickStart</strong>
          <p style={{margin:"0.25rem 0 0"}}>Windows preflight for Dante Controller: Tailscale /32 conflicts, a clean Dante Ethernet NIC, Bonjour firewall profiles, and stuck discovery services.</p>
        </div>
        <p className="hero-actions" style={{margin:0}}>
          <a className="ghost" href="/downloads/dante-quickstart">Get Dante QuickStart free</a>
        </p>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:"0.8rem 1.2rem",alignItems:"center",justifyContent:"space-between",paddingTop:"0.85rem",borderTop:"1px solid var(--line)"}}>
        <div style={{flex:"1 1 320px"}}>
          <p className="kicker" style={{margin:0}}>Also free</p>
          <strong style={{fontSize:"1.15rem"}}>Switcharoo</strong>
          <p style={{margin:"0.25rem 0 0"}}>Free Windows one-click network profile switcher for live AV and production rigs. Flip each laptop port between saved static IP presets and DHCP without digging through adapter settings.</p>
        </div>
        <p className="hero-actions" style={{margin:0}}>
          <a className="ghost" href="/downloads/switcharoo">Get Switcharoo free</a>
          <a href="/downloads/x32-sniffer">Also free: X32-Sniffer</a>
        </p>
      </div>
    </aside>
    <header className="hero-home">
      <div className="hero-grid">
        <div>
          <p className="kicker">Live events · stage tech</p>
          <h1>AI agent use cases for live events and stage tech</h1>
          <p className="lede">Real tools and workflows for show control, LED/video, audio, lighting, TouchDesigner and production ops.</p>
          <ol className="flow" aria-label="Signal path">
            <li>Assistant</li>
            <li><span className="flow-arrow" aria-hidden="true">→</span>MCP</li>
            <li><span className="flow-arrow" aria-hidden="true">→</span>OSC / Art-Net</li>
            <li><span className="flow-arrow" aria-hidden="true">→</span>Desk</li>
          </ol>
          <p className="hero-actions"><GoButton cues={toCues(all)}/><a href="/rig">Build a stack</a></p>
          <ul className="stats">
            <li><strong>{all.length}</strong><span>use cases</span></li>
            <li><strong>{CATEGORY_HUBS.length}</strong><span>departments</span></li>
            <li><strong>{tested.length}</strong><span>rig tests</span></li>
          </ul>
        </div>
        <HeroStage />
      </div>
    </header>
    <Directory items={all.map(cardFields)} spotlight={spotlight}>
      <section>
        <div className="section-head">
          <h2>Browse by category</h2>
        </div>
        <div className="tiles">{CATEGORY_HUBS.map(hub=><a className="tile" data-gel={categoryGel(hub.name)} key={hub.slug} href={`/${hub.slug}`}><CategoryArt category={hub.name} /><span className="tile-copy"><strong>{hub.name}</strong><span>{counts.get(hub.name)??0} use cases</span><em>{hub.intro}</em></span></a>)}</div>
      </section>
      <section>
        <div className="section-head">
          <h2>Tested on a real rig</h2>
          <p>Run on the bench, with photos. <a href="/tested">All rig tests</a></p>
        </div>
        <ul className="stack">{tested.map(useCase=><li key={useCase.slug}><UseCaseCard item={cardFields(useCase)} showPhotos/></li>)}</ul>
      </section>
      <section>
        <div className="section-head"><h2>Latest</h2></div>
        <ul className="stack">{latest.map(useCase=><li key={useCase.slug}><UseCaseCard item={cardFields(useCase)}/></li>)}</ul>
      </section>
    </Directory>
  </>);
}
