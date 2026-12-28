function pareto(){
const Ae=[[0,2],[0,2],[0,3],[1,2],[1,3],[1,3]],Be=[[0,4],[0,5],[0,5],[1,3],[1,4],[1,5],[2,3],[2,3],[2,4]];
const T={A:[Ae,[0,0,1,2,1,2],[0,1,2],[]],Bg:[Be,[0,0,1,0,2,2,3,4,2],[1,3,4],[0,2]],Bf:[Be,[0,0,1,1,2,3,0,4,1],[2,3,4],[0,1]]};
function pc(x){let n=0;while(x){x&=x-1;n++}return n}
return Object.entries(T).map(([key,[E,cols,act,priv]])=>{const LR=[...Array.from({length:1+Math.max(...E.flat())},(_,v)=>E.reduce((s,e,i)=>s|(e.includes(v)?1<<i:0),0)),...priv.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0))], P=act.map(c=>cols.reduce((s,z,i)=>s|(z===c?1<<i:0),0)),tab=new Map(),all=[];for(let x=0;x<1<<E.length;x++){const w=pc(x),d=LR.filter(r=>pc(r&x)%2===0).length,p=P.reduce((s,r,i)=>s|((pc(r&x)%2)<<i),0),k=[p,w,d].join(":");let s={p,w,d,x};if(!tab.has(k))tab.set(k,s);all.push(s)}
let vals=[...tab.values()],dom=(u,v)=>u.w<=v.w&&u.d+pc(u.p^v.p)<=v.d;let nd=vals.filter(s=>!vals.some(r=>r!==s&&dom(r,s)));nd.sort((a,b)=>a.p-b.p||a.w-b.w||a.d-b.d);let rows=nd.map(s=>{let req=key==="A"?s.p^7:s.p,a=pc(req),loss=0;if(key==="A")loss=Math.max(0,a-1);else for(let sub=0;sub<8;sub++)if((sub&req)===sub){let reward=key==="Bg"?+(sub!==0):+((sub&1)!==0||(sub&6)===6);loss=Math.max(loss,pc(sub)-reward)}let charge=s.d+a-1+s.w-(key==="A"?2:3);if(2*loss>charge)throw Error("loss");return {...s,req,a,loss,twiceCharge:charge}});
let tests=0;for(const s of all){const u=nd.find(r=>dom(r,s));if(!u)throw Error("domination");for(let ext=0;ext<8;ext++){if(u.w>s.w||u.d+pc((u.p^ext)^7)>s.d+pc((s.p^ext)^7))throw Error("external");tests++}}
return {key,allMasks:all.length,distinctTriple:vals.length,tests,rows}
})}
console.log(JSON.stringify(pareto(),null,2));
