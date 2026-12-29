"use strict";
const result=(()=>{
const spec=[{O:2,M:2,S:5,w:3},{O:3,M:2,S:3,w:2},{O:1,M:3,S:7,w:2},{O:2,M:2,S:6,w:4},{O:3,M:2,S:4,w:3},{O:4,M:2,S:2,w:2}];
function canon(s){let r=s.split("").reverse().join(""),a=[];for(let i=0;i<s.length;i++)a.push(s.slice(i)+s.slice(0,i),r.slice(i)+r.slice(0,i));return a.sort()[0];}
function shapes({O,M,S}){let H=new Set();function rec(s,o,m,k){if(o+m+k===0){let t=s+s.slice(0,2);if(!t.includes("MM")&&!t.includes("SSS"))H.add(canon(s));return;}if(o)rec(s+"A",o-1,m,k);if(m&&!s.endsWith("M"))rec(s+"M",o,m-1,k);if(k&&!s.endsWith("SS"))rec(s+"S",o,m,k-1);}rec("",O,M,S);return [...H].sort();}
function solve(s,maxElig,limit=100000){
const n=s.length,old=[],os=Array(n).fill(-1),matched=Array(n).fill(-1),pos=[],OP=[],ordinary=[],N=n+[...s].filter(c=>c!=="M").length;
let p=0;
for(let i=0;i<n;i++){pos[i]=p++;if(s[i]==="M"){matched[i]=(i+1)%n;matched[(i+1)%n]=i;}else{os[i]=old.length;old.push({type:s[i],u:i,v:(i+1)%n,p:p++});OP.push(p-1);}}
for(let i=0;i<n;i++)ordinary[i]=s[i]!=="M"&&s[(i+n-1)%n]!=="M";
const q=old.length,all=n+q,P=pos.concat(OP),Areq=old.map(o=>[o.u,o.v]),req=(i,j)=>i>=n&&Areq[i-n].includes(j);
const alt=(a,b,c,d)=>{let x=(P[b]-P[a]+N)%N,y=(P[c]-P[a]+N)%N,z=(P[d]-P[a]+N)%N;return new Set([a,b,c,d]).size===4&&((y<x)!==(z<x))};
let vars=0,cl=[],meta=[],full=[],ext=[],I=[],Y=[],main=[];
function v(label){vars++;meta[vars]=label;return vars;}
function C(xs){xs=[...new Set(xs.filter(Boolean))];if(xs.some(x=>xs.includes(-x)))return;cl.push(xs);}
for(let i=0;i<all;i++){full[i]=Array(all).fill(0);ext[i]=Array(all).fill(0);}
for(let i=0;i<all;i++)for(let j=i+1;j<all;j++){
 if(i<n&&j<n&&((i+1)%n===j||(j+1)%n===i)&&matched[i]!==j)continue;
 if(req(j,i)||req(i,j))continue;
 full[i][j]=full[j][i]=v("F:"+i+":"+j);ext[i][j]=ext[j][i]=v("E:"+i+":"+j);main.push(full[i][j],ext[i][j]);C([-ext[i][j],full[i][j]]);
 if(i>=n)C([full[i][j]]);
}
for(let i=0;i<n;i++){I[i]=Array(n).fill(0);for(let j=0;j<i;j++)if(matched[i]!==j){I[i][j]=I[j][i]=v("I:"+i+":"+j);main.push(I[i][j]);}}
const f=(i,j)=>full[i][j],e=(i,j)=>ext[i][j],ii=(i,j)=>I[i][j];
function imp(ante,out){if(ante.some(a=>a===0))return;C(ante.map(a=>-a).concat(out));}
function gatefree(i,j){let lo=(P[j]-P[i]+N)%N;for(let h=0;h<n;h++)if(!ordinary[h]){let k=(P[h]-P[i]+N)%N;if(k>0&&k<lo)return false;}return true;}
for(let i=0;i<n;i++)if(ordinary[i])for(let j=0;j<all;j++)if(e(i,j)&&(gatefree(i,j)||gatefree(j,i)))C([-e(i,j)]);
for(let i=0;i<n;i++)if(matched[i]>i){let j=matched[i];C([e(i,j)]);for(let r=0;r<all;r++)imp([f(r,i),f(r,j)],[]);for(let r=0;r<all;r++)for(let z=0;z<all;z++){imp([f(r,i),f(j,z)],[f(r,z)]);imp([f(r,j),f(i,z)],[f(r,z)]);imp([e(r,i),e(j,z)],[e(r,z)]);imp([e(r,j),e(i,z)],[e(r,z)]);}}
for(let o=0;o<q;o++){
 let a=n+o,[h,k]=Areq[o];
 if(matched[h]>=0&&f(matched[h],k))C([-f(matched[h],k)]);
 if(matched[k]>=0&&f(matched[k],h))C([-f(matched[k],h)]);
 for(let j=0;j<all;j++)if(j!==a){imp([f(h,j)],[f(a,j)]);imp([f(k,j)],[f(a,j)]);imp([e(h,j)],[e(a,j)]);imp([e(k,j)],[e(a,j)]);if(old[o].type==="S"){imp([f(a,j)],[f(h,j),f(k,j)]);imp([e(a,j)],[e(h,j),e(k,j)]);}}
}
for(let a=0;a<all;a++)for(let b=a+1;b<all;b++)for(let c=b+1;c<all;c++)for(let d=c+1;d<all;d++){
 for(let [i,j,k,l] of [[a,b,c,d],[a,c,b,d],[a,d,b,c]])if(alt(i,j,k,l)&&e(i,j)&&e(k,l)){
  for(let u of [e(i,k),e(j,l)])for(let w of [e(i,l),e(j,k)])imp([e(i,j),e(k,l)],[u,w]);
 }
}
for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(ii(a,b)){
 if(ordinary[a]||ordinary[b])imp([ii(a,b),f(a,b)],[]);
 for(let c=a+1;c<n;c++)for(let d=c+1;d<n;d++)if(ii(c,d)&&alt(a,b,c,d))imp([ii(a,b),ii(c,d)],[]);
 for(let r=0;r<all;r++){imp([ii(a,b),f(r,a),f(r,b)],[]);for(let z=0;z<all;z++){imp([ii(a,b),f(r,a),f(b,z)],[f(r,z)]);imp([ii(a,b),f(r,b),f(a,z)],[f(r,z)]);}}
 for(let o=0;o<q;o++)for(let [h,k] of [Areq[o],Areq[o].slice().reverse()]){if(k===a)imp([ii(a,b),f(h,b)],[]);if(k===b)imp([ii(a,b),f(h,a)],[]);}
}
for(let o=0;o<q;o++)if(old[o].type==="A"){
 let y=v("Y:"+o);main.push(y);Y.push(y);
 for(let [h,k] of [Areq[o],Areq[o].slice().reverse()])if(ordinary[h]){
  let a=os[h],b=os[(h+n-1)%n],nb=a===o?b:a;
  if(nb<0||nb===o)throw Error("bad W neighbor");
  C([y,f(k,n+nb)]);
 }
}
function combinations(z,j,L){if(L.length===maxElig+1){C(L.map(x=>-x));return;}for(let i=j;i<z.length;i++)combinations(z,i+1,L.concat(z[i]));}
if(Y.length>maxElig)combinations(Y,0,[]);
const W=new Map();
for(let i=0;i<all;i++)for(let j=0;j<all;j++)if(i!==j&&f(i,j)){
 let ch=[];
 for(let h=0;h<n;h++)if(e(i,h))for(let l=0;l<n;l++)if(ii(h,l)&&f(l,j)){
  // An interior comparator witnesses the necessary prefix and suffix. Sharing these triples reduces auxiliaries.
  let tt=[e(i,h),ii(h,l),f(l,j)].sort((a,b)=>a-b),key=tt.join(",");
  let z=W.get(key);if(!z){z=v("W:"+key);W.set(key,z);for(let u of tt)C([-z,u]);}
  ch.push(z);
 }
 C([-f(i,j),e(i,j),...ch]);
}
// Clause solver with dynamic branching. Exhaustion or cap is explicitly distinguished.
let nodes=0,model=null,lim=false;const t0=Date.now();
function rec(A){if(model||lim)return;if(++nodes>limit){lim=true;return;}
 while(true){let change=false;for(let L of cl){let u=0,last=0,sat=false;for(let x of L){let r=A[Math.abs(x)];if(r===(x>0?1:-1)){sat=true;break;}if(r===0){u++;last=x;}}if(sat)continue;if(u===0)return;if(u===1){A[Math.abs(last)]=last>0?1:-1;change=true;}}if(!change)break;}
 let scores=new Float64Array(vars+1),any=false;
 for(let L of cl){let u=[];let sat=false;for(let x of L){let r=A[Math.abs(x)];if(r===(x>0?1:-1)){sat=true;break;}if(r===0)u.push(x);}if(sat)continue;any=true;let w=1/u.length;for(let x of u)scores[Math.abs(x)]+=w;}
 if(!any){model=main.filter(x=>A[x]===1).map(x=>meta[x]);return;}
 let z=0;for(let x of main)if(scores[x]>(scores[z]||0))z=x;if(!z)for(let x=1;x<=vars;x++)if(scores[x]>(scores[z]||0))z=x;if(!z)throw Error("solver missing variable");
 for(let d of [-1,1]){let B=A.slice();B[z]=d;rec(B);}
}
rec(new Int8Array(vars+1));return {s,maxElig,vars,clauses:cl.length,nodes,surv:model!==null,lim,ms:Date.now()-t0,model};
}
return {spec,shapes:spec.map(x=>shapes(x)),solve};
})();
const output=[];for(let i=0;i<result.spec.length;i++)for(const s of result.shapes[i]){const z=result.solve(s,result.spec[i].w-2,30000);output.push({i,...z});}console.log(JSON.stringify(output));
