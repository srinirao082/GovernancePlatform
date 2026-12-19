import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'

const paths: Record<string, ReactNode> = {
  logo: <><path d="m2 8 10-5 10 5M4 10h16M5 12v6m5-6v6m4-6v6m5-6v6M3 21h18"/><path d="M12 7h.01"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  file:<><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7m-7 4h7"/></>,
  users:<><circle cx="9" cy="7" r="3"/><path d="M2 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m1-16a3 3 0 0 1 0 6m5 10v-2a4 4 0 0 0-3-4"/></>,
  map:<><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></>,
  pin:<><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  chevron:<path d="m9 18 6-6-6-6"/>, down:<path d="m6 9 6 6 6-6"/>, arrow:<path d="M4 12h15m-6-6 6 6-6 6"/>, plus:<path d="M12 5v14M5 12h14"/>, minus:<path d="M5 12h14"/>, close:<path d="m6 6 12 12M18 6 6 18"/>,
  bell:<><path d="M18 8a6 6 0 0 0-12 0c0 8-3 8-3 9h18c0-1-3-1-3-9m-8 12a2 2 0 0 0 4 0"/></>,
  sparkle:<><path d="M12 2c0 6-2 9-8 10 6 1 8 4 8 10 0-6 2-9 8-10-6-1-8-4-8-10ZM20 2v6m-3-3h6"/></>,
  lock:<><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  flag:<><path d="M5 22V3m0 1c4-5 10 4 15 0v11c-5 4-11-5-15 0"/></>,
  search:<><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
  help:<><circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 3c-1 1-1 1-1 2m0 3h.01"/></>,
  chart:<path d="M4 3v17h17M8 15v-4m5 4V7m5 8V4"/>,
  layers:<><path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  road:<path d="m7 3-4 18M17 3l4 18M12 3v3m0 3v3m0 3v3"/>,
  water:<path d="M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13Z"/>,
  trash:<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/>,
  heart:<path d="M20.8 5.8a5 5 0 0 0-8.8 2 5 5 0 0 0-8.8-2c-3 4 1 8 8.8 14 7.8-6 11.8-10 8.8-14Z"/>,
  menu:<path d="M3 6h18M3 12h18M3 18h18"/>,
  check:<path d="m4 12 5 5L20 6"/>,
  share:<><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 11 6-4m-6 7 6 4"/></>,
  camera:<><path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/></>,
  comment:<path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.4-3.6a8.5 8.5 0 1 1 15.6-4.9Z"/>,
  bookmark:<path d="M6 3h12v18l-6-4-6 4z"/>,
  bolt:<path d="m13 2-8 12h6l-1 8 9-12h-6z"/>,
}
function Icon({name,size=20}: {name:string;size?:number}) {return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name] ?? paths.file}</svg>}

const districts = [
  {name:'Lucknow', division:'Lucknow', tehsil:'Lucknow Sadar', municipality:'Lucknow Municipal Corporation', zone:'Zone 4', ward:'Gomti Nagar', locality:'Vishal Khand', rural:['Malihabad','Malihabad Block','Kakori Gram Panchayat','Ward 3','Kakori'], x:63,y:48},
  {name:'Kanpur Nagar', division:'Kanpur', tehsil:'Kanpur Sadar', municipality:'Kanpur Municipal Corporation', zone:'Zone 2', ward:'Kalyanpur', locality:'Indira Nagar', rural:['Bilhaur','Chaubepur Block','Shivrajpur Gram Panchayat','Ward 2','Shivrajpur'], x:52,y:61},
  {name:'Varanasi', division:'Varanasi', tehsil:'Varanasi Sadar', municipality:'Varanasi Municipal Corporation', zone:'Bhelupur Zone', ward:'Assi', locality:'Assi Ghat', rural:['Pindra','Pindra Block','Kathiraon Gram Panchayat','Ward 1','Kathiraon'],x:86,y:72},
  {name:'Gautam Buddha Nagar', division:'Meerut', tehsil:'Dadri', municipality:'Noida Authority', zone:'Work Circle 1', ward:'Sector 15', locality:'Naya Bans', rural:['Jewar','Jewar Block','Neemka Gram Panchayat','Ward 4','Neemka'], x:20,y:24},
]
const categories = [
  {name:'Roads & Infrastructure', office:'Public Works Department', icon:'road', color:'bg-blue-50 text-blue-700', terms:/road|pothole|bridge|traffic|flyover/i},
  {name:'Water & Drainage', office:'Jal Kal Department', icon:'water', color:'bg-cyan-50 text-cyan-800', terms:/water|drain|sew|flood|pipe/i},
  {name:'Sanitation', office:'Municipal Sanitation Department', icon:'trash', color:'bg-emerald-50 text-emerald-800', terms:/garbage|waste|trash|sanitation|dump/i},
  {name:'Electricity',office:'District Electricity Distribution Office',icon:'flag',color:'bg-amber-50 text-amber-800',terms:/power|electric|light|voltage/i},
  {name:'General Services', office:'District Magistrate Office', icon:'logo', color:'bg-violet-50 text-violet-800', terms:/.*/},
]
const roles = [
  {name:'Citizen', icon:'users', description:'Report issues and follow their progress', action:''},
  {name:'Government Department', icon:'logo', description:'Assign cases, publish official responses and record action taken.', action:'Official response'},
  {name:'Company / Institution', icon:'layers', description:'Review cases referred to your institution and publish corrective actions.', action:'Institutional response'},
  {name:'Elected Representative', icon:'flag', description:'Monitor community concerns by district and escalate constituency priorities.', action:'Constituency note'},
  {name:'NGO Partner', icon:'heart', description:'Join public cases, coordinate field visits and document observations.', action:'Field observation'},
  {name:'Central Administration', icon:'chart', description:'Oversee case routing, escalations and resolution performance.', action:'Administrative note'},
]
type Case = {id:string; title:string; description:string; district:string; locality:string; category:number; department:string; mode:'Public'|'Private'; status:string; supporters:number; votes:number; complaints:number; signatures:number; petition:boolean; mine:boolean; date:string; updates:{label:string;text:string;date:string}[]; files:string[]; participant?:boolean; institution?:boolean; rural?:boolean; escalationRequested?:boolean; reviewRequested?:boolean}
const shortDate = (date:string) => new Date(date).toLocaleDateString('en-IN',{day:'numeric',month:'short'})
const relative = (days:number) => new Date(Date.now() - days*86400000).toISOString()
const sample = [
  ['Potholes along Gomti Nagar Extension Road','Lucknow','Gomti Nagar',0,'In progress',248,37],
  ['Irregular water supply in Kalyanpur','Kanpur Nagar','Kalyanpur',1,'Under review',186,24],
  ['Waste accumulation near Assi Ghat','Varanasi','Assi Ghat',2,'Resolved',142,18],
  ['Streetlights out near Sector 15 market','Gautam Buddha Nagar','Sector 15',3,'Submitted',76,12],
] as const
const initial:Case[] = sample.map(([title,district,locality,category,status,supporters,complaints],i)=>({id:`LS-240${21+i}`,title,district,locality,category,department:categories[category].office,status,supporters,complaints,mode:'Public',votes:Math.floor(supporters/2),signatures:i===0?62:0,petition:i===0,mine:i===0,date:relative(i+2), description:`Residents of ${locality} have reported this recurring issue and requested a coordinated inspection and a clear timeline for corrective work.`,updates:status==='Resolved'?[{label:'Action taken report',text:'The field team cleared the waste, reinstated the collection point and scheduled routine checks.',date:relative(1)}]:[],files:[],institution:i===3}))
initial.push({id:'LS-24025',title:'Delay in correcting household water bill',description:'My latest water bill still shows the incorrect meter reading.',district:'Lucknow',locality:'Gomti Nagar',category:1,department:categories[1].office,mode:'Private',status:'Under review',supporters:0,complaints:1,votes:0,signatures:0,petition:false,mine:true,date:relative(4),updates:[],files:[]})
const btn='inline-flex min-h-11 items-center justify-center gap-2 rounded-[9px] px-4 font-bold transition-colors'
const primary=`${btn} bg-accent text-white hover:bg-blue-800`
const secondary=`${btn} border border-line bg-white text-ink hover:bg-slate-50`
const panel='rounded-[15px] border border-line bg-white shadow-[0_2px_5px_#172b4805]'
const input='min-h-11 w-full rounded-[9px] border border-line bg-white px-3 py-2 text-ink'
const badge:Record<string,string>={'In progress':'bg-blue-50 text-blue-800','Under review':'bg-amber-50 text-amber-900',Resolved:'bg-emerald-50 text-emerald-800',Submitted:'bg-slate-100 text-slate-700',Escalated:'bg-rose-50 text-rose-800'}
const statusOptions=Object.keys(badge)
function Status({status}:{status:string}) {return <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${badge[status] ?? badge.Submitted}`}><span className="size-1.5 rounded-full bg-current"/>{status}</span>}
const desks=[
  ['Assistant Engineer, Roads','Executive Engineer, Roads','Inspect the road, identify the asset owner, and schedule repairs.','Confirm the repair plan and coordinate with the road-owning authority.',3],
  ['Assistant Engineer, Water Supply','Executive Engineer, Water Supply','Investigate the supply fault or billing record and specify corrective work.','Review the diagnosis and authorize corrective work.',2],
  ['Sanitary Inspector','District Sanitation Nodal Officer','Inspect the site and arrange waste clearance or collection changes.','Confirm field work and verify the collection schedule.',2],
  ['Junior Engineer, Distribution','Executive Engineer, Distribution','Confirm whether the fault belongs to the utility or the local streetlight authority.','Arrange a handoff to the asset owner and verify the repair.',3],
  ['District Grievance Case Officer','Additional District Magistrate','Review the case and identify the service office with the power to act.','Resolve jurisdiction disputes and review overdue cases.',5],
] as const
const civicSources=[
  {assembly:'Lucknow East',parliament:'Lucknow',site:'https://lucknow.nic.in/',officers:['Aditi Verma','Sandeep Tiwari']},
  {assembly:'Kalyanpur',parliament:'Akbarpur',site:'https://kanpurnagar.nic.in/',officers:['Nitin Shukla','Meera Saxena']},
  {assembly:'Varanasi South',parliament:'Varanasi',site:'https://varanasi.nic.in/',officers:['Ravi Mishra','Neha Srivastava']},
  {assembly:'Noida',parliament:'Gautam Buddha Nagar',site:'https://gbnagar.nic.in/',officers:['Kavita Singh','Arun Gupta']},
]
const calendarDay=86400000
type JurisdictionCase=Pick<Case,'district'|'locality'|'department'|'rural'>
function getAccountability(c:JurisdictionCase){
  const index=Math.max(0,districts.findIndex(d=>d.name===c.district))
  const district=districts[index], source=civicSources[index]
  const [officer,supervisor,responsibility,oversight]=desks[Math.max(0,categories.findIndex(category=>category.office===c.department))]
  const localityMatches=!c.rural&&Boolean(c.locality)&&[district.ward,district.locality].some(value=>value.toLowerCase()===c.locality.trim().toLowerCase())
  return {district,source,officer,supervisor,responsibility,oversight,localityMatches}
}
function getDeadline(c:Case){
  const days=desks[c.category][4]
  const target=new Date(new Date(c.date).getTime()+days*calendarDay).toISOString()
  const elapsed=Date.now()-new Date(target).getTime()
  const response=c.updates.find(u=>['Official response','Action taken report','Service response'].includes(u.label))
  const received=response&&new Date(response.date).getTime()<=new Date(target).getTime()
  const overdue=!response&&c.status!=='Resolved'&&elapsed>=0
  const label=response?(received?'Response on time':'Response was late'):c.status==='Resolved'?'Case closed':overdue?`Overdue · ${Math.max(1,Math.ceil(elapsed/calendarDay))}d`:`Due in ${Math.max(1,Math.ceil(-elapsed/calendarDay))}d`
  return {target,overdue,label,days}
}
function Accountability({record,deadline,action}:{record:JurisdictionCase;deadline?:ReturnType<typeof getDeadline>;action?:ReactNode}){
  const {district,source,officer,supervisor,responsibility,oversight,localityMatches}=getAccountability(record)
  const contacts=[
    {title:record.rural?'Gram Pradhan':district.name==='Gautam Buddha Nagar'?'Local elected seat: confirm coverage':'Ward councillor', area:record.rural?(record.locality===district.rural[4]?`${district.rural[2]} · sample match`:'Gram Panchayat to confirm'):localityMatches?district.ward:'Exact ward to confirm', link:record.rural?'https://sec.up.nic.in/':source.site, text:'Check local directory'},
    ...(!record.rural&&district.name!=='Gautam Buddha Nagar'?[{title:'Mayor',area:district.municipality,link:source.site,text:'Check district directory'}]:[]),
    {title:'MLA',area:localityMatches?`${source.assembly} · sample seat match`:'Assembly constituency to confirm',link:'https://uplegisassembly.gov.in/',text:'Check Assembly directory'},
    {title:'MP',area:localityMatches?`${source.parliament} · sample seat match`:'Lok Sabha constituency to confirm',link:'https://sansad.in/ls/members',text:'Check Lok Sabha directory'},
  ]
  return <section className="overflow-hidden rounded-[20px] border border-line bg-white">
    <div className="flex flex-wrap items-start justify-between gap-3 bg-[linear-gradient(125deg,#142143,#273970)] p-4 text-white sm:p-5"><div><p className="text-xs font-bold tracking-[.12em] text-[#c9daff] uppercase">Accountability chain</p><h4 className="mt-1 font-display text-xl font-extrabold">Who owns the next step?</h4><p className="mt-1 text-[#d7e4fc]">{record.locality||district.name} · {district.name} district</p></div><span className="rounded-full border border-[#667bb1] bg-[#28477f] px-3 py-1 text-xs font-bold">Demo assignments</span></div>
    {deadline&&<div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-[#f7f9fd] px-4 py-3"><div><b>First official response</b><p className="text-muted">Target: {shortDate(deadline.target)} · {deadline.days} calendar days, demo policy</p></div><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${deadline.overdue?'bg-rose-50 text-rose-800':'bg-blue-50 text-blue-800'}`}>{deadline.label}</span></div>}
    <div className="grid gap-3 p-4 sm:grid-cols-2">{[
      ['01 · Operational owner',source.officers[0],officer,responsibility],
      ['02 · Supervising officer',source.officers[1],supervisor,oversight],
    ].map(([label,name,title,duty],i)=><div key={label} className="rounded-2xl border border-line bg-[linear-gradient(150deg,#f3f6ff,#fff_68%)] p-4"><div className="flex flex-wrap items-center gap-2"><span className={`grid size-10 shrink-0 place-items-center rounded-xl border border-white font-extrabold shadow-sm ${i?'bg-[#ede6ff] text-violet-800':'bg-[#dfe9ff] text-blue-800'}`} aria-hidden="true">{name.split(' ').map(part=>part[0]).join('')}</span><p className="text-xs font-extrabold tracking-wide text-accent uppercase">{label}</p></div><p className="mt-2 font-display font-extrabold">{name} <span className="font-sans font-normal text-muted">(sample)</span></p><p className="mt-1 font-bold">{title}</p><p className="mt-1 text-muted">{record.department}</p><p className="mt-2 border-t border-line pt-2 text-muted">{duty}</p></div>)}</div>
    <div className="mx-4 mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg bg-blue-50 p-3"><div><b>Escalation desk</b><p className="text-muted">{district.name} District Grievance Cell reviews blocked or overdue cases.</p></div><a className="inline-flex min-h-11 items-center gap-1 font-bold text-accent underline underline-offset-4" href={source.site} target="_blank" rel="noreferrer">District office directory <Icon name="arrow" size={15}/></a>{action}</div>
    <div className="border-t border-line p-4"><div className="flex items-center gap-2 text-accent"><Icon name="flag" size={17}/><h4 className="font-display font-extrabold text-ink">Elected representation</h4></div><p className="mt-2 text-muted">These offices can raise the issue and seek updates. The department still owns the work. Current officeholders are not verified here; use the official directories to confirm the seat and member.</p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{contacts.map(({title,area,link,text})=><div key={title} className="rounded-lg border border-line p-3"><b>{title}</b><p className="mt-1 text-muted">{area}</p><a className="inline-flex min-h-11 items-center gap-1 font-bold text-accent underline underline-offset-4" href={link} target="_blank" rel="noreferrer">{text} <Icon name="arrow" size={14}/></a></div>)}</div>
    </div>
  </section>
}
function HeroArt(){return <svg viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-y-0 right-0 h-full w-[57%] max-md:opacity-40"><defs><pattern id="dots" width="17" height="17" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#6098ff" opacity=".32"/></pattern><linearGradient id="fade"><stop stopColor="#122858"/><stop offset=".4" stopColor="#122858" stopOpacity="0"/></linearGradient><radialGradient id="glow"><stop stopColor="#3162cf" stopOpacity=".55"/><stop offset="1" stopColor="#3162cf" stopOpacity="0"/></radialGradient></defs><rect width="480" height="240" fill="url(#dots)"/><ellipse cx="345" cy="113" rx="190" ry="142" fill="url(#glow)"/><g transform="translate(40 -13) rotate(-13 240 120)" fill="none" stroke="#80a9ff" strokeOpacity=".32"><path d="M55 64h100l38-24h160l57 35v139H260l-39-28H106l-51-37ZM90 85h79l39-24h130l42 27v100H276l-40-28H119l-29-23ZM120 105h65l37-23h99l31 20v65h-62l-38-24H142l-22-18Z"/><path d="m155 64 27 24-7 55-52 45m70-148 30 43 12 77-14 26m52-146-13 50 10 56-10 68m93-174-32 42-3 88 34 44m58-95h-58l-91-30-77 16H55m355 46h-58l-79-31-96 10-87 7"/><path d="M74 191h80l68 37h151M110 45h42l34-24h161l89 43v157" strokeDasharray="3 5"/></g><g fill="#85b6ff" stroke="#7aafff"><circle cx="266" cy="131" r="18" fill="#3768cf" fillOpacity=".28" strokeOpacity=".5"/><circle cx="266" cy="131" r="4"/><circle cx="389" cy="143" r="12" fill="#3768cf" fillOpacity=".28" strokeOpacity=".5"/><circle cx="389" cy="143" r="3"/><circle cx="390" cy="54" r="4"/><circle cx="180" cy="76" r="3"/><path d="m180 76 86 55 124-77m-124 77 123 12" strokeDasharray="4 5" strokeOpacity=".6"/></g><g transform="translate(294 38)"><path d="M22 0C10 0 1 9 1 21c0 16 21 33 21 33s21-17 21-33C43 9 34 0 22 0Z" fill="#6896ff" stroke="#b3ccff"/><circle cx="22" cy="20" r="8" fill="#153671"/></g><rect width="480" height="240" fill="url(#fade)"/></svg>}

