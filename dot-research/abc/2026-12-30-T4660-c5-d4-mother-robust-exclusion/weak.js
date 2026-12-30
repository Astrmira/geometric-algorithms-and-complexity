function weakD4Bank(){
 let stock=d4MotherStock(1,1,0),P=stock.P,n=P.length,all=(1<<n)-1,R=P.map(p=>p.concat([-dot(p,p),1n])).concat([[0n,0n,0n,1n,0n]]),rays=new Map,stats={supports:0,rankDef:0,orientations:0,uniqueRays:0,signPatterns:0,raw:0,reduced:0,permanent:0},patterns=new Map;
 for(let F of C(n+1,4)){let w=Array.from({length:5},(_,k)=>(k%2?-1n:1n)*determinant(F.map(i=>R[i].filter((_,j)=>j!==k))));if(!w.some(x=>x!==0n)){stats.rankDef++;continue;}stats.supports++;let g=w.reduce((z,x)=>gcd(z,x),0n);w=w.map(x=>x/g);let W=w[3]===0n?[w,w.map(x=>-x)]:[w[3]>0n?w:w.map(x=>-x)];
 for(let u of W){stats.orientations++;if(rays.has(u.join()))continue;rays.set(u.join(),u);assert(u[3]>=0n&&F.every(i=>dot(R[i],u)===0n),'exact rank4 weak support ray');let I=0,Z=0;for(let i=0;i<n;i++){let z=dot(R[i],u);if(z>0n)I|=1<<i;else if(!z)Z|=1<<i;}patterns.set(I+':'+Z,{I,Z,u:u.map(String)});}}
 let D5=[...C(n+1,5)].find(F=>determinant(F.map(i=>R[i]))!==0n);assert(D5,'full score row rank5');stats.uniqueRays=rays.size;stats.signPatterns=patterns.size;
 let T=[...C(n,3)].map(mask),ID=new Map(T.map((m,i)=>[m,i])),raw=T.map(()=>new Set);
 for(let r of patterns.values()){if(pc(r.I)>10)continue;let I=Array.from({length:n},(_,i)=>i).filter(i=>(r.I|r.Z)>>i&1);for(let K of C(I.length,3)){let m=mask(K.map(i=>I[i])),E=r.I&(~m);if(pc(E)<=7)raw[ID.get(m)].add(E);}}
 function reduce(a){let b=[],M=new Set;for(let e of [...a].sort((a,b)=>pc(a)-pc(b)||a-b)){let yes=false;for(let s=e;;s=(s-1)&e){if(M.has(s)){yes=true;break;}if(!s)break;}if(!yes){M.add(e);b.push(e);}}return b;}
 let B=raw.map(a=>{stats.raw+=a.size;let b=reduce(a);stats.reduced+=b.length;if(b[0]===0)stats.permanent++;return b;});return {P,n,all,T,ID,B,rays:[...rays.values()].map(x=>x.map(String)),patterns:[...patterns.values()],D5,stats,reduce};
}
function weakD4CoreCover(W){
 const n=W.n,all=W.all,N=245157,F5=[...C(n,5)],candidates=[],cores=[],stats={candidates:0,excludedPermanent:0,excludedMandatory:0,initialCores:0,initialCovered:0,extraCores:0,checkedS:0,totalCovered:0,fail:0};
 function requirements(F){let m=mask(F),rs=new Set;for(let K of C(5,3)){let t=mask(K.map(i=>F[i]));for(let E of W.B[W.ID.get(t)]){if(!E)return null;if(!(E&m))rs.add(E);}}return W.reduce(rs);}
 function core(F,rs,S=all,variant=0){let U=mask(F),R=rs.filter(e=>!(e&U)).map(e=>e&S);if(R.some(x=>!x))return null;while(R.length){let best=-1,max=-1;for(let i=0;i<n;i++)if((S>>i&1)&&!(U>>i&1)){let cnt=0;for(let r of R)if(r>>i&1)cnt+=variant===0?1:1/pc(r);if(cnt>max){max=cnt;best=i;}}assert(best>=0&&max>0,'core hitting extension');U|=1<<best;R=R.filter(e=>!(e>>best&1));if(pc(U)>16)return null;}return U;}
 for(let F of F5){let rs=requirements(F);if(!rs){stats.excludedPermanent++;continue;}let mandatory=rs.filter(e=>pc(e)===1).reduce((a,b)=>a|b,mask(F));if(pc(mandatory)>16){stats.excludedMandatory++;continue;}let U=core(F,rs),V=core(F,rs,all,1);if(V!==null&&(U===null||pc(V)<pc(U)))U=V;let rec={F:mask(F),labels:F,rs,mandatory,U};candidates.push(rec);if(U!==null)cores.push({F:rec.F,U});}
 stats.candidates=candidates.length;stats.initialCores=cores.length;cores.sort((a,b)=>pc(a.U)-pc(b.U)||a.U-b.U||a.F-b.F);
 let covered=new Uint8Array(1<<n),used=[],cnt=0;
 function mark(C0){let u=C0.U,K=Array.from({length:n},(_,i)=>i).filter(i=>!(u>>i&1)),gain=0;for(let J of C(K.length,16-pc(u))){let S=u|mask(J.map(i=>K[i]));if(!covered[S]){covered[S]=1;gain++;cnt++;}}if(gain)used.push({...C0,gain});}
 for(let c of cores){mark(c);if(cnt===N)break;}stats.initialCovered=cnt;
 let failure=[],badCount=0;
 if(cnt<N){candidates.sort((a,b)=>(a.U===null?100:pc(a.U))-(b.U===null?100:pc(b.U))||a.rs.length-b.rs.length);
 for(let I of C(n,16)){let S=mask(I);if(covered[S])continue;stats.checkedS++;let q=candidates.find(q=>(q.F&S)===q.F&&(q.mandatory&S)===q.mandatory&&q.rs.every(e=>e&S));if(!q){failure.push(S);stats.fail++;continue;}let U=core(q.labels,q.rs,S);assert(U!==null&&(U&S)===U,'safe core inside target subset');mark({F:q.F,U});stats.extraCores++;if(cnt===N)break;}}
 stats.totalCovered=cnt;return {stats,used,failure,candidates:candidates.length};
}