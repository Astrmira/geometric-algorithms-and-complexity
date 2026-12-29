"use strict";
const result=(()=>{
const ck=(x,m)=>{if(!x)throw Error(m)};
const V=[[0,3],[-2,0],[0,-3],[2,0],[0,5],[0,-5],[5,5],[5,-5]];
// 0=q,1=a,2=r,3=b,4=qbar,5=rbar; 6,7 comparator bends.
const M=[[1,3],[0,4],[2,5]],S=[[0,1],[1,2],[2,3],[3,0]],cmp=[[4,5]],poly=[[4,6],[6,7],[7,5]],E=M.concat(S),seg=E.concat(poly);
function ori(a,b,c){return(V[b][0]-V[a][0])*(V[c][1]-V[a][1])-(V[b][1]-V[a][1])*(V[c][0]-V[a][0]);}
function on(a,b,c){return ori(a,b,c)===0&&Math.min(V[a][0],V[b][0])<=V[c][0]&&V[c][0]<=Math.max(V[a][0],V[b][0])&&Math.min(V[a][1],V[b][1])<=V[c][1]&&V[c][1]<=Math.max(V[a][1],V[b][1]);}
function clash([a,b],[c,d]){let K=[a,b].filter(x=>x===c||x===d),z=[ori(a,b,c),ori(a,b,d),ori(c,d,a),ori(c,d,b)];if(K.length===2)return true;if(K.length){if(z.every(x=>x===0)){let h=K[0],p=[a,b].find(x=>x!==h),r=[c,d].find(x=>x!==h);return on(h,p,r)||on(h,r,p);}return false;}return z[0]*z[1]<0&&z[2]*z[3]<0||z[0]===0&&on(a,b,c)||z[1]===0&&on(a,b,d)||z[2]===0&&on(c,d,a)||z[3]===0&&on(c,d,b);}
let checks=0;for(let i=0;i<seg.length;i++)for(let j=i+1;j<seg.length;j++){checks++;ck(!clash(seg[i],seg[j]),"physical crossing");}
for(let i=0;i<V.length;i++)for(let e of seg)if(!e.includes(i))ck(!on(...e,i),"intermediate vertex");
let bank=[];for(let y=0;y<8;y++){let N=new Set(M.map((p,i)=>p[y>>i&1]));if(cmp.every(([a,b])=>N.has(a)||N.has(b)))bank.push([...N].sort((a,b)=>a-b));}
let traces=S.map(w=>bank.map((N,i)=>w.every(h=>N.includes(h))?i:-1).filter(i=>i>=0));for(let h=0;h<6;h++)ck(bank.some(N=>N.includes(h)),"sign feasible");for(let i=0;i<S.length;i++){ck(traces[i].length,"word feasible");for(let j=0;j<i;j++)ck(!traces[i].some(x=>traces[j].includes(x)),"disjoint");for(let h of S[i])ck(bank.some(N=>!N.includes(h)&&S[i].every(k=>k===h||N.includes(k))),"irredundant");}
let adj=Array.from({length:6},()=>[]);for(let [a,b]of E){adj[a].push(b);adj[b].push(a);}for(let a=0;a<6;a++)adj[a].sort((b,c)=>Math.atan2(V[b][1]-V[a][1],V[b][0]-V[a][0])-Math.atan2(V[c][1]-V[a][1],V[c][0]-V[a][0]));let type=new Map();for(let [a,b]of M)type.set(a+":"+b,"M"),type.set(b+":"+a,"M");for(let [a,b]of S)type.set(a+":"+b,"S"),type.set(b+":"+a,"S");
let darts=new Set(E.flatMap(([a,b])=>[a+":"+b,b+":"+a])),orbits=[];
while(darts.size){let[a,b]=darts.values().next().value.split(":").map(Number),walk=[],tok=[];while(darts.delete(a+":"+b)){walk.push(a);tok.push(type.get(a+":"+b));let P=adj[b],z=P[(P.indexOf(a)-1+P.length)%P.length];a=b;b=z;}let start=tok.indexOf("M"),gaps=[],details=[];for(let j=0;j<tok.length;j++){let k=(start+j)%tok.length;if(tok[k]==="M"){let g=0;while(tok[(k+1+g)%tok.length]==="S")g++;gaps.push(g);details.push({M:[walk[k],walk[(k+1)%walk.length]],Spath:Array.from({length:g+1},(_,v)=>walk[(k+1+v)%walk.length])});}}orbits.push({walk,tok:tok.join(""),gaps,details});}
let T=orbits.filter(x=>x.gaps.length===1&&x.gaps[0]===2).length,J=orbits.filter(x=>x.gaps.filter(g=>g<2).length===2&&x.gaps.filter(g=>g===0).length===2).length;
ck(T===2&&J===1&&orbits.length===3,"special orbit");
const t=3,m=4,L=2,B=0,g=2*t-m,c=1,U=0,Ect=0,D=1;ck(2*g===2*L+B&&2*D+Ect+U===2*g-L&&7*m===11*t-5*c,"special algebra equality");
return {V,M,S,cmp,poly,checks,bank,traces,orbits,t,m,L,B,g,c,T,J,U,Ect,D};
})();console.log(JSON.stringify(result));