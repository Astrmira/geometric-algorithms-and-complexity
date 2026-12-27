// Fixed proper balanced exact-five n=3,m=5 analytic source.
// Majority token SDR and true relaxed vs absolute-pin policy weight by truth word.
const rows=[[1,2,3],[-1,2,3],[1,-2,3],[1,2,-3],[-1,-2,-3]],own=[1,2,3,-3,-1];
const opts=Array.from({length:3},()=>[]);
for(let i=0;i<3;i++)for(let b=0;b<2;b++){
 const r=own.findIndex(o=>Math.abs(o)===i+1&&((o>0)?b===0:b===1));
 if(r<0)opts[i].push({b,w:2,j:-1});
 else for(const a of rows[r])if(Math.abs(a)!==i+1)opts[i].push({b,j:Math.abs(a)-1,t:a>0?1:0,w:1});
}
const Q=Array.from({length:3},()=>Array(3).fill(0)),B=Array.from({length:3},()=>Array(3).fill(0));
for(let i=0;i<3;i++)for(const o of opts[i])if(o.j>=0){
 Q[i][o.j]+=o.w;B[i][o.j]+=o.w*((o.b^o.t)?-1:1);
}
let Z=0,P=0;const results=[];
for(let x=0;x<8;x++){
 const v=[0,1,2].map(i=>(x>>i)&1);let rz=1,pz=1;
 for(let i=0;i<3;i++){
  let w=0,p=0;
  for(const o of opts[i]){
   if(o.j<0){if(v[i]===o.b){w+=o.w;p+=o.w;}}
   else {if((v[i]^v[o.j])===(o.b^o.t))w+=o.w;if(v[i]===o.b&&v[o.j]===o.t)p+=o.w;}
  }
  rz*=w;pz*=p;
 }
 const d=rows.filter(r=>!r.some(a=>a>0?v[a-1]:!v[-a-1])).length;
 Z+=rz;P+=pz;results.push({x,v,d,rz,pz});
}
if(Z!==44||P!==7)throw Error('weight mismatch');
console.log(JSON.stringify({rows,own,opts,QnumeratorDen4:Q,BnumeratorDen4:B,Z,P,results},null,2));
