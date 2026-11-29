export type Request={id:string;block:string;crop:string;service:string;window:string;acres:number};
export type Bundle={key:string;ids:string[];acres:number};
export function poolDemand(requests:Request[],maxAcres:number,mobilisation:number,variableCost:number){
 if(!Number.isFinite(maxAcres)||maxAcres<1||maxAcres>500||!Number.isFinite(mobilisation)||mobilisation<0||!Number.isFinite(variableCost)||variableCost<0)throw new Error('Invalid scenario parameters');
 const ids=new Set<string>();const bundles:Bundle[]=[];const held:Request[]=[];
 for(const r of requests){if(ids.has(r.id)||!Number.isFinite(r.acres)||r.acres<=0)throw new Error('Invalid or duplicate request');ids.add(r.id);if(r.acres>maxAcres){held.push(r);continue;}const key=JSON.stringify([r.block,r.crop,r.service,r.window]);let bundle=bundles.find(x=>x.key===key&&x.acres+r.acres<=maxAcres);if(!bundle){bundle={key,ids:[],acres:0};bundles.push(bundle);}bundle.ids.push(r.id);bundle.acres+=r.acres;}
 const served=bundles.reduce((sum,b)=>sum+b.ids.length,0);const acres=bundles.reduce((sum,b)=>sum+b.acres,0);return {bundles,held,served,acres,unpooled:acres?(served*mobilisation+acres*variableCost)/acres:0,pooled:acres?(bundles.length*mobilisation+acres*variableCost)/acres:0};
}
export const demandFixture:Request[]=Array.from({length:67},(_,i)=>{const group=i%9;return{id:'DEMO-'+(i+1),block:['Arthuna','Sangod','Sam'][group%3],crop:['Maize','Soybean','Cumin'][Math.floor(group/3)],service:'Scouting',window:'AM',acres:[1,1.5,2,2.5][i%4]};});
