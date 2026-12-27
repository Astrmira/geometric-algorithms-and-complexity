// Exhaustive fixed class: choose 5 distinct proper signed rows on 3 variables,
// balanced 2/3 occurrence counts, ALL unique-owner majority-saturating SDRs.
// Exact endpoint bias t_i/16, t_i in {-1,0,1}; actual relaxed weight and row defects.
const patterns=Array.from({length:8},(_,a)=>Array.from({length:3},(_,i)=>((a>>i)&1)?i+1:-(i+1)));
let sources=0,charts=0,stationary0=0,stationaryBetter=0,descentBetter=0,descentSuboptimal=0,allStrict=0,examples={};
function cmp(a,b){const v=a.F*b.Z-b.F*a.Z;return v<0n?-1:v>0n?1:0;}
function FZ(a){return {F:String(a.F),Z:String(a.Z)};}
for(let mask=0;mask<256;mask++)if(mask.toString(2).split('1').length-1===5){
 const rows=patterns.filter((_,i)=>(mask>>i)&1);
 const pos=Array(3).fill(0);for(const r of rows)for(const l of r)if(l>0)pos[l-1]++;
 if(pos.some(x=>x!==2&&x!==3))continue;sources++;
 const maj=pos.map((x,i)=>x===3?i+1:-(i+1));
 function enumerate(own,used){
  if(own.length<5){
   for(const l of rows[own.length])if(!used.has(l)){used.add(l);own.push(l);enumerate(own,used);own.pop();used.delete(l);}
   return;
  }
  if(!maj.every(l=>used.has(l)))return;charts++;
  const opts=Array.from({length:3},()=>[]);
  for(let i=0;i<3;i++)for(let b=0;b<2;b++){
   const r=own.findIndex(l=>Math.abs(l)===i+1&&(l>0?b===0:b===1));
   if(r<0)opts[i].push({b,w:2,j:-1});
   else for(const l of rows[r])if(Math.abs(l)!==i+1)opts[i].push({b,w:1,j:Math.abs(l)-1,t:l>0?1:0});
  }
  const cache=[];
  for(let x=0;x<8;x++){
   const v=Array.from({length:3},(_,i)=>(x>>i)&1);
   const D=rows.reduce((a,r)=>a+Number(!r.some(l=>l>0?v[l-1]:!v[-l-1])),0),W=[],S=[];
   for(let i=0;i<3;i++){
    let w=0,s=0;for(const o of opts[i]){
     const ok=o.j<0?v[i]===o.b:(v[i]^v[o.j])===(o.b^o.t);
     if(ok){w+=o.w;s+=o.w*(o.b?1:-1);}
    }W.push(w);S.push(s);
   }cache.push({D,W,S});
  }
  function ev(t){
   let Z=0n,F=0n;
   for(const {D,W,S} of cache){let z=1n;for(let i=0;i<3;i++)z*=BigInt(16*W[i]+t[i]*S[i]);Z+=z;F+=BigInt(D)*z;}
   if(Z<=0n)throw Error('partition');return {Z,F};
  }
  const z=ev([0,0,0]);let stat=true;
  for(let i=0;i<3;i++)for(const s of [-1,1]){const t=[0,0,0];t[i]=s;if(cmp(ev(t),z)<0)stat=false;}
  if(stat)stationary0++;
  let best=z,bestT=[0,0,0];
  for(let t=0;t<8;t++){
   const v=Array.from({length:3},(_,i)=>((t>>i)&1)?1:-1),a=ev(v);
   if(cmp(a,best)<0){best=a;bestT=v;}
  }
  if(cmp(best,z)<0){allStrict++;if(!examples.gain)examples.gain={rows,own:own.slice(),z:FZ(z),best:FZ(best),bestT};}
  if(stat&&cmp(best,z)<0){
   stationaryBetter++;if(!examples.stationary)examples.stationary={rows,own:own.slice(),z:FZ(z),best:FZ(best),bestT};
  }
  let t=[0,0,0],cur=z,steps=0;
  while(true){
   let b=null,bt=null;
   for(let i=0;i<3;i++)for(const s of [-1,1])if(s!==t[i]){
    const v=t.slice();v[i]=s;const a=ev(v);
    if(cmp(a,cur)<0&&(!b||cmp(a,b)<0)){b=a;bt=v;}
   }
   if(!b)break;cur=b;t=bt;steps++;if(steps>27)throw Error('steps');
  }
  if(cmp(cur,z)<0)descentBetter++;
  if(cmp(cur,best)>0){
   descentSuboptimal++;
   if(!examples.suboptimal)examples.suboptimal={rows,own:own.slice(),z:FZ(z),cur:FZ(cur),t,steps,best:FZ(best),bestT};
  }
 }
 enumerate([],new Set());
}
console.log(JSON.stringify({sources,charts,stationary0,stationaryBetter,allStrict,descentBetter,descentSuboptimal,examples},null,2));
