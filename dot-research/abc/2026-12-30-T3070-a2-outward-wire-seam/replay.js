function replay(){
const A=(v,m)=>{if(!v)throw Error(m)},key=p=>p.join(','),d2=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2,ek=(a,b)=>a<b?a+','+b:b+','+a,kind=p=>p[1]==-100&&p[0]%100==0?'B':p[1]==65&&(p[0]-50)%100==0?'T':null,idx=p=>kind(p)=='B'?p[0]/100:(p[0]-50)/100;
const C={patches:0,sites:0,nearestTargets:0,ordinaryRows:0,seamRows:0,strictTieSigns:0,extraTies:0,unresolvedTies:0,zeroBaselineCandidateChecks:0,baselineColumns:0,parityControls:0,parityColumnControls:0,portControls:0};
let out=[];
for(let L of [40,80,200,400]){
 let j=L/2,p=[];for(let x=-600;x<=100*L+600;x+=100)for(let y=-600;y<=600;y+=100)if(y!=0)p.push([x,y]);for(let i=-6;i<L+6;i++)p.push([100*i+50,65]);p.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let at=new Map(p.map((v,i)=>[key(v),i])),N=p.length,near=new Map,cells=new Map;
 for(let i=0;i<N;i++){let[x,y]=p[i],k=Math.floor(x/100)+','+Math.floor(y/100);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)}
 function square(s,r){let[x,y]=p[s],a=[];for(let i=Math.floor((x-r)/100);i<=Math.floor((x+r)/100);i++)for(let k=Math.floor((y-r)/100);k<=Math.floor((y+r)/100);k++)for(let u of cells.get(i+','+k)??[])if(Math.abs(p[u][0]-x)<=r&&Math.abs(p[u][1]-y)<=r)a.push(u);return a}
 function F(t){if(!near.has(t)){let a=square(t,150).filter(s=>s!=t),md=Math.min(...a.map(s=>d2(p[s],p[t])));near.set(t,a.filter(s=>d2(p[s],p[t])==md));C.nearestTargets++}return near.get(t)}
 function mv(i){let t=kind(p[i]),a=idx(p[i]);if(t=='B')return -Math.min(a,L-a);if(t=='T')return Math.min(a,L-a-1)+(a==j?1:0);return 0}
 function diff(u,s,t){let a=p[u],b=p[s],z=p[t],r=mv(u)-mv(t),q=mv(s)-mv(t);return[2*(a[1]-z[1])*r-2*(b[1]-z[1])*q,r*r-q*q]}
 const Tleft=at.get(key([100*(j-1)+50,65])),Lmid=at.get(key([100*j,100])),Tright=at.get(key([100*j+50,65]));
 A((diff(Tleft,Tright,Lmid).find(x=>x!=0)??0)>0,'left seam tooth strictly farther at upper mark target');
 function w(s,t){return s==Tleft&&t==Lmid?0:s==Lmid&&t==Tleft?2:F(s).includes(t)?1:2}
 function baseline(s,u){let c=(F(s).includes(u)?w(u,s):0)+(F(u).includes(s)?w(s,u):0);for(let t of square(s,150).filter(t=>t!=s&&t!=u&&F(t).includes(s)&&F(t).includes(u))){let v=diff(s,u,t).find(x=>x!=0);c+=v===undefined?Math.max(w(s,t),w(u,t)):v>0?w(s,t):w(u,t)}return c}
 let candidates=new Set;for(let t of square(Lmid,400)){let a=F(t);for(let i=0;i<a.length;i++){candidates.add(ek(t,a[i]));for(let k=i+1;k<a.length;k++)candidates.add(ek(a[i],a[k]))}}
 for(let k of candidates){A(baseline(...k.split(',').map(Number))<=2,'full local seam baseline capacities');C.baselineColumns++}
 let live=[];for(let i=0;i<=L;i++){live.push(at.get(key([100*i,-100])));if(i<L)live.push(at.get(key([100*i+50,65])))}
 let selected=new Map,seam=[];
 for(let s of live){let a=idx(p[s]),k=kind(p[s]),tp=k=='B'?(a<j?[100*a+50,65]:a>j?[100*a-50,65]:[100*j,100]):(a<j?[100*(a+1),-100]:a>j?[100*a,-100]:[100*(j-1),-100]),t=at.get(key(tp)),r=d2(p[s],p[t]),us=[],ties=[];
  for(let u of square(t,Math.floor(Math.sqrt(r))))if(u!=s){let dd=d2(p[u],p[t]);if(dd<r)us.push(u);if(dd==r){let co=diff(u,s,t),v=co.find(x=>x!=0);if(v>0)C.strictTieSigns++;else{if(!v)C.unresolvedTies++;us.push(u);C.extraTies++}ties.push({u:p[u],coeff:co,included:!(v>0)})}}
  if(a!=j){A(ties.length==1&&ties[0].included==false,'every nonseam chosen adjacent row stays unchanged');C.ordinaryRows++}else{C.seamRows++;seam.push({source:p[s],target:tp,candidates:us.map(u=>p[u]),ties})}
  for(let u of us){A(baseline(s,u)==0,'every chosen residual column zero baseline');C.zeroBaselineCandidateChecks++}
  selected.set(s,new Set(us));
 }
 for(let left of [750,800])for(let right of [750,800]){
  let run=live.filter(i=>p[i][0]>left&&p[i][0]<100*L-right),l=live.indexOf(run[0]),r=live.indexOf(run.at(-1)),a=live[l-1],b=live[r+1],g=run.length;
  for(let parity=0;parity<2;parity++){let mark=run.filter((_,i)=>i%2==parity),charge=new Map;for(let s of mark)for(let u of selected.get(s)){let k=ek(s,u);charge.set(k,(charge.get(k)??0)+1)}for(let[k,v]of charge){A(v==1,'every parity selected residual column charged at most once');C.parityColumnControls++}for(let k=0;k<g-1;k++)A(charge.get(ek(run[k],run[k+1]))==1,'each internal distinguished charged once');A((charge.get(ek(a,run[0]))??0)==(parity==0?1:0)&&(charge.get(ek(run.at(-1),b))??0)==((g-1)%2==parity?1:0),'boundary parity');C.portControls+=2;C.parityControls++}
 }
 C.patches++;C.sites+=N;out.push({L,j,N,seam});
}
return{counts:C,banks:out};
}
if(typeof module!=='undefined')module.exports=replay;if(typeof require!=='undefined'&&require.main===module)console.log(JSON.stringify(replay(),null,2));