function DistrictMap({selected,onSelect,large=false,counts}:{selected:string;onSelect:(name:string)=>void;large?:boolean;counts?:Record<string,number>}){
  const [zoom,setZoom]=useState(1)
  return <div className={`relative overflow-hidden rounded-[11px] border border-[#dce7ef] bg-[#eef2ed] ${large?'h-[360px]':'h-[178px]'}`}>
    <div className="absolute inset-0 transition-transform" style={{transform:`scale(${zoom})`,transformOrigin:`${districts.find(x=>x.name===selected)?.x??50}% ${districts.find(x=>x.name===selected)?.y??50}%`}}>
      <svg aria-hidden="true" className="h-full w-full" viewBox="0 0 440 210" preserveAspectRatio="none"><defs><pattern id={large?'map-big':'map-small'} width="68" height="42" patternUnits="userSpaceOnUse"><path d="M0 15 35 42M28 0l40 28M14 0 0 13m63-13L17 42" stroke="#e0e7df" strokeWidth="1" fill="none"/></pattern></defs><path d="M0 0h440v210H0z" fill={`url(#${large?'map-big':'map-small'})`}/><path d="m48 23 49-14 39 14 14 32 34 6 13 18 40-2 21 20 48-1 18 21 32 2 32 28 28 11-9 27-31-2-20-14-43 10-32-15-28 11-30-17-39 4-9-21-41-2-23-28-27-9-7-28-34-17Z" fill="#dbe8d9" stroke="#b5c9b7" strokeWidth="1.4"/><g fill="none" stroke="#b8c9bc"><path d="m97 9 2 47 40 22 11-23m-65 15 14-14 25 54 42-15 18-34m-27 76 9-42 31-16 18 41-19 34m19-34 43-23 10 34-16 33m16-33 38-35 13 42-6 41m6-41 37-19 5 50m-37-23 36 14 28-13"/></g><path d="M0 47c65-9 83 31 128 47 29 11 48 10 86 29s52-3 86 19 77 18 140 42" stroke="#96c5df" strokeWidth="3" fill="none"/><path d="M15 124 89 52l73 67 105-28 83 88 74-49M52 9l84 83 75 44 80 6 135 25" stroke="#fff" strokeWidth="2" fill="none"/></svg>
      {districts.map(d=><button key={d.name} title={d.name} aria-label={counts?`${d.name}: ${counts[d.name]} public reports`:d.name} aria-pressed={selected===d.name} onClick={()=>onSelect(d.name)} style={{left:`${d.x}%`,top:`${d.y}%`}} className="absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"><span className={`grid place-items-center rounded-full border-2 border-white font-bold shadow ${selected===d.name?'size-8 bg-accent text-white ring-4 ring-blue-300/60':counts?'size-7 bg-white text-accent ring-1 ring-blue-300':'size-3.5 bg-blue-600'}`}>{counts?counts[d.name]:selected===d.name&&<Icon name="pin" size={15}/>}</span></button>)}
    </div>
    <div className="absolute bottom-2 left-2 rounded-md bg-white px-2 py-1 text-xs font-bold text-muted">{selected || 'Uttar Pradesh'} · schematic</div>
    <div className="absolute right-2 top-2 flex flex-col rounded-lg border border-line bg-white shadow-sm">{['plus','minus'].map((icon,i)=><button key={icon} aria-label={i?'Zoom out':'Zoom in'} className="grid size-11 place-items-center first:border-b first:border-line hover:bg-blue-50" onClick={()=>setZoom(z=>Math.min(1.8,Math.max(1,z+(i?-0.2:0.2))))}><Icon name={icon} size={15}/></button>)}</div>
  </div>
}
function Modal({title,close,children,wide=false}:{title:string;close:()=>void;children:ReactNode;wide?:boolean}) {
  const ref=useRef<HTMLDialogElement>(null)
  useEffect(()=>{const d=ref.current;d?.showModal();return()=>d?.close()},[])
  return <dialog ref={ref} onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}} aria-label={title} className={`fixed inset-0 m-auto max-h-[90dvh] w-[calc(100%-2rem)] ${wide?'max-w-[790px]':'max-w-[640px]'} overflow-auto rounded-2xl border border-line bg-white text-ink shadow-2xl backdrop:bg-[#101b35]/55`}><div className="p-5 sm:p-7"><div className="mb-5 flex items-center justify-between gap-4"><h2 className="font-display text-xl font-extrabold">{title}</h2><button autoFocus onClick={close} aria-label="Close dialog" className={`${secondary} size-11 !px-0`}><Icon name="close"/></button></div>{children}</div></dialog>
}
type SessionMedia={name:string;url:string;video:boolean}
const topics=['Roads','Water','Sanitation','Electricity','Other services']
const feedViews=['Discover','My district','Following','Saved','Resolved'] as const
type FeedView=typeof feedViews[number]
const navigation=[['Overview','grid'],['My grievances','file'],['Public issues','users'],['Issue map','map'],['Jurisdiction directory','layers']]
const emptyForm={title:'',description:'',district:'Lucknow',locality:'',files:[] as string[],petition:false,institution:false,rural:false}

