'use strict';
function gcd(a,b){a=a<0n?-a:a;while(b){let t=a%b;a=b;b=t;}return a||1n;}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);let g=gcd(a,b);return [a/g,b/g];}
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
function assert(x,msg){if(!x)throw Error(msg);}
function g(t,type){if(t===0)return Q(1);if(type==='line')return t===1?Q(1,2):Q(0);if(type==='point')return Q(0);if(type==='convex')return Q(1,t);return t===1?Q(1):Q(2,t+1);}
function allocation(w,types,s){let dp=Array(s+1).fill(null);dp[0]={v:Q(0),t:[]};
 for(let i=0;i<w.length;i++){let next=Array(s+1).fill(null);for(let j=0;j<=s;j++)if(dp[j])for(let t=0;t+j<=s;t++){
  let v=add(dp[j].v,mul(Q(w[i]),g(t,types[i])));if(!next[t+j]||cmp(v,next[t+j].v)<0)next[t+j]={v,t:dp[j].t.concat(t)};}dp=next;}return dp[s];}
function bound1(K){if(K===1)return Q(1);if(K===2)return Q(2);if(K===3)return Q(9,4);if(K===4)return Q(5,2);return Q(2*K*(K-1),(K-2)*(K-1)+4);}
function bound2(K){if(K===1)return Q(1);if(K===2)return Q(2);if(K===3)return Q(12,5);if(K===4)return Q(14,5);return Q(3);}
function quotas(){let stats={oneCases:0,twoCases:0};let max1=[],max2=[];
 for(let K=2;K<=32;K++){
  let best=Q(0);for(let a=0;a<=100;a++){let v=allocation([a,100-a],['plane','line'],K-1).v,ratio=mul(v,Q(K,100));
   assert(cmp(ratio,bound1(K))<=0,'plane+line formula');if(cmp(ratio,best)>0)best=ratio;stats.oneCases++;}
  max1.push({K,example:best.join('/'),formula:bound1(K).join('/')});
 }
 // Two-line masses: coarse grid for all K, exhaustive fine grid for small K where cases split.
 for(let K=2;K<=24;K++){let best=Q(0),N=K<=8?36:18;
  for(let a=0;a<=N;a++)for(let b=0;b<=N-a;b++){let v=allocation([a,b,N-a-b],['plane','line','line'],K-1).v,ratio=mul(v,Q(K,N));
   assert(cmp(ratio,bound2(K))<=0,'plane+two lines all K');if(cmp(ratio,best)>0)best=ratio;stats.twoCases++;}
  max2.push({K,example:best.join('/'),formula:bound2(K).join('/')});
 }
 return {stats,max1,max2};
}
let seed=192081;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n;}
function dot(a,b){return a.reduce((s,x,i)=>s+x*b[i],0);}
function tracesPlane(P){
 let N=P.length,S=new Set([0,(1<<N)-1]),dirs=[];
 for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
  let dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1],u=[dy,-dx],v=[dx,dy],M=1;
  for(let x of P)for(let y of P)M=Math.max(M,1+Math.abs(dot(v,x)-dot(v,y)));
  for(let sign of [-1,1])for(let turn of [-1,1])dirs.push([sign*M*u[0]+turn*v[0],sign*M*u[1]+turn*v[1]]);
 }
 for(let d of dirs){let ord=P.map((p,i)=>({i,val:dot(p,d)})).sort((a,b)=>a.val-b.val);for(let i=1;i<N;i++)assert(ord[i-1].val!==ord[i].val,'perturbed generic directions');
  let m=0;for(let v of ord){m|=1<<v.i;S.add(m);}}
 return [...S];
}
function tracesLine(n){let S=[],m=0;for(let i=0;i<=n;i++){if(i)m|=1<<(i-1);S.push(m,((1<<n)-1)^m);}return[...new Set(S)];}
function local(gp,t){let N=gp.w.length,all=(1<<N)-1;if(t>=N)return {mask:all,maxMiss:0};
 let mass=gp.traces.map(m=>gp.w.reduce((s,w,i)=>s+((m&(1<<i))?w:0),0)),best=Infinity,bmask=0,visited=0;
 for(let mask=0;mask<=all;mask++){let p=0;for(let m=mask;m;m&=m-1)p++;if(p!==t)continue;visited++;let worst=0;for(let j=0;j<gp.traces.length;j++)if(!(mask&gp.traces[j]))worst=Math.max(worst,mass[j]);
 if(worst<best){best=worst;bmask=mask;}}
 return{mask:bmask,maxMiss:best,visited};
}
function geometry(){let stats={banks:0,planeTraces:0,lineTraces:0,localSelections:0,globalTraces:0,actualMissChecks:0,localRuleChecks:0},records=[];
 for(let b=0;b<45;b++){let groups=[],p=[],n=6+rnd(5);while(p.length<n){let a=[rnd(21)-10,rnd(21)-10];if(p.every(q=>q[0]!==a[0]||q[1]!==a[1]))p.push(a);}
  groups.push({p:p.map(a=>[...a,0]),w:p.map(()=>1+rnd(20)),traces:tracesPlane(p),type:'plane'});stats.planeTraces+=groups[0].traces.length;
  for(let j=0;j<(b%2?2:1);j++){let m=3+rnd(6);groups.push({p:Array.from({length:m},(_,i)=>[20*j+2*i,-15*j+i,3+3*i+2*j]),w:Array.from({length:m},()=>1+rnd(20)),traces:tracesLine(m),type:'line'});stats.lineTraces+=groups.at(-1).traces.length;}
  let weights=groups.map(g=>g.w.reduce((s,w)=>s+w,0)),types=groups.map(g=>g.type),K=3+rnd(9),a=allocation(weights,types,K-1),localNets=groups.map((g,i)=>{let r=local(g,a.t[i]);assert(cmp(Q(r.maxMiss),mul(Q(weights[i]),gfn(a.t[i],types[i])))<=0,'exact weighted local net guarantee');stats.localRuleChecks++;stats.localSelections+=r.visited||0;return r;});
  let F=groups.flatMap((g,i)=>g.p.map((p,j)=>({p,w:g.w[j],selected:!!(localNets[i].mask&(1<<j))}))),localChecks=0,missed=0;
  for(let q=0;q<100;q++){let normal=Array.from({length:3},()=>rnd(15)-7);if(normal.every(v=>v===0))normal[0]=1;
   let S=F.map(f=>dot(f.p,normal)),th=[...new Set(S)];th.push(Math.min(...th)-1);
   for(let h of th){let hits=0,weight=0;for(let i=0;i<F.length;i++)if(S[i]>h){weight+=F[i].w;if(F[i].selected)hits++;}
    if(!hits){assert(cmp(Q(weight),a.v)<=0,'actual mixed-layer missed halfspace upper');stats.actualMissChecks++;missed++;}
    stats.globalTraces++;localChecks++;}}
  stats.banks++;records.push({b,K,weights,types,quotas:a.t,upper:a.v.join('/'),actualTraces:localChecks,missed});
 }
 return{stats,records};
}
// Avoid a local variable named g shadowing the quota function.
const gfn=g;
function run(){return {quotas:quotas(),geometry:geometry()};}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(run(),null,2));
