"use strict";
// Independent universal finite template instance construction / marker and truth check.
const q=3,dmax=3,Rs=[[[0]],[[0,0],[0,1],[0,2]],[[0,1,1],[1,0,1],[1,2,1],[2,2,0]],[[0,0],[1,1],[2,2]]];
function make(R){const d=R[0].length,rows=[["p","q0","z"],["p","q0","w"],["z","w","t"]],def=[],labels=["p","q0","z","w","t"],fresh=base=>base+"_"+(labels.push(base)-1);
 const W=R.map((_,j)=>"W"+j);labels.push(...W);
 function sum(a,b,out=null){out=out??fresh("u");const bar=fresh("bu");rows.push([out,bar,"z"],[a,b,bar]);def.push([out,a,b,bar]);return out;}
 function tree(ls,kind,out=null){if(ls.length===1){if(kind==="select")rows.push([ls[0],"z","w"]);else if(out!==null){const bar="b"+out;rows.push([ls[0],bar,"z"],[out,bar,"z"]);def.push([out,ls[0],null,bar]);}return ls[0];}
 if(ls.length===0){const bar="b"+out;rows.push([bar,"z","w"],[out,bar,"z"]);def.push([out,null,null,bar]);return out;}
 const m=Math.floor(ls.length/2),a=tree(ls.slice(0,m),"partial"),b=tree(ls.slice(m),"partial");if(kind==="select"){rows.push([a,b,"z"]);return null;}if(kind==="support"){const bar="b"+out;rows.push([a,b,bar],[out,bar,"z"]);def.push([out,a,b,bar]);return out;}return sum(a,b);}
 tree(W,"select");const bd=[];for(let i=0;i<d;i++)for(let a=0;a<q;a++){const v="v"+i+"_"+a;bd.push(v);labels.push(v,"b"+v);tree(W.filter((_,j)=>R[j][i]===a),"support",v);for(let k=0;k<(6+2*i)-2;k++){const h=fresh("mark");rows.push(["b"+v,h,"z"]);def.push([h,"b"+v,"NOT",null]);}}
 function degrees(){const l=[...new Set(rows.flat())];return Object.fromEntries(l.map(x=>[x,rows.filter(r=>r.includes(x)).length]));}
 for(const[x,n]of Object.entries(degrees()))if(n===3&&x!=="z"&&!bd.includes(x)){const h=fresh("fix");rows.push([x,h,"z"]);def.push([h,x,"NOT",null]);}
 return {R,d,rows,def,bd,W,degrees,fresh};
}
const a=Rs.map(make),Dz=1+Math.max(3,...a.flatMap(x=>Object.values(x.degrees()))),out=[];
for(const x of a){const{R,d,rows,def,bd,W,degrees,fresh}=x;const pairs=[];for(let j=degrees().z;j<Dz;j++){const u=fresh("padd"),v=fresh("padd");rows.push([u,v,"z"]);pairs.push([u,v]);}
 const deg=degrees(),ls=Object.keys(deg),priv=ls.filter(x=>!bd.includes(x));if(deg.z!==Dz||priv.some(x=>x!=="z"&&(deg[x]===3||deg[x]>=Dz))||bd.some(x=>deg[x]!==1)||rows.some(r=>new Set(r).size!==3)||new Set(rows.map(r=>[...r].sort().join())).size!==rows.length)throw Error("shape");
 let visit=["z"],set=new Set(visit);for(let i=0;i<visit.length;i++)for(const row of rows)if(row.includes(visit[i]))for(const y of row)if(!bd.includes(y)&&!set.has(y)){set.add(y);visit.push(y);}if(set.size!==priv.length)throw Error("connected");
 for(let i=0;i<d;i++)for(let j=0;j<q;j++){const v="v"+i+"_"+j,R=rows.find(r=>r.includes(v));if(!R.includes("z")||deg["b"+v]!==6+2*i)throw Error("marker");}
 let checks=0,profiles=[];for(let k=0;k<R.length;k++)for(let p=0;p<2;p++){const v={p,q0:1-p,z:0,w:0,t:1};W.forEach((x,i)=>v[x]=+(i===k));for(const [o,a,b,bv]of def){if(b==="NOT"){v[o]=1-v[a];continue;}v[o]=(a===null?0:v[a])+(b===null?0:v[b]);if(v[o]>1)throw Error("sum");if(bv)v[bv]=1-v[o];}for(const[u,w]of pairs){v[u]=1;v[w]=0;}for(const r of rows){if(r.reduce((s,x)=>s+v[x],0)!==1)throw Error("row");checks++;}const tuple=Array.from({length:d},(_,i)=>[0,1,2].find(j=>v["v"+i+"_"+j]===1));if(tuple.join()!==R[k].join())throw Error("tuple");profiles.push(tuple.join());}
 out.push({relation:R,Dz,rows:rows.length,labels:ls.length,privateConnected:set.size,emptySupport:d*q-new Set(R.flatMap(r=>r.map((a,i)=>i+"_"+a))).size,profiles:[...new Set(profiles)],checks});
}
console.log(JSON.stringify(out));