function IssueMedia({media,samplePhoto=false,title}:{media:SessionMedia[];samplePhoto?:boolean;title:string}){
  const [frame,setFrame]=useState(0),[failed,setFailed]=useState<Record<number,boolean>>({})
  const slides=media.length?media:samplePhoto?[{name:'Illustrative road photo',url:`${import.meta.env.BASE_URL}community-road.png`,video:false}]:[]
  const slide=slides[frame]??slides[0]
  if(!slide)return null
  return <figure className="relative overflow-hidden bg-slate-100">
    {failed[frame]?<div className="grid aspect-[2/1] place-items-center text-muted">Media preview is unavailable.</div>:slide.video?<video key={slide.url} controls playsInline preload="metadata" aria-label={`Video attached to ${title}`} className="max-h-96 w-full bg-ink" src={slide.url} onError={()=>setFailed(prev=>({...prev,[frame]:true}))}/>:<img key={slide.url} loading={samplePhoto?'eager':'lazy'} onError={()=>setFailed(prev=>({...prev,[frame]:true}))} src={slide.url} alt={samplePhoto?'Illustration of potholes along a neighborhood road':'Photo attached to this public report'} className="aspect-[1.85] max-h-96 w-full object-cover"/>}
    {samplePhoto&&!media.length&&<figcaption className="absolute bottom-3 left-3 rounded-md bg-[#11203a] px-2.5 py-1 text-xs font-bold text-white">Illustrative image · not evidence</figcaption>}
    {slides.length>1&&<div className="flex items-center justify-center gap-3 border-t border-line bg-white"><button aria-label="Previous attachment" className="grid size-11 place-items-center" onClick={()=>setFrame((frame+slides.length-1)%slides.length)}><span className="rotate-180"><Icon name="chevron" size={17}/></span></button><span className="text-muted">{frame+1} / {slides.length}</span><button aria-label="Next attachment" className="grid size-11 place-items-center" onClick={()=>setFrame((frame+1)%slides.length)}><Icon name="chevron" size={17}/></button></div>}
  </figure>
}

