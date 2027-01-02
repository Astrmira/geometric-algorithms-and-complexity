
const assert=(v,m)=>{if(!v)throw Error(m||"assert")};
const sub=(a,b)=>a.map((x,i)=>x-b[i]),cross=(a,b)=>a[0]*b[1]-a[1]*b[0],cmpSlope=(a,b)=>-Number(cross(a,b)>0n)+Number(cross(a,b)<0n);
function strictHull(P){
 if(P.length<=2)return P.length;
 const chain=Q=>{let a=[];for(let p of Q){while(a.length>1&&cross(sub(a.at(-1),a.at(-2)),sub(p,a.at(-1)))<=0n)a.pop();a.push(p)}return a};
 return chain(P).length+chain(P.slice().reverse()).length-2;
}
function events(P,l,h){
 let n=P.length,E=[];
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  assert(P[i][0]<P[j][0]);
  for(let k=j+1;k<n;k++)assert(cross(sub(P[j],P[i]),sub(P[k],P[i]))!==0n);
  let e=sub(P[j],P[i]);assert(cmpSlope(e,l)!==0&&cmpSlope(e,h)!==0);let s=cmpSlope(e,l)<0?0:cmpSlope(e,h)>0?2:1;E.push({i,j,e,s});
 }
 E.sort((a,b)=>cmpSlope(a.e,b.e));
 const S=Array.from({length:6},(_,s)=>E.filter(q=>q.s===s%3).map(q=>s<3?[q.i,q.j]:[q.j,q.i]));
 return {E,S};
}
function ranks(P,S){
 function scan(start,len){
  let D=Array(P.length).fill(0),T=Array.from({length:P.length},()=>[]);
  for(let k=0;k<len;k++)for(let[i,j]of S[(start+k)%6])if(D[j]<D[i]+1){D[j]=D[i]+1;T[j]=T[i].concat([[i,j,(start+k)%6]])}
  let m=Math.max(...D);return{rank:m,path:T[D.indexOf(m)]};
 }
 return[scan(0,3),scan(2,3),scan(4,3),scan(0,1),scan(2,1),scan(4,1)]
}


let rseed=0x7be119;function rand(m){rseed^=rseed<<13;rseed^=rseed>>>17;rseed^=rseed<<5;rseed>>>=0;return rseed%m;}
function pascalStock(p,q){
 if(!p||!q)return[[0n,0n]];
 let low=rand(2),L=pascalStock(p-(low?0:1),q-(low?1:0)),R=pascalStock(p-(low?1:0),q-(low?0:1)),M=L.concat(R).flat().reduce((a,v)=>a>(v<0n?-v:v)?a:v<0n?-v:v,1n),dx=L.at(-1)[0]-R[0][0]+1n,dy=(low?-1n:1n)*100n*(M+1n)**2n;
 return L.concat(R.map(([x,y])=>[x+dx,y+dy]));
}
function terminalOne(P){
 let n=P.length,dirs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)dirs.push(sub(P[j],P[i]));dirs.sort(cmpSlope);dirs=dirs.filter((e,i)=>!i||cmpSlope(dirs[i-1],e)!==0);
 let l=[dirs[0][0],dirs[0][1]-dirs[0][0]],H=[...dirs.map((e,i)=>i===dirs.length-1?[e[0],e[1]+e[0]]:[2n*e[0]*dirs[i+1][0],e[1]*dirs[i+1][0]+dirs[i+1][1]*e[0]]),l],out=[];
 for(let h of H){if(cmpSlope(l,h)>=0)continue;let ev=events(P,l,h),r=ranks(P,ev.S).map(v=>v.rank),cap=Array(n).fill(0);for(let{i,j}of ev.E.slice().reverse())cap[j]=Math.max(cap[j],cap[i]+1);assert(r[0]===3&&Math.max(...cap)===2);if(r[3]>1||r[4]>1||r[0]>3||r[5]>2)continue;
  let hi=ev.E.filter(e=>e.s===2),q=Array(n).fill(0);hi.sort((a,b)=>a.i-b.i||a.j-b.j);for(let{i,j}of hi)q[j]=Math.max(q[j],q[i]+1);
  let safe=false,max=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)for(let z=k+1;z<n;z++)if(q[i]===0&&q[j]===0&&q[k]===0&&q[z]<=1&&cmpSlope(sub(P[j],P[i]),sub(P[k],P[j]))<0&&cmpSlope(sub(P[k],P[j]),sub(P[z],P[k]))<0)safe=true;
  out.push({q0:q.filter(v=>v===0).length,q,safe,l:l.map(String),h:h.map(String)});
 }
 return out;
}
function searchTerminal(N){
 let stats={stocks:0,thresholds:0,q0:{},bad:null};
 for(let k=0;k<N;k++){let P=pascalStock(3,2),R=terminalOne(P);assert(P.length===10);stats.stocks++;
  for(let r of R){stats.thresholds++;stats.q0[r.q0]=(stats.q0[r.q0]||0)+1;if(!r.safe){stats.bad={P:P.map(p=>p.map(String)),...r};return stats;}}
 }return stats;
}

if(typeof process!=="undefined")console.log(JSON.stringify(searchTerminal(1000)));
