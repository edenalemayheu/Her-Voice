import {counselors,emergencyNumbers,events,services} from '../data';
import {rightsArticles,type RightsArticle,RightsSource} from '../data/rightsArticles';
import type {ReportPayload} from '../types';
const delay=(ms=600)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
export async function getServices(filters:Partial<{region:string;category:string;query:string;free:boolean;accessible:boolean}>={}){await delay();return services.filter(s=>(!filters.region||s.region===filters.region)&&(!filters.category||s.category===filters.category)&&(!filters.free||s.cost==='Free')&&(!filters.accessible||s.accessibility.length>0)&&(!filters.query||`${s.name} ${s.description}`.toLowerCase().includes(filters.query.toLowerCase())))}
export async function getService(id:string){await delay();return services.find(x=>x.id===id)}
export async function getEmergencyNumbers(){await delay();return emergencyNumbers}
export async function getCounselors(){await delay();return counselors}
export async function getEvents(){await delay();return events}
export async function getRightsArticles(filters:Partial<{source:RightsSource;query:string}>={}){await delay();return rightsArticles.filter(a=>(!filters.source||a.source===filters.source)&&(!filters.query||a.title.toLowerCase().includes(filters.query.toLowerCase())))}
export async function getRightsArticle(slug:string):Promise<RightsArticle|undefined>{await delay();return rightsArticles.find(a=>a.slug===slug)}
export async function submitReport(payload:ReportPayload){await delay();void payload;return {code:`SS-${crypto.randomUUID().replaceAll('-','').slice(0,4).toUpperCase()}-${crypto.randomUUID().replaceAll('-','').slice(0,4).toUpperCase()}`}}
export async function sendFeedback(payload:{topic:string;message:string}){await delay();void payload;return {ok:true}}
export const apiSwapGuide='Replace the function bodies in this module only when Supabase is introduced. Map service, article, rights article, emergency contact, counselor, event, report, and feedback methods to reviewed data sources.';