function FeedPost({issue:c,media,supported,saved,following,onSupport,onSave,onFollow,onShare,onOpen,onAffected}:{issue:Case;media:SessionMedia[];supported:boolean;saved:boolean;following:boolean;onSupport:()=>void;onSave:()=>void;onFollow:()=>void;onShare:()=>void;onOpen:(activity?:boolean)=>void;onAffected:()=>void}){
  const category=categories[c.category]
  const comments=c.updates.filter(u=>u.label==='Public comment')
  const official=[...c.updates].reverse().find(u=>['Official response','Action taken report','Status changed','Department reassigned'].includes(u.label))
  const covered=media.length>0||c.id==='LS-24021'
  const iconButton='inline-flex min-h-11 items-center gap-2 rounded-lg px-2.5 font-bold hover:bg-slate-50'
  return <article className={`${panel} min-w-0 overflow-hidden`} aria-label={c.title}>
    <header className="flex flex-wrap items-center gap-3 p-4"><span className={`grid size-10 shrink-0 place-items-center rounded-full ${category.color}`}><Icon name={category.icon} size={19}/></span><div className="min-w-0 flex-1"><p className="font-display font-extrabold">{category.name}</p><p className="mt-0.5 text-muted">{c.locality||c.district} · {shortDate(c.date)}</p></div><button aria-pressed={following} onClick={onFollow} className={`${btn} !px-3 ${following?'bg-blue-50 text-accent':'border border-line text-accent hover:bg-blue-50'}`}><Icon name={following?'check':'plus'} size={16}/>{following?'Following':'Follow'}</button></header>
    {covered&&<IssueMedia media={media} samplePhoto={c.id==='LS-24021'} title={c.title}/>}
    <div className="p-4 sm:px-5">
      <div className="flex flex-wrap items-start justify-between gap-2"><button onClick={()=>onOpen()} className="min-h-11 text-left font-display text-lg leading-snug font-extrabold hover:text-accent">{c.title}</button><span className="mt-2"><Status status={c.status}/></span></div>
      <p className="mt-1 break-words leading-relaxed text-muted">{c.description}</p>
      {c.petition&&<button className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg bg-violet-50 px-3 font-bold text-violet-800" onClick={()=>onOpen(true)}><Icon name="flag" size={16}/> Petition · {c.signatures} demo signatures</button>}
      <button onClick={()=>onOpen(Boolean(official))} className={`mt-3 flex w-full items-start gap-3 rounded-xl border px-3 py-3 text-left ${c.status==='Resolved'?'border-emerald-200 bg-emerald-50 text-emerald-900':'border-blue-100 bg-[#f4f7ff] text-[#19396f]'}`}><Icon name={c.status==='Resolved'?'check':'logo'} size={18}/><span className="min-w-0 flex-1"><b>{official?.label??'Responsible office'}</b><span className="mt-0.5 block break-words">{official?.text??c.department}</span></span><Icon name="chevron" size={16}/></button>
      <div className="mt-2 flex flex-wrap items-center gap-x-1 border-b border-line pb-1">
        <button aria-label={supported?'Remove support':'Support this issue'} aria-pressed={supported} className={`${iconButton} ${supported?'text-rose-700':'text-ink'}`} onClick={onSupport}><Icon name="heart" size={20}/>{c.supporters}</button>
        <button aria-label={`Open comments (${comments.length})`} className={iconButton} onClick={()=>onOpen(true)}><Icon name="comment" size={19}/>{comments.length}</button>
        <button aria-label="Share issue" className={iconButton} onClick={onShare}><Icon name="share" size={18}/></button>
        <button aria-label={saved?'Remove bookmark':'Save issue'} aria-pressed={saved} className={`${iconButton} ml-auto ${saved?'bg-blue-50 text-accent':''}`} onClick={onSave}><Icon name="bookmark" size={19}/></button>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2"><span className="text-muted"><b className="text-ink">{c.complaints}</b> {c.complaints===1?'complaint':'complaints'} · <b className="text-ink">{c.votes}</b> votes</span><button onClick={onAffected} className="inline-flex min-h-11 items-center gap-1.5 font-bold text-accent hover:underline"><Icon name="plus" size={16}/> I’m also affected</button></div>
    </div>
  </article>
}

const starters=[
  {label:'Damaged road',icon:'road',text:'There are potholes on the road near '},
  {label:'Water supply',icon:'water',text:'The water supply has been irregular near '},
  {label:'Missed waste collection',icon:'trash',text:'Waste has not been collected near '},
]
const buildings=[[48,32,31,23,22],[96,52,31,23,40],[146,76,29,24,31],[209,104,34,30,54],[259,133,26,24,29],[141,126,30,28,42],[198,157,28,24,23],[247,186,27,25,36],[80,110,28,30,21],[120,151,31,22,28],[166,183,23,28,35]]
function CivicAtlas(){
  return <svg aria-hidden="true" viewBox="0 0 610 390" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
    <defs>
      <radialGradient id="atlas-halo"><stop stopColor="#b4d2ff"/><stop offset=".64" stopColor="#d6e1ff" stopOpacity=".8"/><stop offset="1" stopColor="#eef1ff" stopOpacity="0"/></radialGradient>
      <linearGradient id="atlas-ground" x2="1" y2="1"><stop stopColor="#fcfdff"/><stop offset="1" stopColor="#c5d7ff"/></linearGradient>
      <linearGradient id="atlas-edge" x2="1" y2="1"><stop stopColor="#6f8dec"/><stop offset="1" stopColor="#304db1"/></linearGradient>
      <linearGradient id="atlas-pin" x2="1" y2="1"><stop stopColor="#b9e4ff"/><stop offset=".36" stopColor="#6688ff"/><stop offset="1" stopColor="#2637ab"/></linearGradient>
      <linearGradient id="atlas-water" x2="1" y2="1"><stop stopColor="#98e7ff"/><stop offset="1" stopColor="#6892fa"/></linearGradient>
      <filter id="atlas-shadow" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="15"/></filter>
      <filter id="pin-shadow" x="-50%" y="-35%" width="210%" height="210%"><feDropShadow dx="2" dy="6" stdDeviation="6" floodColor="#243e99" floodOpacity=".26"/></filter>
      <pattern id="atlas-dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.15" fill="#859bdb" opacity=".45"/></pattern>
      <radialGradient id="atlas-mask-gradient"><stop stopColor="white"/><stop offset="1" stopColor="black"/></radialGradient>
      <mask id="atlas-grid-mask"><ellipse cx="328" cy="204" rx="304" ry="187" fill="url(#atlas-mask-gradient)"/></mask>
      <path id="atlas-marker" d="M0-58c-18 0-32 14-32 32C-32-8 0 22 0 22S32-8 32-26c0-18-14-32-32-32Z"/>
      <clipPath id="atlas-top"><rect width="348" height="249" rx="21"/></clipPath>
    </defs>
    <ellipse cx="330" cy="202" rx="284" ry="180" fill="url(#atlas-halo)"/><rect width="610" height="390" fill="url(#atlas-dots)" mask="url(#atlas-grid-mask)"/>
    <g fill="none" stroke="#96a9e5" strokeOpacity=".62"><ellipse cx="326" cy="261" rx="245" ry="103"/><ellipse cx="326" cy="260" rx="255" ry="111" strokeDasharray="3 7"/><path d="M123 105v28m-7-21h14M520 92v24m-6-18h12M504 321v29m-6-21h12"/></g>
    <ellipse cx="318" cy="282" rx="176" ry="46" fill="#4b60ad" opacity=".27" filter="url(#atlas-shadow)"/>
    <g transform="matrix(.96 .45 -.72 .38 243 75)">
      <rect y="52" x="20" width="348" height="249" rx="21" fill="#aabfff" opacity=".46" stroke="#f5f8ff" strokeWidth="2"/>
      <rect y="35" x="14" width="348" height="249" rx="21" fill="#c1d0ff" stroke="#f6f8ff" strokeWidth="2"/>
      <rect y="17" x="6" width="348" height="249" rx="21" fill="url(#atlas-edge)" stroke="#8097ed" strokeWidth="2"/>
      <rect width="348" height="249" rx="21" fill="url(#atlas-ground)" stroke="#fff" strokeWidth="3"/>
      <g clipPath="url(#atlas-top)">
        <path d="M-20 203c67-2 44-78 100-90s82 28 127-7 16-82 57-94 54 17 108-1" fill="none" stroke="#a9bfff" strokeWidth="28"/>
        <path d="M-20 203c67-2 44-78 100-90s82 28 127-7 16-82 57-94 54 17 108-1" fill="none" stroke="url(#atlas-water)" strokeWidth="22"/>
        <path d="M-10 41h370M-10 83h370M-10 146h370M-10 207h370M53-10v275M118-10v275m61-275v275m73-275v275m61-275v275" fill="none" stroke="#fff" strokeWidth="8" opacity=".86"/>
        <path d="M10 18h169v65h-69l-43 34H10ZM179 146h73l32-42h64v103H179Z" fill="#7c9bfd" fillOpacity=".16" stroke="#8aa1e9" strokeWidth="2" strokeLinejoin="round" strokeDasharray="5 5"/>
        <path d="M56 207h122v-61h74V83h58" fill="none" stroke="#345ee7" strokeWidth="4" strokeDasharray="7 6"/>
        <circle cx="178" cy="146" r="21" fill="#86a8ff" opacity=".47"/><circle cx="178" cy="146" r="11" fill="#4569e9" stroke="#fff" strokeWidth="3"/>
      </g>
    </g>
    {buildings.map(([x,y,w,d,h])=>{
      const px=243+.96*x-.72*y, py=75+.45*x+.38*y, a=w*.96,b=w*.45,c=-d*.72,e=d*.38
      return <g key={`${x}-${y}`} transform={`translate(${px} ${py})`} strokeLinejoin="round">
        <path d={`M${c} ${e}l${a} ${b}v${-h}l${-a} ${-b}Z`} fill="#8aa5f7" stroke="#9eb6ff"/>
        <path d={`M${a} ${b}l${c} ${e}v${-h}l${-c} ${-e}Z`} fill="#607bda" stroke="#8ba6f7"/>
        <path d={`M0 ${-h}l${a} ${b} ${c} ${e} ${-a} ${-b}Z`} fill="#e1eaff" stroke="#f9fbff" strokeWidth="1.4"/>
        {h>=28&&<path d={`M${c+4} ${e-h+10}l${a-8} ${b-3}m${8-a} 0l${a-8} ${b-3}`} fill="none" stroke="#c9d9ff" strokeWidth="1.3"/>}
      </g>
    })}
    <g transform="translate(330 198)" filter="url(#pin-shadow)"><use href="#atlas-marker" transform="translate(4 3)" fill="#293fb2"/><use href="#atlas-marker" fill="url(#atlas-pin)" stroke="#c4d8ff" strokeWidth="1.8"/><circle cy="-26" r="13" fill="#203ba3" stroke="#e7f3ff" strokeWidth="3"/><circle cy="-26" r="5" fill="#addfff"/></g>
    <g transform="translate(177 183) scale(.52)" filter="url(#pin-shadow)"><use href="#atlas-marker" fill="#f6faff" stroke="#9aafff" strokeWidth="3"/><circle cy="-26" r="12" fill="#687feb"/></g>
    <g transform="translate(446 239) scale(.51)" filter="url(#pin-shadow)"><use href="#atlas-marker" fill="#eefaff" stroke="#afdcf6" strokeWidth="3"/><circle cy="-26" r="12" fill="#227aaa"/></g>
    <g fill="#fff" stroke="#6685e5"><circle cx="123" cy="133" r="3"/><circle cx="520" cy="116" r="3"/><circle cx="504" cy="350" r="3"/></g>
  </svg>
}
function ReportSteps({step}:{step:number}){
  return <ol aria-label="Report progress" className="grid grid-cols-3 gap-1 rounded-2xl bg-[#f2f5fb] p-1.5 sm:gap-2">{['Describe','Locate','Review'].map((label,i)=><li key={label} aria-current={step===i?'step':undefined} className={`flex min-h-11 items-center justify-center gap-1.5 rounded-xl px-1 font-bold ${step===i?'bg-white text-accent shadow-sm':'text-muted'}`}><span className={`grid size-5 shrink-0 place-items-center rounded-full text-xs ${step>=i?'bg-blue-50 text-accent':'bg-white'}`}>{step>i?<Icon name="check" size={13}/>:i+1}</span>{label}</li>)}</ol>
}

export default function App(){
  const [cases,setCases]=useState(initial)
  const [role,setRole]=useState(0),[page,setPage]=useState('Overview'),[mobile,setMobile]=useState(false)
  const [district,setDistrict]=useState('Lucknow'),[locationFilter,setLocationFilter]=useState(''),[rural,setRural]=useState(false),[level,setLevel]=useState(2)
  const [query,setQuery]=useState(''),[filter,setFilter]=useState('All statuses'),[petitions,setPetitions]=useState(false)
  const [report,setReport]=useState<'Public'|'Private'|null>(null),[form,setForm]=useState(emptyForm),[step,setStep]=useState(0)
  const [prompt,setPrompt]=useState(''),[formNotice,setFormNotice]=useState(''),[routeOverride,setRouteOverride]=useState<number|null>(null)
  const stepHeading=useRef<HTMLHeadingElement>(null)
  const [open,setOpen]=useState(''),[overlay,setOverlay]=useState(''),[update,setUpdate]=useState(''),[updateType,setUpdateType]=useState(''),[toast,setToast]=useState('')
  const [caseSection,setCaseSection]=useState('Accountability'),[watchOnly,setWatchOnly]=useState(false),[directoryDept,setDirectoryDept]=useState(categories[0].office)
  const [reviewing,setReviewing]=useState(false),[reviewReason,setReviewReason]=useState('')
  const [engaged,setEngaged]=useState<Record<string,boolean>>({})
  const [feedView,setFeedView]=useState<FeedView>('Discover'),[topic,setTopic]=useState<number|null>(null),[sort,setSort]=useState('Latest')
  const [saved,setSaved]=useState<string[]>([]),[followed,setFollowed]=useState<string[]>([])
  const [draftMedia,setDraftMedia]=useState<SessionMedia[]>([]),[caseMedia,setCaseMedia]=useState<Record<string,SessionMedia[]>>({})
  const [photoFirst,setPhotoFirst]=useState(false),[join,setJoin]=useState<string|null>(null)
  const urls=useRef<string[]>([])
  const publicCases=cases.filter(c=>c.mode==='Public')
  const myCases=cases.filter(c=>c.mine)
  const current=roles[role]
  const active=cases.find(c=>c.id===open)
  const visibleCases=role===0?myCases:role===2?cases.filter(c=>c.institution):role===3||role===4?publicCases:cases
  const allowed=active&&(active.mode==='Public'||(role===0?active.mine:visibleCases.some(c=>c.id===active.id)))
  const activeDeadline=active?getDeadline(active):null
  const needsAttention=(c:Case)=>getDeadline(c).overdue||Boolean(c.escalationRequested||c.reviewRequested)
  const watchlist=visibleCases.filter(needsAttention)
  const d=districts.find(d=>d.name===district)??districts[0]
  const matches=categories.slice(0,-1).map((c,i)=>({i,term:form.title.match(c.terms)?.[0]??form.description.match(c.terms)?.[0],title:c.terms.test(form.title)})).filter(m=>m.term).sort((a,b)=>Number(b.title)-Number(a.title))
  const route=routeOverride??matches[0]?.i??categories.length-1
  const suggested=categories[route]
  const duplicate=report==='Public'&&route<categories.length-1&&publicCases.find(c=>c.status!=='Resolved'&&c.district===form.district&&c.category===route&&(!form.locality.trim()||c.locality.toLowerCase().includes(form.locality.trim().toLowerCase())))
  useEffect(()=>{if(toast){const timer=setTimeout(()=>setToast(''),4000);return()=>clearTimeout(timer)}},[toast])
  useEffect(()=>{if(step>0)stepHeading.current?.focus()},[step])
  useEffect(()=>()=>{urls.current.forEach(url=>URL.revokeObjectURL(url))},[])
  useEffect(()=>{
    const followLink=()=>{
      const id=window.location.hash.slice(1)
      if(initial.some(c=>c.id===id&&c.mode==='Public')){setPage('Public issues');setOpen(id)}
    }
    followLink()
    window.addEventListener('hashchange',followLink)
    return()=>window.removeEventListener('hashchange',followLink)
  },[])
  const navigate=(next:string)=>{setPage(next);setMobile(false);setQuery('');setFilter('All statuses');setLocationFilter('');setPetitions(false);setWatchOnly(false);if(next==='Public issues'){setFeedView('Discover');setTopic(null);setSort('Latest')}window.scrollTo(0,0)}
  const changeRole=(i:number)=>{setRole(i);setOverlay('');setOpen('');navigate('Overview')}
  function start(mode:'Public'|'Private'='Private',photo=false,description=''){
    const text=description.trimStart().slice(0,1200)
    setForm({...emptyForm,district:locationFilter||district,description:text});setDraftMedia([]);setPhotoFirst(photo);setRouteOverride(null);setFormNotice('');setReport(mode);setStep(0)
  }
  function selectMedia(files:FileList|null){
    const picked=Array.from(files??[]).filter(f=>/^(image|video)\//.test(f.type)&&f.size<=20*1024*1024).slice(0,3).map(f=>{
      const url=URL.createObjectURL(f);urls.current.push(url);return {name:f.name,url,video:f.type.startsWith('video/')}
    })
    draftMedia.forEach(item=>URL.revokeObjectURL(item.url))
    setDraftMedia(picked);setForm(prev=>({...prev,files:picked.map(f=>f.name)}))
    setFormNotice(files&&picked.length!==files.length?'Some attachments were skipped. Choose up to three photos or videos, no larger than 20 MB each.':'')
  }
  function closeReport(){draftMedia.forEach(item=>URL.revokeObjectURL(item.url));setDraftMedia([]);setReport(null)}
  function flip(list:string[],id:string){return list.includes(id)?list.filter(x=>x!==id):[...list,id]}
  async function shareCase(c:Case){
    try{const linked=initial.some(item=>item.id===c.id);const url=new URL(window.location.href);url.hash=c.id
      await navigator.clipboard.writeText(linked?url.toString():`${c.id} · ${c.title} (session-only demo)`);setToast(linked?'Demo issue link copied.':'Reference copied. This issue is visible only in this session.')
    }catch{setToast(`Share this reference: ${c.id}`)}
  }
  function edit(id:string,fn:(c:Case)=>Case){setCases(prev=>prev.map(c=>c.id===id?fn(c):c))}
  function view(id:string){setOpen(id);setUpdate('');setUpdateType('');setCaseSection('Accountability');setReviewing(false);setReviewReason('')}
  function viewPublic(id:string,activity=false){view(id);if(activity)setCaseSection('Activity & actions')}
  function recordEvent(id:string,label:string,text:string,change:Partial<Case>={}){
    edit(id,c=>({...c,...change,updates:[...c.updates,{label,text,date:new Date().toISOString()}]}))
  }
  function submit(e:FormEvent){
    e.preventDefault();if(!report)return
    if(step===0){
      const description=form.description.trim()
      if(description.length<12){setFormNotice('Add a few more words about what happened so the office can understand the issue.');return}
      const summary=description.split(/[.!?\n]/)[0].trim()||description
      setForm({...form,description,title:form.title.trim()||(summary.length>92?`${summary.slice(0,89).trimEnd()}…`:summary)})
      setFormNotice('');setStep(1);return
    }
    if(step===1){setFormNotice('');setStep(2);return}
    const id=`LS-${String(Date.now()).slice(-7)}`
    if(!form.title.trim()){setFormNotice('Enter a short title for this report.');return}
    setCases(prev=>[{...form,title:form.title.trim(),locality:form.locality.trim(),petition:report==='Public'&&form.petition,id,mode:report,category:route,department:suggested.office,status:'Submitted',supporters:0,votes:0,signatures:0,complaints:1,mine:true,date:new Date().toISOString(),updates:[]},...prev])
    if(draftMedia.length)setCaseMedia(prev=>({...prev,[id]:draftMedia}))
    if(report==='Public')navigate('Public issues')
    setPrompt('');setDraftMedia([]);setReport(null);view(id);setToast(`Grievance ${id} submitted for this session.`)
  }
  function toggle(c:Case,key:'supporters'|'votes'|'signatures'|'complaints'){
    const token=c.id+key
    if(key==='complaints'&&(engaged[token]||c.mine)){setToast('Your complaint is already counted for this issue.');return}
    const on=!engaged[token];setEngaged({...engaged,[token]:on})
    edit(c.id,item=>({...item,[key]:item[key]+(on?1:-1),...(key==='complaints'?{mine:true,updates:[...item.updates,{label:'Related complaint registered',text:'A citizen reported experiencing the same issue.',date:new Date().toISOString()}]}:{})}))
  }
  function addUpdate(e:FormEvent,c:Case){e.preventDefault();if(!update.trim())return;const label=updateType|| (role===0?'Public comment':(role===1||role===5)?'Official response':current.action);recordEvent(c.id,label,update.trim(),label==='Action taken report'?{status:'Resolved',escalationRequested:false,reviewRequested:false}:{});setUpdate('');setToast('Update added.')}
  const filtered=(items:Case[],area=locationFilter)=>items.filter(c=>(filter==='All statuses'||c.status===filter)&&(!area||c.district===area)&&(!petitions||c.petition)&&(!watchOnly||needsAttention(c))&&`${c.title} ${c.id} ${c.locality} ${c.department}`.toLowerCase().includes(query.trim().toLowerCase()))
  const feedCases=filtered(publicCases).filter(c=>(topic===null||c.category===topic)&&
    (feedView==='My district'?c.district===district:feedView==='Following'?followed.includes(c.id):feedView==='Saved'?saved.includes(c.id):feedView==='Resolved'?c.status==='Resolved':true))
    .sort((a,b)=>sort==='Most reported'?b.complaints-a.complaints:sort==='Most supported'?b.supporters-a.supporters:b.date.localeCompare(a.date))
  const impactCases=publicCases.filter(c=>c.status==='Resolved')
  const selectFeed=(next:FeedView)=>{setFeedView(next);setLocationFilter('');setTopic(null);setFilter('All statuses');setPetitions(false)}
  const mediaInput=<div className={`grid gap-2 rounded-xl border border-dashed border-blue-200 bg-[#f7f9ff] p-4 ${photoFirst?'order-first':''}`}><label className="grid gap-2 font-bold"><span className="flex items-center gap-2"><Icon name="camera" size={20}/> Add photos or videos <span className="font-normal text-muted">(optional)</span></span><input type="file" multiple accept="image/*,video/*" className={input} onChange={e=>selectMedia(e.target.files)}/></label><p className="text-muted">Up to 3 files, 20 MB per file. Media is previewed in this browser only. For public posts, avoid faces, addresses, and number plates.</p>{draftMedia.length>0&&<><div className="overflow-hidden rounded-lg border border-line"><IssueMedia key={draftMedia.map(x=>x.url).join(',')} media={draftMedia} title="your draft"/></div><button type="button" className={`${secondary} justify-self-start`} onClick={()=>selectMedia(null)}>Remove attachments</button></>}</div>
  const rows=(items:Case[])=>items.length?items.map(c=><button key={c.id} onClick={()=>view(c.id)} className="grid min-h-[79px] w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 border-t border-line px-4 py-3 text-left hover:bg-slate-50 sm:px-5"><span className={`grid size-10 place-items-center rounded-[10px] ${categories[c.category].color}`}><Icon name={c.mode==='Private'?'lock':categories[c.category].icon} size={18}/></span><span className="min-w-0"><span className="block font-bold">{c.title}</span><span className="mt-1 flex flex-wrap items-center gap-x-2 text-muted"><span>{c.locality||c.district}</span><span aria-hidden="true">·</span><span>{c.mode==='Public'?`${c.supporters} supporters`:c.id}</span></span></span><span className="flex flex-col items-end gap-1"><Status status={c.status}/><span className="text-xs font-medium text-muted">{c.mode==='Public'?`${c.complaints} complaints`:shortDate(c.date)}</span></span></button>):<p className="border-t border-line p-6 text-muted">No matching grievances. Try another search or filter.</p>
  const sectionHeading=(title:string,subtitle:string,action?:ReactNode)=><div className="flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-display text-lg font-extrabold tracking-tight">{title}</h2><p className="mt-1 text-muted">{subtitle}</p></div>{action}</div>
  const selectDistrict=(name:string)=>{setDistrict(name);setLocationFilter(name)}
  const controls=<div className="flex flex-wrap gap-2 p-4"><label className="relative min-w-[180px] flex-1"><span className="sr-only">Search grievances</span><span className="absolute left-3 top-3 text-muted"><Icon name="search" size={18}/></span><input className={`${input} pl-9`} placeholder="Search title or reference ID" value={query} onChange={e=>setQuery(e.target.value)}/></label><select aria-label="Filter by district" className={`${input} w-auto max-w-full`} value={locationFilter} onChange={e=>setLocationFilter(e.target.value)}><option value="">All districts</option>{districts.map(x=><option key={x.name}>{x.name}</option>)}</select><select aria-label="Filter by status" className={`${input} w-auto`} value={filter} onChange={e=>setFilter(e.target.value)}><option>All statuses</option>{statusOptions.map(x=><option key={x}>{x}</option>)}</select>{page==='Public issues'&&<button aria-pressed={petitions} className={petitions?primary:secondary} onClick={()=>setPetitions(!petitions)}>Petitions only</button>}</div>
  const metrics=[['Total cases',visibleCases.length,'file'],['Active cases',visibleCases.filter(c=>c.status!=='Resolved').length,'layers'],['Resolved',visibleCases.filter(c=>c.status==='Resolved').length,'check'],['Escalated',visibleCases.filter(c=>c.status==='Escalated').length,'flag']] as const
  const hierarchy=[['State','Uttar Pradesh'],['Division',d.division],['District',d.name],...(rural?[['Tehsil',d.rural[0]],['Block',d.rural[1]],['Gram Panchayat',d.rural[2]],['Ward',d.rural[3]],['Village',d.rural[4]]]:[['Tehsil / Subdivision',d.tehsil],['Municipality / Authority',d.municipality],['Zone / Work circle',d.zone],['Ward / Sector',d.ward],['Locality',d.locality]])]
  return <div className="min-h-screen">
    {mobile&&<button aria-label="Close navigation" onClick={()=>setMobile(false)} className="fixed inset-0 z-30 bg-slate-950/40 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[244px] flex-col border-r border-line bg-white transition-transform lg:translate-x-0 ${mobile?'translate-x-0':'-translate-x-full'}`}>
      <div className="flex h-[74px] shrink-0 items-center gap-3 border-b border-line px-5"><div className="grid size-10 place-items-center rounded-[11px] bg-[#18346b] text-white"><Icon name="logo" size={24}/></div><div><div className="font-display text-[20px] font-extrabold tracking-tight">LokSetu<span className="text-blue-600">.</span></div><div className="text-xs font-bold text-muted">Governance Platform</div></div></div>
      <div className="flex-1 overflow-y-auto px-3 py-5"><button onClick={()=>setOverlay('workspace')} className="mb-7 flex min-h-14 w-full items-center gap-2.5 rounded-[10px] border border-line bg-[#f7f9fd] px-2.5 py-2 text-left hover:bg-blue-50"><span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#e9efff] text-accent"><Icon name={current.icon} size={17}/></span><span className="min-w-0 flex-1"><span className="block font-bold leading-tight">{current.name}{role===0?' Workspace':''}</span><span className="text-xs text-muted">Switch workspace</span></span><Icon name="down" size={14}/></button>
        <p className="mb-2 px-3 text-xs font-extrabold tracking-[.12em] text-muted uppercase">Workspace</p>
        {(role===0?navigation:[navigation[0],['Case queue','file'],...navigation.slice(2),['Analytics','chart']]).map(([name,icon])=><button aria-current={page===name?'page':undefined} key={name} onClick={()=>navigate(name)} className={`mb-1 flex min-h-11 w-full items-center gap-3 rounded-[9px] px-3 text-left font-bold ${page===name?'bg-[#eaf0ff] text-[#1b49c0]':'text-muted hover:bg-slate-50'}`}><Icon name={icon} size={18}/>{name==='Public issues'?'Community feed':name}</button>)}
        <p className="mt-7 mb-2 px-3 text-xs font-extrabold tracking-[.12em] text-muted uppercase">Resources</p>
        <button onClick={()=>setOverlay('help')} className="flex min-h-11 w-full items-center gap-3 rounded-[9px] px-3 text-left font-bold text-muted hover:bg-slate-50"><Icon name="help" size={18}/> Help & guidance</button>
      </div>
      <div className="border-t border-line p-4"><div className="flex items-center gap-2 font-bold"><span className="size-2 rounded-full bg-emerald-600"/> Uttar Pradesh, India</div><p className="mt-1 pl-4 text-xs text-muted">Demonstration environment</p></div>
    </aside>
    <div className="lg:ml-[244px]">
      <header className="flex h-[74px] items-center justify-between gap-2 border-b border-line bg-white px-4 sm:px-7 xl:px-9"><div className="flex min-w-0 items-center gap-2 text-muted"><button onClick={()=>setMobile(!mobile)} aria-label="Open navigation" aria-expanded={mobile} className="grid size-11 shrink-0 place-items-center rounded-lg lg:hidden"><Icon name="menu"/></button><span className="hidden sm:inline">{role===0?'Citizen workspace':current.name}</span><span className="hidden sm:inline"><Icon name="chevron" size={14}/></span><span className="truncate font-bold text-ink">{page}</span></div><div className="flex shrink-0 items-center gap-1.5 sm:gap-3"><button onClick={()=>setOverlay('location')} className="hidden min-h-11 items-center gap-2 rounded-lg px-2 font-bold text-muted hover:bg-slate-50 md:flex"><Icon name="pin" size={17}/>Uttar Pradesh<Icon name="down" size={14}/></button><button onClick={()=>setOverlay('notifications')} className="relative grid size-11 place-items-center rounded-lg border border-line text-muted hover:bg-slate-50" aria-label="Notifications"><Icon name="bell" size={18}/><span className="absolute right-2.5 top-2.5 size-1.5 rounded-full bg-accent"/></button><button onClick={()=>setOverlay('workspace')} className="flex min-h-11 items-center gap-2 rounded-lg pl-1.5 pr-1 hover:bg-slate-50" aria-label="Profile and workspaces"><span className="grid size-9 place-items-center rounded-full bg-[#e9efff] font-extrabold text-[#244aac]">AS</span><span className="hidden text-left leading-tight xl:block"><b className="block">Ananya Sharma</b><span className="text-xs text-muted">Demo profile</span></span></button></div></header>
      <main className={`mx-auto flex max-w-[1550px] flex-col gap-6 px-4 py-6 sm:px-7 xl:px-9 ${role===0?'max-md:pb-24':''}`}>
        {page==='Overview'&&role===0?<><div className="flex flex-wrap items-end justify-between gap-3"><div><p className="mb-1.5 text-xs font-extrabold tracking-[.16em] text-accent uppercase">Citizen workspace</p><h1 className="font-display text-[clamp(1.75rem,3.5vw,2.3rem)] leading-tight font-extrabold tracking-[-.05em]">Welcome, Ananya.</h1></div><button onClick={()=>setOverlay('location')} className={`${secondary} !rounded-full text-muted`}><Icon name="pin" size={16}/>{district}, UP<Icon name="down" size={14}/></button></div>
          <section className="relative isolate grid overflow-hidden rounded-[26px] border border-[#d9e3fb] bg-[linear-gradient(116deg,#ffffff_6%,#f5f7ff_42%,#e8edff_74%,#d9e4ff)] shadow-[0_20px_42px_-36px_#324a93] md:grid-cols-[.95fr_1.05fr]">
            <div className="relative z-10 px-5 pt-6 pb-3 sm:px-8 sm:pt-8 md:pb-8 xl:px-9 xl:py-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#d5dff9] bg-white px-3 py-1.5 text-xs font-extrabold tracking-wider text-accent uppercase"><Icon name="map" size={15}/> Uttar Pradesh civic atlas</span>
              <h2 className="mt-4 font-display text-[clamp(2.05rem,4.2vw,4rem)] leading-[1.06] font-extrabold tracking-[-.067em] text-[#111a36]">See an issue?<br/><span className="text-[#254cc3]">Put it on the map.</span></h2>
              <p className="mt-3 max-w-[350px] text-muted sm:text-base">Report what needs attention, see who’s responsible, and follow what happens next.</p>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <button onClick={()=>start('Public',true)} className={`${primary} !rounded-xl shadow-[0_6px_12px_#244ec833]`}><Icon name="plus" size={19}/> Report an issue</button>
                <button onClick={()=>{navigate('Issue map');setLocationFilter(district)}} className={`${secondary} !rounded-xl`}><Icon name="map" size={17}/> Explore map</button>
              </div>
              <p className="mt-4 flex items-center gap-2 text-muted"><Icon name="lock" size={15}/> Private grievances never appear on the public map.</p>
            </div>
            <div className="relative mx-auto h-[235px] w-full max-w-[620px] sm:h-[290px] md:h-auto md:min-h-[330px]">
              <div className="absolute inset-0 md:-inset-y-3 md:-right-3 md:-left-7"><CivicAtlas/></div>
              <div className="pointer-events-none absolute right-3 bottom-3 rounded-full border border-white bg-[#f8faff] px-3 py-1.5 text-xs font-bold text-[#455781] shadow-sm sm:right-5 sm:bottom-4">Illustrative 3D view</div>
            </div>
          </section>
          <section aria-label="Quick actions" className="grid gap-3 md:grid-cols-3">{[
            {icon:'lock',title:'Report privately',desc:'For personal or sensitive concerns.',color:'from-[#f4f8ff] to-[#dbe7ff] text-blue-800',run:()=>start('Private')},
            {icon:'users',title:'Community feed',desc:'See what neighbors are reporting.',color:'from-[#f1fefa] to-[#cceee5] text-emerald-800',run:()=>navigate('Public issues')},
            {icon:'layers',title:'Find responsible offices',desc:'Browse officers and elected roles by area.',color:'from-[#faf6ff] to-[#e8ddff] text-violet-800',run:()=>{navigate('Jurisdiction directory');setRural(false);setLevel(6)}},
          ].map(({icon,title,desc,color,run})=><button key={icon} onClick={run} className={`${panel} flex min-h-[96px] items-center gap-3 !rounded-[19px] p-4 text-left transition-colors hover:border-blue-300 hover:bg-[#fcfdff] xl:px-5`}><span className={`grid size-11 shrink-0 place-items-center rounded-[13px] border border-white bg-linear-to-br shadow-[0_2px_5px_#344a7f21,inset_0_-2px_4px_#5265a014] ${color}`}><Icon name={icon} size={20}/></span><span className="min-w-0 flex-1"><span className="block font-display font-extrabold">{title}</span><span className="mt-1 block leading-snug text-muted">{desc}</span></span><span className="text-muted"><Icon name="chevron" size={16}/></span></button>)}</section>
          <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
            <section className={`${panel} overflow-hidden !rounded-[20px]`}><div className="px-4 py-3.5 sm:px-5">{sectionHeading('My cases','See who owns the next step.',<button onClick={()=>navigate('My grievances')} className="flex min-h-11 items-center gap-1.5 font-bold text-accent">View all <Icon name="arrow" size={16}/></button>)}</div>
              {myCases.slice(0,2).map(c=><button key={c.id} className="flex min-h-[78px] w-full flex-wrap items-center gap-3 border-t border-line px-4 py-3 text-left hover:bg-slate-50 sm:px-5" onClick={()=>view(c.id)}><span className={`grid size-10 shrink-0 place-items-center rounded-xl ${categories[c.category].color}`}><Icon name={c.mode==='Private'?'lock':categories[c.category].icon} size={17}/></span><span className="min-w-[120px] flex-1"><b className="block break-words">{c.title}</b><span className="mt-0.5 block text-muted">{c.department}</span></span><Status status={c.status}/></button>)}
              <div className="flex flex-wrap justify-between gap-2 border-t border-line bg-[#f8faff] px-4 py-3 text-muted sm:px-5"><span><b className="text-ink">{myCases.filter(c=>c.status!=='Resolved').length}</b> active</span><span><b className="text-ink">{myCases.filter(needsAttention).length}</b> need attention</span></div>
            </section>
            <section className={`${panel} !rounded-[20px] p-4 sm:px-5`}>{sectionHeading('Public issue map','Tap a district to explore its reports.',<span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-accent">Sample data</span>)}<div className="mt-3"><DistrictMap selected={district} onSelect={name=>{navigate('Issue map');selectDistrict(name)}}/></div></section>
          </div>
          <div className="grid items-start gap-4 lg:grid-cols-[1.15fr_1fr]">
            <section className={`${panel} overflow-hidden !rounded-[20px]`}><div className="p-4 sm:px-5">{sectionHeading('From the community feed','Follow local reports and see what gets fixed.',<button onClick={()=>navigate('Public issues')} className="flex min-h-11 items-center gap-1.5 font-bold text-accent">Open feed <Icon name="arrow" size={16}/></button>)}</div>{rows(publicCases.slice(0,2))}</section>
            <section className="rounded-[20px] border border-[#dce6ff] bg-[linear-gradient(125deg,#f0f5ff,#f5f1ff)] p-5"><span className="grid size-10 place-items-center rounded-xl border border-white bg-white text-accent shadow-sm"><Icon name="sparkle" size={19}/></span><h2 className="mt-3 font-display text-lg font-extrabold">Not sure where to start?</h2><p className="mt-1 text-muted">Describe what happened. The demo assistant suggests a department and explains why, so you can review the route before submitting.</p>
              <form onSubmit={e=>{e.preventDefault();start('Private',false,prompt)}} className="mt-3 flex flex-wrap items-center gap-2"><label className="min-w-[150px] flex-1"><span className="sr-only">Describe your issue</span><input maxLength={1200} value={prompt} onChange={e=>setPrompt(e.target.value)} className={input} placeholder="e.g. A streetlight is out"/></label><button className={primary}>Start draft <Icon name="arrow" size={16}/></button></form>
            </section>
          </div>
        </>:page==='Public issues'?<>
          <section className="relative isolate overflow-hidden rounded-[26px] bg-[linear-gradient(110deg,#101629,#222d58)] px-5 py-6 text-white sm:px-7"><HeroArt/><div className="relative flex flex-wrap items-end justify-between gap-4"><div><p className="flex items-center gap-2 text-xs font-bold tracking-[.15em] text-[#d4e2ff] uppercase"><Icon name="pin" size={15}/> Uttar Pradesh · Public square</p><h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,2.8rem)] font-extrabold tracking-[-.055em]">Community feed</h1><p className="mt-2 max-w-lg text-[#d7e4fc]">See what neighbors are reporting, add your experience, and follow what officials do next.</p></div>{role===0&&<button className={`${btn} !rounded-xl bg-white text-[#173568] hover:bg-blue-50`} onClick={()=>start('Public',true)}><Icon name="camera" size={19}/> Create a report</button>}</div></section>
          <section aria-label="Explore issue topics" className={`${panel} p-4 sm:px-5`}><div className="flex flex-wrap gap-x-3 gap-y-2 sm:gap-x-5">
            {role===0&&<button onClick={()=>start('Public',true)} className="flex w-[74px] flex-col items-center gap-1.5 py-1 font-bold text-accent"><span className="grid size-14 place-items-center rounded-full border-2 border-dashed border-blue-400 bg-blue-50"><Icon name="plus" size={23}/></span>Report</button>}
            {topics.map((label,i)=><button key={label} aria-pressed={topic===i} onClick={()=>setTopic(topic===i?null:i)} className={`flex w-[74px] flex-col items-center gap-1.5 rounded-xl py-1 text-center font-bold ${topic===i?'bg-blue-50 text-accent':'hover:bg-slate-50'}`}><span className={`grid size-14 place-items-center rounded-full border-2 ${topic===i?'border-accent':'border-[#a4bcf3]'} bg-white p-0.5`}><span className={`grid size-full place-items-center rounded-full ${categories[i].color}`}><Icon name={i===3?'bolt':categories[i].icon} size={21}/></span></span>{label}</button>)}
            <button onClick={()=>selectFeed(feedView==='Resolved'?'Discover':'Resolved')} aria-pressed={feedView==='Resolved'} className="flex w-[74px] flex-col items-center gap-1.5 rounded-xl py-1 text-center font-bold text-emerald-900 hover:bg-emerald-50"><span className="grid size-14 place-items-center rounded-full border-2 border-emerald-400 bg-white p-0.5"><span className="grid size-full place-items-center rounded-full bg-emerald-50"><Icon name="check" size={22}/></span></span>Impact</button>
          </div></section>
          <div className="grid min-w-0 items-start gap-5 xl:grid-cols-[minmax(0,1fr)_310px]">
            <section aria-label="Public reports" className="grid min-w-0 gap-4">
              {role===0&&<div className={`${panel} flex flex-wrap items-center gap-2 p-3`}><div className="grid size-10 shrink-0 place-items-center rounded-full bg-[#e9efff] font-extrabold text-[#244aac]" aria-hidden="true">AS</div><button onClick={()=>start('Public')} className="min-h-11 min-w-36 flex-1 rounded-full bg-slate-100 px-4 text-left font-bold text-muted hover:bg-blue-50">What needs attention in your area?</button><button onClick={()=>start('Public',true)} aria-label="Report with a photo or video" className={`${secondary} size-11 !px-0 text-accent`}><Icon name="camera" size={18}/></button></div>}
              <div className={panel}><div role="group" aria-label="Feed view" className="flex flex-wrap gap-1 border-b border-line p-2">{feedViews.map(v=><button aria-pressed={feedView===v} key={v} className={`${btn} !px-3 ${feedView===v?'bg-blue-50 text-accent':'text-muted hover:bg-slate-50'}`} onClick={()=>selectFeed(v)}>{v}</button>)}</div>
                {controls}<div className="flex flex-wrap items-center justify-between gap-2 border-t border-line px-4 py-2"><span role="status" className="text-muted">{feedCases.length} {feedCases.length===1?'report':'reports'}{topic!==null?` · ${topics[topic]}`:''}{feedView==='My district'?` · ${district}`:''}</span><select aria-label="Sort reports" className={`${input} w-auto max-w-full`} value={sort} onChange={e=>setSort(e.target.value)}><option>Latest</option><option>Most reported</option><option>Most supported</option></select></div>
              </div>
              {feedCases.length?feedCases.map(c=><FeedPost key={c.id} issue={c} media={caseMedia[c.id]??[]} supported={Boolean(engaged[c.id+'supporters'])} saved={saved.includes(c.id)} following={followed.includes(c.id)} onSupport={()=>toggle(c,'supporters')} onSave={()=>setSaved(prev=>flip(prev,c.id))} onFollow={()=>setFollowed(prev=>flip(prev,c.id))} onShare={()=>void shareCase(c)} onOpen={activity=>viewPublic(c.id,activity)} onAffected={()=>c.mine?setToast('Your complaint is already counted for this issue.'):setJoin(c.id)}/>):<div className={`${panel} grid justify-items-center gap-3 p-7 text-center`}><Icon name={feedView==='Saved'?'bookmark':feedView==='Following'?'bell':'search'} size={23}/><h2 className="font-display font-extrabold">No reports in this view</h2><p className="text-muted">{feedView==='Saved'?'Bookmark a public issue to find it here.':feedView==='Following'?'Follow a report to keep its progress in one place.':'Try another district, topic, or search.'}</p><button className={secondary} onClick={()=>{selectFeed('Discover');setQuery('')}}>Back to Discover</button></div>}
            </section>
            <aside className="grid gap-4">
              <section className={`${panel} p-4`}>{sectionHeading('Your local lens','Choose which district to follow.')}<label className="mt-3 block"><span className="sr-only">Set my district</span><select value={district} onChange={e=>{setDistrict(e.target.value);selectFeed('My district')}} className={input}>{districts.map(x=><option key={x.name}>{x.name}</option>)}</select></label><div className="mt-3"><DistrictMap selected={district} onSelect={name=>{setDistrict(name);selectFeed('My district')}}/></div><button onClick={()=>navigate('Issue map')} className="mt-1 inline-flex min-h-11 items-center gap-2 font-bold text-accent">Open issue map <Icon name="arrow" size={16}/></button></section>
              <section className={`${panel} p-4`}><div className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-lg bg-emerald-50 text-emerald-800"><Icon name="check" size={19}/></span><h2 className="font-display text-lg font-extrabold">Community impact</h2></div><p className="my-3 text-muted">{impactCases.length} {impactCases.length===1?'public case closed':'public cases closed'} in this demo. See what the department recorded.</p>{impactCases.slice(0,2).map(c=><button key={c.id} onClick={()=>viewPublic(c.id,true)} className="flex min-h-11 w-full items-center justify-between gap-2 border-t border-line py-2 text-left font-bold text-accent">{c.title}<Icon name="chevron" size={16}/></button>)}</section>
              <section className="rounded-xl border border-blue-100 bg-[#ecf2ff] p-4"><h2 className="flex items-center gap-2 font-display font-extrabold"><Icon name="lock" size={17}/> Keep personal matters private</h2><p className="mt-2 text-muted">Public posts are for shared issues. Support shows agreement; “I’m also affected” adds a separate complaint. Neither replaces the department’s handling process.</p>{role===0&&<button className="mt-1 inline-flex min-h-11 items-center gap-2 font-bold text-accent" onClick={()=>start('Private')}>File a private grievance <Icon name="arrow" size={16}/></button>}</section>
            </aside>
          </div>
        </>:<>
          <div className="flex flex-wrap items-end justify-between gap-3"><div><div className="mb-2 text-xs font-extrabold tracking-[.14em] text-accent uppercase">{current.name} workspace</div><h1 className="font-display text-3xl font-extrabold tracking-tight">{page==='Overview'?`${current.name} dashboard`:page}</h1><p className="mt-2 text-muted">{page==='Overview'?current.description:({'My grievances':'Track reports and responses using your reference ID.','Public issues':'Explore community reports and petitions across Uttar Pradesh.','Issue map':'Select a district to explore its public cases.','Jurisdiction directory':'Browse sample urban and rural jurisdictions and their responsible offices.','Case queue':current.description,'Analytics':'Review status and resolution across cases in this workspace.'}[page])}</p></div>{role===0&&<button className={primary} onClick={()=>start(page==='Public issues'?'Public':'Private')}><Icon name="plus" size={18}/> Report an issue</button>}</div>
          {(page==='Overview'||page==='Analytics')&&<div className="grid grid-cols-2 gap-3 xl:grid-cols-4">{metrics.map(([label,n,icon])=><div key={label} className={`${panel} p-4 sm:p-5`}><span className="grid size-10 place-items-center rounded-lg bg-blue-50 text-accent"><Icon name={icon}/></span><p className="mt-4 font-display text-3xl font-extrabold">{n}</p><p className="mt-1 text-muted">{label}</p></div>)}</div>}
          {(role===1||role===3||role===5)&&['Overview','Case queue','Analytics'].includes(page)&&<section className={`${panel} flex flex-wrap items-center justify-between gap-4 border-l-4 border-l-accent p-4 sm:p-5`}><div className="flex items-start gap-3"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-accent"><Icon name="flag" size={18}/></span><div><h2 className="font-display font-extrabold">Accountability watchlist <span className="ml-1 rounded-full bg-blue-50 px-2 py-1 text-xs text-accent">{watchlist.length}</span></h2><p className="mt-1 text-muted">Overdue first responses, pending escalations, and disputed closures.</p></div></div><button aria-pressed={page==='Case queue'&&watchOnly} className={page==='Case queue'&&watchOnly?primary:secondary} onClick={()=>{if(page==='Case queue')setWatchOnly(!watchOnly);else{navigate('Case queue');setWatchOnly(true)}}}>{page==='Case queue'&&watchOnly?'Show all cases':'View watchlist'}<Icon name="arrow" size={16}/></button></section>}
          {page==='Analytics'?<div className="grid gap-4 md:grid-cols-2">{[['Cases by status',statusOptions.map(s=>[s,visibleCases.filter(c=>c.status===s).length] as const)],['Cases by district',districts.map(x=>[x.name,visibleCases.filter(c=>c.district===x.name).length] as const)]].map(([heading,entries])=><section key={String(heading)} className={`${panel} p-5`}><h2 className="mb-4 font-display text-lg font-extrabold">{heading as string}</h2>{(entries as (readonly [string,number])[]).map(([label,n])=><div key={label} className="mb-4"><div className="mb-1 flex justify-between"><span>{label}</span><b>{n}</b></div><div className="h-2 overflow-hidden rounded-full bg-blue-50"><div className="h-full rounded-full bg-accent" style={{width:`${100*n/Math.max(visibleCases.length,1)}%`}}/></div></div>)}</section>)}</div>:null}
          {page==='Issue map'&&<div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
            <section className={`${panel} !rounded-[20px] p-4 sm:p-5`}><div className="mb-4">{sectionHeading('District view','Select a marker to browse the associated public reports.',<button className={secondary} onClick={()=>setLocationFilter('')}>Show all districts</button>)}</div>
              <DistrictMap selected={locationFilter} onSelect={selectDistrict} counts={Object.fromEntries(districts.map(x=>[x.name,filtered(publicCases,x.name).length]))} large/>
            </section>
            <section className={`${panel} !rounded-[20px] p-5`}><span className="grid size-10 place-items-center rounded-xl bg-blue-50 text-accent"><Icon name="pin" size={20}/></span><p className="mt-3 text-xs font-bold tracking-wider text-accent uppercase">Selected area</p><h2 className="mt-1 font-display text-xl font-extrabold">{locationFilter||'Uttar Pradesh'}</h2><p className="mt-1 text-muted">{filtered(publicCases).length} matching public reports. Private case locations are not shown.</p><label className="mt-4 grid gap-1.5 font-bold">District<select className={input} value={locationFilter} onChange={e=>e.target.value?selectDistrict(e.target.value):setLocationFilter('')}><option value="">All districts</option>{districts.map(x=><option key={x.name}>{x.name}</option>)}</select></label>
              <button onClick={()=>{navigate('Jurisdiction directory');setLevel(2)}} className="mt-3 flex min-h-11 items-center gap-2 font-bold text-accent">Browse offices in {district} <Icon name="arrow" size={16}/></button>
              <p className="mt-2 border-t border-line pt-3 text-muted">Markers represent district totals, not exact locations or verified boundaries.</p>
            </section>
          </div>}
          {page==='Jurisdiction directory'&&<div className="grid items-start gap-4 xl:grid-cols-[1.35fr_1fr]"><section className={`${panel} !rounded-[20px] p-4 sm:p-5`}><DistrictMap selected={district} onSelect={selectDistrict} large/></section><section className={`${panel} !rounded-[20px] p-5`}><h2 className="mb-3 font-display text-lg font-extrabold">Administrative hierarchy</h2><select aria-label="Select district" className={input} value={district} onChange={e=>selectDistrict(e.target.value)}>{districts.map(x=><option key={x.name}>{x.name}</option>)}</select><div className="my-3 flex gap-2">{['Urban','Rural'].map((m,i)=><button key={m} aria-pressed={rural===Boolean(i)} onClick={()=>{setRural(Boolean(i));setLevel(2)}} className={rural===Boolean(i)?primary:secondary}>{m}</button>)}</div><ol>{hierarchy.map(([label,value],i)=><li key={label}><button aria-pressed={level===i} onClick={()=>setLevel(i)} className={`flex min-h-11 w-full flex-wrap items-center justify-between gap-x-2 rounded-md px-2 text-left ${level===i?'bg-blue-50 text-accent':'hover:bg-slate-50'}`}><span className="text-muted">{label}</span><b>{value}</b></button></li>)}</ol><div className="mt-3 rounded-lg bg-slate-50 p-3"><b>Offices for {hierarchy[level][1]}</b><p className="mt-1 text-muted">{level===0?'State grievance cell':level===1?`${d.division} Divisional Commissioner`:level<=3?`${d.name} District Grievance Cell`:rural?`${d.rural[1]} development office`:d.municipality}</p><p className="mt-1 text-muted">Representative contact: {level<3?'constituency liaison desk':rural?'Gram Panchayat representative or MLA office':'ward councillor or MLA office'} (demo)</p></div></section></div>}
          {page==='Jurisdiction directory'&&<div className="grid gap-3"><label className="grid max-w-sm gap-1.5 font-bold">Service department <select className={input} value={directoryDept} onChange={e=>setDirectoryDept(e.target.value)}>{categories.map(x=><option key={x.office}>{x.office}</option>)}</select></label><Accountability record={{district:d.name,locality:level>=5?(rural?d.rural[4]:d.ward):'',department:directoryDept,rural}}/></div>}
          {!['Analytics','Jurisdiction directory'].includes(page)&&<section className={panel}><div className="px-4 pt-4">{sectionHeading(watchOnly?'Cases needing attention':page==='Issue map'?'Public reports on the map':page==='Overview'?'Recent cases':page==='Public issues'?'Community reports and petitions':'Grievance records','Use the filters to narrow results.')}</div>{controls}{rows(filtered(page==='Public issues'||page==='Issue map'?publicCases:visibleCases))}</section>}
        </>}
        <footer className="flex flex-wrap justify-between gap-2 border-t border-line py-3 text-xs font-medium text-muted"><span>LokSetu · Public Governance & Grievance Management</span><span>Sample data · Session only</span></footer>
      </main>
    </div>
    {role===0&&<nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-line bg-white px-1 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_20px_#172b4810] md:hidden">{[['Overview','grid','Home'],['Public issues','users','Feed'],['Report','plus','Report'],['My grievances','file','My cases']].map(([target,icon,label])=><button key={target} aria-current={page===target?'page':undefined} onClick={()=>target==='Report'?start(page==='Public issues'?'Public':'Private'):navigate(target)} className={`flex min-h-14 flex-col items-center justify-center gap-1 font-bold ${page===target||target==='Report'?'text-accent':'text-muted'}`}><Icon name={icon} size={18}/>{label}</button>)}</nav>}
    {report&&<Modal title="LokSetu Assistant" close={closeReport}><form onSubmit={submit} className="grid gap-4">
      <ReportSteps step={step}/>
      <div><h3 tabIndex={-1} ref={stepHeading} className="font-display text-[1.45rem] font-extrabold tracking-tight">{['What happened?','Where did this happen?','Check your report'][step]}</h3><p className="mt-1 text-muted">{['Start with the facts you know. The assistant will suggest a title and category.','Your district helps identify the right office. A public landmark is enough.','Check the audience, details, and suggested route before submitting.'][step]}</p></div>
      {step===0&&<><div className="grid gap-3">{photoFirst&&mediaInput}<label className="grid gap-2 font-bold">Describe the issue<textarea required rows={4} maxLength={1200} className={`${input} !rounded-xl`} placeholder="For example: The streetlight outside the market has been out since Monday." value={form.description} onChange={e=>{setForm({...form,description:e.target.value});setRouteOverride(null);setFormNotice('')}}/></label>
        {!form.description.trim()&&<div className="flex flex-wrap gap-2">{starters.map(x=><button key={x.label} type="button" className={secondary} onClick={()=>setForm({...form,description:x.text})}><Icon name={x.icon} size={16}/>{x.label}</button>)}</div>}
        {!photoFirst&&mediaInput}</div></>}
      {step===1&&<><div className="grid gap-3 sm:grid-cols-2"><label className="grid gap-1.5 font-bold">District<select className={input} value={form.district} onChange={e=>setForm({...form,district:e.target.value})}>{districts.map(x=><option key={x.name}>{x.name}</option>)}</select></label><label className="grid gap-1.5 font-bold">Area type<select className={input} value={form.rural?'Rural':'Urban'} onChange={e=>setForm({...form,rural:e.target.value==='Rural'})}><option>Urban</option><option>Rural</option></select></label></div>
        <label className="grid gap-1.5 font-bold">Locality or landmark <span className="font-normal text-muted">Optional. Avoid personal addresses.</span><input className={input} maxLength={100} value={form.locality} placeholder="e.g. Gomti Nagar market" onChange={e=>setForm({...form,locality:e.target.value})}/></label>
        <fieldset className="grid gap-2"><legend className="mb-2 font-bold">Who should see this?</legend><div className="grid gap-2 sm:grid-cols-2">{(['Private','Public'] as const).map(mode=><button type="button" key={mode} aria-pressed={mode===report} className={`flex min-h-16 items-start gap-2.5 rounded-xl border p-3 text-left ${mode===report?'border-accent bg-blue-50 text-accent':'border-line text-ink hover:bg-slate-50'}`} onClick={()=>setReport(mode)}><Icon name={mode==='Private'?'lock':'users'} size={19}/><span><b>{mode}</b><span className="mt-1 block text-muted">{mode==='Private'?'Not shown in the community feed':'Visible in the community feed'}</span></span></button>)}</div></fieldset>
        <details className="rounded-xl border border-line px-3"><summary className="min-h-11 cursor-pointer py-3 font-bold">More options</summary>{report==='Public'&&<label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={form.petition} onChange={e=>setForm({...form,petition:e.target.checked})}/> Enable demo petition signatures</label>}<label className="flex min-h-11 items-center gap-2"><input type="checkbox" checked={form.institution} onChange={e=>setForm({...form,institution:e.target.checked})}/> Involves a company or institution</label></details></>}
      {step===2&&<><label className="grid gap-1.5 font-bold">Report title<input required maxLength={100} className={input} value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label>
        <div className="rounded-2xl border border-blue-200 bg-[#f3f6ff] p-4"><h4 className="flex items-center gap-2 font-display font-extrabold text-accent"><Icon name="sparkle" size={18}/> {routeOverride===null?'Suggested route':'Your selected route'}</h4><p className="mt-2 font-bold">{suggested.office}</p><p className="mt-1 text-muted">{desks[route][0]} · {form.district}</p>
          <label className="mt-3 grid gap-1.5 font-bold">Issue category<select className={input} value={route} onChange={e=>setRouteOverride(Number(e.target.value))}>{categories.map((x,i)=><option key={x.name} value={i}>{x.name}</option>)}</select></label>
          <details className="mt-2"><summary className="min-h-11 cursor-pointer py-3 font-bold text-accent">How was this recommendation made?</summary><p className="break-words text-muted">{routeOverride!==null?'You changed the category. The receiving office follows that selection.':matches[0]?.term?`The wording “${matches[0].term}” points to ${suggested.name.toLowerCase()}. Your district supplies the local routing context.${matches.length>1?' Other categories also matched; pick the one that best describes the main issue.':''}`:'No specific service matched, so this goes to the general grievance desk for triage.'} This demo uses keyword rules and sample jurisdictions. It does not analyze attachments or verify authority boundaries.</p></details>
        </div>
        <div className="rounded-xl border border-line p-3"><p className="flex items-center gap-2 font-bold"><Icon name={report==='Public'?'users':'lock'} size={17}/> {report} report · {form.locality?`${form.locality}, `:''}{form.district}</p><p className="mt-2 break-words text-muted">{form.description}</p>{form.files.length>0&&<p className="mt-2 break-all text-muted">Attachments: {form.files.join(', ')}</p>}<p className="mt-2 text-muted">{report==='Public'?'This will appear in the public demo feed. Don’t include personal details.':'This stays out of the feed, but the demo does not enforce real access controls.'}</p></div>
        {duplicate&&<div className="rounded-xl border border-line p-3"><b>Possible related issue: {duplicate.title}</b><p className="mt-1 text-muted">If it’s the same problem, join the existing issue instead of opening a new one.</p><button type="button" className={`${secondary} mt-2`} onClick={()=>{if(!duplicate.mine)toggle(duplicate,'complaints');closeReport();view(duplicate.id)}}>{duplicate.mine?'Open my existing complaint':'Add my complaint to this issue'}</button></div>}</>}
      {formNotice&&<p role="status" className="rounded-xl bg-amber-50 p-3 text-amber-950">{formNotice}</p>}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-4">{step>0?<button type="button" className={secondary} onClick={()=>{setFormNotice('');setStep(step-1)}}>Back</button>:<span className="text-muted">Nothing is submitted yet.</span>}<button className={primary}>{['Continue','Review report',`Submit ${report.toLowerCase()} report`][step]}<Icon name={step===2?'check':'arrow'} size={17}/></button></div>
    </form></Modal>}
    {join&&<Modal title="Report that you’re also affected" close={()=>setJoin(null)}><p className="text-muted">This adds one related complaint to <b className="text-ink">{cases.find(c=>c.id===join)?.title}</b> and makes it trackable under My grievances. It does not add a support vote or petition signature.</p><div className="mt-4 flex flex-wrap gap-2"><button className={primary} onClick={()=>{const c=publicCases.find(c=>c.id===join);if(c&&!c.mine){toggle(c,'complaints');setToast('Your related complaint is now in My grievances.')}setJoin(null)}}>Add my complaint</button><button className={secondary} onClick={()=>setJoin(null)}>Cancel</button></div></Modal>}
    {allowed&&active&&activeDeadline&&<Modal wide title={active.mode==='Private'?'Private grievance':'Public issue'} close={()=>setOpen('')}><div className="grid gap-4"><div className="flex flex-wrap items-center gap-2"><Status status={active.status}/><span className="font-bold text-muted">{active.id} · {shortDate(active.date)}</span>{active.petition&&<span className="rounded-full bg-violet-50 px-2 py-1 text-xs font-bold text-violet-800">Petition</span>}</div><h3 className="break-words font-display text-xl font-extrabold">{active.title}</h3><p className="break-words text-muted">{active.description}</p>{(caseMedia[active.id]?.length??0)>0&&<div className="overflow-hidden rounded-lg border border-line"><IssueMedia key={active.id} media={caseMedia[active.id]} title={active.title}/></div>}
      <div role="group" aria-label="Case sections" className="flex flex-wrap gap-2 rounded-xl border border-line bg-slate-50 p-2">{[['Accountability','logo'],['Activity & actions','file']].map(([section,icon])=><button key={section} aria-pressed={caseSection===section} className={caseSection===section?primary:secondary} onClick={()=>setCaseSection(section)}><Icon name={icon} size={17}/>{section}</button>)}</div>
      {caseSection==='Accountability'?<Accountability record={active} deadline={activeDeadline} action={(active.escalationRequested||active.reviewRequested)?<p className="w-full font-bold text-accent">{active.reviewRequested?'Closure review pending.':'Escalation request pending.'} Track this in case activity.</p>:role===0&&active.mine&&activeDeadline.overdue&&active.status!=='Escalated'?<button className={secondary} onClick={()=>{recordEvent(active.id,'Escalation requested','The reporting citizen requested supervisory review after the first-response target passed.',{escalationRequested:true});setCaseSection('Activity & actions');setToast('Escalation request recorded for this demo.')}}>Request escalation</button>:null}/>:<>
      {active.mode==='Public'&&<div className="flex flex-wrap gap-2">{([['supporters','Support','heart'],['votes','Vote','check'],['complaints','Also affected','file'],...(active.petition?[['signatures','Demo signature','flag']]:[])] as ['supporters'|'votes'|'complaints'|'signatures',string,string][]).map(([k,label,icon])=><button key={k} aria-pressed={Boolean(engaged[active.id+k])} className={engaged[active.id+k]?primary:secondary} onClick={()=>toggle(active,k)}><Icon name={icon} size={16}/>{label} · {active[k]}</button>)}<button className={secondary} onClick={async()=>{try{const isSample=initial.some(c=>c.id===active.id);const url=new URL(window.location.href);url.hash=active.id;await navigator.clipboard.writeText(isSample?url.toString():`${active.id} · ${active.title} (session-only demo)`);setToast(isSample?'Demo issue link copied.':'Issue reference copied. New cases are visible only in this session.')}catch{setToast(`Share this reference: ${active.id}`)}}}><Icon name="share" size={16}/> Share</button></div>}
      {(role===1||role===5)&&<div className="grid gap-2 sm:grid-cols-2"><label className="grid gap-1 font-bold">Assign department<select className={input} value={active.department} onChange={e=>{const department=e.target.value;recordEvent(active.id,'Department reassigned',`${active.department} → ${department}. Officer responsibilities recalculated.`,{department});setToast('Department assigned.')}}>{categories.map(x=><option key={x.office}>{x.office}</option>)}</select></label><label className="grid gap-1 font-bold">Case status<select className={input} value={active.status} onChange={e=>{const status=e.target.value;recordEvent(active.id,'Status changed',`${active.status} → ${status}.`,{status,...(status==='Escalated'?{escalationRequested:false}:{}),...(status!=='Resolved'?{reviewRequested:false}:{})});setToast('Status updated.')}}>{statusOptions.filter(x=>x!=='Resolved'||active.status==='Resolved').map(x=><option key={x}>{x}</option>)}</select></label></div>}
      {(role===1||role===5)&&active.escalationRequested&&<button className={primary} onClick={()=>{recordEvent(active.id,'Escalation accepted',`Referred to the ${active.district} District Grievance Cell for supervisory review.`,{status:'Escalated',escalationRequested:false});setToast('Escalation accepted for this demo.')}}>Accept escalation request</button>}
      {(role===1||role===5)&&active.reviewRequested&&<button className={primary} onClick={()=>{recordEvent(active.id,'Case reopened','Department accepted the citizen’s request to review the closure.',{status:'Under review',reviewRequested:false});setToast('Case reopened.')}}>Reopen for review</button>}
      {role===3&&!['Resolved','Escalated'].includes(active.status)&&<button className={secondary} onClick={()=>{recordEvent(active.id,'Constituency escalation','Flagged for district grievance review. The operational owner is unchanged.',{status:'Escalated',escalationRequested:false});setToast('Case escalated.')}}>Escalate to grievance cell</button>}
      {role===0&&active.mine&&active.status==='Resolved'&&!active.reviewRequested&&(reviewing?<form className="grid gap-2 rounded-lg border border-line p-3" onSubmit={e=>{e.preventDefault();if(!reviewReason.trim())return;recordEvent(active.id,'Closure review requested',reviewReason.trim(),{reviewRequested:true});setReviewing(false);setReviewReason('');setToast('Closure review request recorded.')}}><label className="grid gap-1 font-bold">What remains unresolved?{active.mode==='Public'&&<span className="font-normal text-muted">This note is public. Don’t include personal details.</span>}<textarea className={input} required rows={2} maxLength={600} value={reviewReason} onChange={e=>setReviewReason(e.target.value)}/></label><div className="flex flex-wrap gap-2"><button className={primary}>Send review request</button><button type="button" className={secondary} onClick={()=>setReviewing(false)}>Cancel</button></div></form>:<button className={secondary} onClick={()=>setReviewing(true)}>Dispute this closure</button>)}
      {role===4&&<button className={secondary} aria-pressed={Boolean(active.participant)} onClick={()=>edit(active.id,c=>({...c,participant:!c.participant}))}>{active.participant?'Withdraw field participation':'Join field participation'}</button>}
      <div><h4 className="mb-2 font-display font-extrabold">Case activity</h4><ol className="grid gap-2">{[...active.updates].reverse().map((u,i)=><li key={i} className="border-l-2 border-blue-200 pl-3"><b>{u.label}</b><span className="ml-2 text-muted">{shortDate(u.date)}</span><p className="break-words text-muted">{u.text}</p></li>)}<li className="border-l-2 border-blue-200 pl-3"><b>Grievance registered</b><span className="ml-2 text-muted">{shortDate(active.date)}</span></li></ol></div>
      {(role!==0||active.mode==='Public')&&<form onSubmit={e=>addUpdate(e,active)} className="grid gap-2">{(role===1||role===5)&&<select aria-label="Update type" className={input} value={updateType} onChange={e=>setUpdateType(e.target.value)}><option value="">{current.action}</option><option>Action taken report</option></select>}<label className="grid gap-1 font-bold">{role===0?'Add a public comment':updateType||current.action}<textarea className={input} required rows={2} maxLength={600} value={update} onChange={e=>setUpdate(e.target.value)}/></label><button className={primary}>Post update</button></form>}
      </>}
    </div></Modal>}
    {overlay&&<Modal title={{workspace:'Switch workspace',location:'Explore Uttar Pradesh',help:'Help & guidance',notifications:'Notifications'}[overlay]??''} close={()=>setOverlay('')}>
      {overlay==='workspace'&&<div className="grid gap-2"><p className="mb-2 text-muted">Preview each stakeholder’s view. This does not sign you into a real account.</p>{roles.map((r,i)=><button key={r.name} onClick={()=>changeRole(i)} className={`${role===i?primary:secondary} !justify-start`}><Icon name={r.icon} size={18}/>{r.name}{role===i&&<span className="ml-auto"><Icon name="check" size={17}/></span>}</button>)}</div>}
      {overlay==='location'&&<div className="grid gap-2">{districts.map(x=><button key={x.name} className={secondary} onClick={()=>{navigate('Issue map');selectDistrict(x.name);setOverlay('')}}><Icon name="pin" size={17}/>{x.name}</button>)}</div>}
      {overlay==='help'&&<div className="grid gap-3 text-muted"><p>Use <b>Report an issue</b> for a personal grievance or community concern. Review the suggested office before submitting.</p><p>Open <b>My grievances</b> to look up your case. Public support, votes, demo signatures and related complaints are counted separately.</p><p>This prototype uses sample records and temporary browser state. Do not submit personal information. It does not send anything to a government office.</p></div>}
      {overlay==='notifications'&&<div className="grid gap-2"><h3 className="font-display font-extrabold">My grievances</h3>{myCases.map(c=><button key={c.id} className={`${secondary} !justify-between text-left`} onClick={()=>{if(c.mode==='Private')changeRole(0);setOverlay('');view(c.id)}}><span className="min-w-0">{c.id} · {c.title}</span><Status status={c.status}/></button>)}<h3 className="mt-3 font-display font-extrabold">Following</h3>{followed.length?publicCases.filter(c=>followed.includes(c.id)).map(c=><button key={c.id} className={`${secondary} !justify-between text-left`} onClick={()=>{setOverlay('');viewPublic(c.id,true)}}><span className="min-w-0"><b>{c.title}</b><span className="block text-muted">{c.updates.at(-1)?.label??'No case updates yet'}</span></span><Status status={c.status}/></button>):<p className="text-muted">Follow public issues to see their latest activity here.</p>}</div>}
    </Modal>}
    {toast&&<div role="status" className="fixed right-4 bottom-4 z-50 max-w-[calc(100%-2rem)] rounded-lg bg-[#172f5f] px-4 py-3 font-bold text-white shadow-lg">{toast}</div>}
  </div>
}
