const fs=require("fs"),path=require("path"),base=process.argv[2]||__dirname,B=JSON.parse(fs.readFileSync(path.join(base,"bank.json"),"utf8"));let S=B.sequence,N=64,Lall=new Map(),checks=0;const ck=(x,m)=>{checks++;if(!x)throw Error(m+" "+checks)};
for(let T=0;T<8;T++)for(let w=0;w<N;w++){let ds=[w>>4,(w>>2)&3,w&3];if(ds.some((x,i)=>(T>>i&1)&&x!==0))continue;let v=[0,1,2,3].map(t=>ds.map((x,i)=>(T>>i&1)?t:x).reduce((a,x)=>4*a+x,0));Lall.set(T+","+w,v)}
ck(Lall.size===125&&S.length===72&&new Set(S.map(l=>l.S+","+l.w)).size===72&&S.filter(l=>l.S).length===30,"actual patterns");for(let l of S)ck(JSON.stringify(l.v)===JSON.stringify(Lall.get(l.S+","+l.w)),"actual evaluation words");
let H=Array.from({length:4},()=>Array(N).fill(null)),a=[0,0,0,0],pathShares=0;
for(let i=0;i<S.length;i++){if(i>0){let same=S[i].v.map((w,t)=>w===S[i-1].v[t]?t:-1).filter(t=>t>=0);ck(same.length<=1,"distinct patterns share at most one slice");let d=[1,1,1,1];if(same.length){let t=same[0];d[t]=0;d[(t+2)%4]=2;pathShares++}a=a.map((x,t)=>x+d[t])}
ck(a[0]+a[2]===a[1]+a[3],"planar pattern heights");for(let t=0;t<4;t++){let w=S[i].v[t];ck(H[t][w]===null||H[t][w]===a[t],"evaluation fiber contiguous");H[t][w]=a[t]}}
for(let t=0;t<4;t++){let extra=1000;for(let w=0;w<N;w++)if(H[t][w]===null)H[t][w]=extra++;ck(new Set(H[t]).size===64,"heights distinct within slice")}
ck(JSON.stringify(H)===JSON.stringify(B.heights),"height bank");
let P=Array.from({length:256},(_,i)=>{let t=i&3,w=i>>2,q=[[0,0],[1,0],[1,1],[0,1]][t];return [4*q[0],4*q[1],4*H[t][w]+(t===3?1:0)]}),L=S.map(l=>l.v.map((w,t)=>4*w+t));
ck(JSON.stringify(P)===JSON.stringify(B.P)&&JSON.stringify(L)===JSON.stringify(B.L),"actual integer coordinates");ck(new Set(P.map(p=>p.join(","))).size===256,"all points distinct");
const sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for(let T of L)ck(dot(cross(sub(P[T[1]],P[T[0]]),sub(P[T[2]],P[T[0]])),sub(P[T[3]],P[T[0]]))!==0,"full volume");
let shared=0,disjoint=0,strict=0,fiberUsed=0;for(let t=0;t<4;t++)fiberUsed+=new Set(S.map(l=>l.v[t])).size;
for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){let s=L[i].filter(w=>L[j].includes(w));ck(s.length<=1,"common label count");if(s.length)shared++;else disjoint++;let st=s.length?s[0]&3:-1;
for(let t=0;t<4;t++){let ai=H[t][S[i].v[t]],aj=H[t][S[j].v[t]];let p=2*(ai+aj)+(st===3?1:0); // midpoint affine plane, common offset if shared at t=3
let A=P[L[i][t]][2],C=P[L[j][t]][2];ck(A<=p&&C>=p,"ordered separator");if(t===st){ck(A===p&&C===p,"shared plane")}else{ck(A<p&&C>p,"strict exclusive vertices");strict+=2}}
}
console.log(JSON.stringify({patterns:72,columns:42,mixed:30,points:256,nonzeroVolumes:72,adjacentShared:pathShares,distinctSliceFibers:fiberUsed,pairs:shared+disjoint,shared,disjoint,strictCornerComparisons:strict,checks},null,2));