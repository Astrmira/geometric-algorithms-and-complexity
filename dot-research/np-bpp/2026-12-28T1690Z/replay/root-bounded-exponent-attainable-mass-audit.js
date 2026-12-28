function boundedExponentMassAudit(seed=0xb9e72a17,tests=100){
 let st=seed>>>0;function rnd(n){st^=st<<13;st^=st>>>17;st^=st<<5;return(st>>>0)%n}
 const idx=(v,mods)=>v.reduceRight((s,x,i)=>s*mods[i]+x,0),vec=(i,mods)=>mods.map(m=>{let x=i%m;i=Math.floor(i/m);return x}),add=(a,b,m)=>a.map((x,i)=>(x+b[i])%m[i]),sub=(a,b,m)=>a.map((x,i)=>(x+m[i]-b[i])%m[i]),M=m=>m.reduce((x,y)=>x*y,1),phase=(c,v,m)=>v.reduce((s,x,i)=>s+(12/m[i])*c[i]*x,0)%12;
 function dp(S,mods){const N=M(mods);let f=Array(N).fill(0n),den=1n;f[0]=1n;for(let L of S){let g=Array(N).fill(0n);for(let i=0;i<N;i++)if(f[i])for(let v of L)g[idx(add(vec(i,mods),v,mods),mods)]+=f[i];f=g;den*=BigInt(L.length)}return {f,den}}
 function group(S,mods){const g=new Map([[0,mods.map(()=>0)]]),ds=S.flatMap(L=>L.map(v=>sub(v,L[0],mods)));for(let d of ds){let old=[...g.values()];for(let v of old){let x=v;for(let j=0;j<12;j++){x=add(x,d,mods);const k=idx(x,mods);if(g.has(k))break;g.set(k,x)}}}return g}
 function verify(S,w,mods){const N=M(mods),s=Math.ceil(Math.log2(N)),T=100*(s+1);let now=S.map((L,i)=>({L,w:w[i]})),ncond=0,steps=0,dense=false;
 const target=S.reduce((v,L,i)=>add(v,L[w[i]],mods),mods.map(()=>0));const D=dp(S,mods),mass=D.f[idx(target,mods)],den=D.den;const alphaDen=3n**BigInt(T*s)*2n*BigInt(N);if(mass*alphaDen<den)throw Error("global mass lower false");
 let remTarget=target;
 for(;;){if(!now.length)break;const G=group(now.map(x=>x.L),mods);if(G.size===1)break;let light=null;
 for(let z=1;z<N;z++){let ch=vec(z,mods);if(![...G.values()].some(v=>phase(ch,v,mods)!==0))continue;let act=now.map((x,i)=>x.L.some(v=>phase(ch,sub(v,x.L[0],mods),mods)!==0)?i:-1).filter(i=>i>=0);if(act.length<T){light=new Set(act);break}}
 if(!light){dense=true;const D2=dp(now.map(x=>x.L),mods);const base=now.reduce((v,x)=>add(v,x.L[0],mods),mods.map(()=>0));for(let u of G.values()){let p=D2.f[idx(add(base,u,mods),mods)];if(p*2n*BigInt(G.size)<D2.den)throw Error("dense lemma")};break}
 let old=G.size,keep=[];now.forEach((o,i)=>{if(light.has(i)){ncond++;remTarget=sub(remTarget,o.L[o.w],mods)}else keep.push(o)});now=keep;steps++;let ne=group(now.map(x=>x.L),mods);if(ne.size*2>old)throw Error("not proper subgroup");if(steps>s||ncond>T*s)throw Error("step bound");
 const reach=now.reduce((v,x)=>add(v,x.L[x.w],mods),mods.map(()=>0));if(idx(reach,mods)!==idx(remTarget,mods))throw Error("lost witness");
 }
 return {N,T,steps,ncond,dense,mass:mass.toString(),den:den.toString()};
 }
 let r={tests,groups:0,steps:0,conditioned:0,denseCases:[],minNumerator:null};
 for(let i=0;i<tests;i++){const mods=[[2,3,4],[4,3],[2,2,3],[4,4]][rnd(4)],n=2+rnd(10),S=Array.from({length:n},()=>Array.from({length:2+rnd(2)},()=>mods.map(m=>rnd(m)))),w=S.map(a=>rnd(a.length)),v=verify(S,w,mods);r.groups+=n;r.steps+=v.steps;r.conditioned+=v.ncond}
 for(const k of [400,600]){const mods=[4,3],S=Array.from({length:2*k},(_,j)=>j<k?[[0,0],[1,0]]:[[0,0],[0,1]]),w=S.map((_,i)=>i%2),z=verify(S,w,mods);r.denseCases.push({k,...z})}
 return r;
}
if(typeof require!=="undefined")console.log(JSON.stringify(boundedExponentMassAudit(),null,2));