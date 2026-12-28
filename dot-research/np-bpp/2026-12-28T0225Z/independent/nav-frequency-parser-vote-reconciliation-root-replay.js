"use strict";
// Independent finite frequency-parser/reconciliation check, not a raw geometric or SDP replay.
let s=20261228;function rng(){s^=s<<13;s^=s>>>17;s^=s<<5;return s>>>0;}
const key=a=>[...a].sort((a,b)=>a-b).join(","),arr=k=>k.split(",").map(Number);
function trial(k,L,t){
 const rows=Array.from({length:k},(_,i)=>[i,(i+1)%k,(i+2)%k]);const R=rows.map((_,i)=>[3*i,3*i+1,3*i+2]),V=Array.from({length:k},()=>[]);for(let i=0;i<k;i++)for(let j=0;j<3;j++)V[rows[i][j]].push(3*i+j);
 const RK=R.map(key),VK=V.map(key);
 function corrupted(groups,rep,budget){let votes=groups.flatMap(x=>Array.from({length:rep},()=>key(x)));let ids=Array.from({length:votes.length},(_,i)=>i);for(let i=ids.length-1;i>0;i--){let j=rng()%(i+1);[ids[i],ids[j]]=[ids[j],ids[i]];}let changed=0;
 for(let j=0;j<Math.min(budget,ids.length);j++){let i=ids[j];if(t%4>=2&&rng()%3===0){votes[i]=null;changed++;}else{const z=new Set();if(t%4===0){z.add(3*k);z.add(0);z.add(3);}if(t%4===1){z.add(3*k);z.add(3*k+1);z.add(3*k+2);}while(z.size<3)z.add(rng()%(3*k+3));const a=key(z);if(votes[i]!==a){votes[i]=a;changed++;}}}
 const map=new Map();for(const v of votes)if(v!==null)map.set(v,(map.get(v)||0)+1);return {map,changed};}
 const rx=corrupted(R,6*L,rng()%(6*L*k/2+1)),vx=corrupted(V,3*L,rng()%(3*L*k/2+1));
 function accept(v,min){let q=[...v].filter(([_,c])=>c>=min).map(([p])=>p),m=new Map();for(const p of q)for(const x of arr(p))m.set(x,(m.get(x)||0)+1);return q.filter(p=>arr(p).every(x=>m.get(x)===1));}
 let acR=accept(rx.map,3*L),acV=accept(vx.map,1.5*L);const vm=new Map();acV.forEach((p,i)=>arr(p).forEach(x=>vm.set(x,i)));let c=acV.length;
 const recRows=[],recKeys=[];for(const p of acR){const r=arr(p).map(x=>{if(!vm.has(x))vm.set(x,c++);return vm.get(x)});if(new Set(r).size===3){recRows.push(r);recKeys.push(p);}}
 const trueMap=new Map();for(let i=0;i<k;i++){const j=acV.indexOf(VK[i]);if(j>=0)trueMap.set(i,j);}
 const B=RK.filter((p,i)=>!recKeys.includes(p)||!rows[i].every(x=>trueMap.has(x))).length,FR=recKeys.filter(x=>!RK.includes(x)).length,MV=k-trueMap.size,MR=k-RK.filter(x=>recKeys.includes(x)).length;
 if(MR>4*rx.changed/(3*L)+3*acV.filter(x=>!VK.includes(x)).length+1e-9||MV>8*vx.changed/(3*L)+1e-9||FR>rx.changed/(3*L)+1e-9||B>MR+3*MV)throw Error("frequency bound");
 const bad=(rs,x)=>rs.filter(r=>r.reduce((s,i)=>s+x[i],0)!==1).length;
 let forward=0,reverse=0;for(let mask=0;mask<1<<k;mask++){let x=Array.from({length:k},(_,i)=>(mask>>i)&1),y=Array(c).fill(0);for(const[i,j]of trueMap)y[j]=x[i];if(bad(recRows,y)>bad(rows,x)+B+FR)throw Error("forward");forward++;}
 for(let j=0;j<Math.min(1<<Math.min(c,16),256);j++){let y=Array.from({length:c},()=>rng()%2),x=Array(k).fill(0);for(const[i,g]of trueMap)x[i]=y[g];if(bad(rows,x)>bad(recRows,y)+B)throw Error("reverse");reverse++;}
 return {k,L,t,rv:rx.changed,vv:vx.changed,recoveredRows:recRows.length,recoveredVariables:c,MR,MV,B,FR,forward,reverse};
}
const out=[];for(const k of [6,9,12])for(let t=0;t<24;t++)out.push(trial(k,4,t));console.log(JSON.stringify(out));