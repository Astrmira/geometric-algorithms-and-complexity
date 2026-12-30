
function* C(n,k,s=0,a=[]){if(!k){yield a;return;}for(let i=s;i<=n-k;i++)yield*C(n,k-1,i+1,a.concat(i));}
const pc=x=>{let c=0;while(x){x&=x-1;c++;}return c;},mask=a=>a.reduce((s,i)=>s|1<<i,0);
function listPaths(){let path=new Set;for(let b=0;b<8;b++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j){let k=3-i-j,c=b^1<<i,d=c^1<<j,e=d^1<<k;path.add(mask([b,c,d,e]));}return [...path].sort((a,b)=>a-b);}
function faces5(){let F=[...C(5,3)],paths=listPaths(),A=F.map(J=>paths.map(p=>{let m=0;for(let x=0;x<32;x++){let b=J.reduce((s,j,k)=>s|((x>>j&1)<<k),0);if(!(p>>b&1))m=(m|1<<x)>>>0;}return m;}));return {F,paths,A};}
function universalTable(){let {F,paths,A}=faces5(),R=Array(1024).fill(null),stats={tests:0,joins:0,prunes:0,negative:0,universal:0},hist={};
 for(let k=0;k<=10;k++)for(let J of C(10,k)){let t=mask(J);if(J.some(i=>R[t^1<<i]&&!R[t^1<<i].ok)){let i=J.find(i=>R[t^1<<i]&&!R[t^1<<i].ok);R[t]={ok:false,inherit:t^1<<i};stats.negative++;continue;}stats.tests++;let states=new Map([[0xffffffff,[]]]),bad=null;for(let f of J){let next=new Map;for(let [m,w] of states){for(let [i,a] of A[f].entries()){let x=(m&a)>>>0;stats.joins++;if(!x){bad=w.concat([[f,i]]);break;}if(!next.has(x))next.set(x,w.concat([[f,i]]));}if(bad)break;}if(bad)break;
 let list=[...next].sort((a,b)=>pc(a[0])-pc(b[0])),keep=new Map;for(let [x,w] of list){if([...keep.keys()].some(y=>((y&x)>>>0)===y)){stats.prunes++;continue;}keep.set(x,w);}states=keep;}
 if(bad){R[t]={ok:false,cert:bad};stats.negative++;}else{R[t]={ok:true,states:states.size};stats.universal++;hist[k]=(hist[k]||0)+1;}}
 // independently verify every negative certificate and inheritance; independent exhaustive recursion for all universal sets up to size4.
 let check=0;function getbad(t){let a=R[t];if(a.ok)return null;return a.cert||getbad(a.inherit);}for(let t=0;t<1024;t++)if(!R[t].ok){let m=0xffffffff;for(let [i,j] of getbad(t)){if(!(t>>i&1))throw Error('outside witness');m=(m&A[i][j])>>>0;check++;}if(m)throw Error('nonempty negative witness');}
 let brute=0,bruteUniversal=0;for(let t=0;t<1024;t++)if(R[t].ok&&pc(t)<=4){let J=Array.from({length:10},(_,i)=>i).filter(i=>t>>i&1);function rec(i,m){if(i===J.length){brute++;if(!m)throw Error('universal counterexample');return;}for(let a of A[J[i]])rec(i+1,(m&a)>>>0);}rec(0,0xffffffff);bruteUniversal++;}
 return {F,paths,R,stats,hist,check,brute,bruteUniversal};}
