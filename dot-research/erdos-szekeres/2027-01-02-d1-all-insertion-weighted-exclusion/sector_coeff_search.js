const fs=require("fs");const input=JSON.parse(fs.readFileSync(process.argv[2],"utf8"));function choose(n,k){if(n<0||k<0||k>n)return 0n;let z=1n;for(let i=1;i<=k;i++)z=z*BigInt(n-i+1)/BigInt(i);return z;}
function coeff(D,A,B,s,K){let n=D.u.length,w=Array.from({length:A+1},(_,e)=>Array.from({length:B+1},(_,f)=>choose(A+B-e-f,A-e))),states=new Map([[D.v.map(x=>Math.min(x,B+1)).join(","),{v:0n,e:[],f:[]}]]),peak=1,work=0;
for(let j=n-1;j>=0;j--){let next=new Map();function upd(key,obj){let old=next.get(key);if(!old||obj.v>old.v)next.set(key,obj);}
for(let [key,obj] of states){let X=key.split(",").map(Number),F=X[j],Y=X.slice(0,j),k=Y.join(",");upd(k,{v:obj.v,e:[null,...obj.e],f:[null,...obj.f]});work++;
if(F<=B)for(let E=D.u[j];E<=Math.min(A,K);E++){let Z=Y.map((x,i)=>Math.min(B+1,Math.max(x,D.H[i][j]-s-E))),key=Z.join(",");upd(key,{v:obj.v+w[E][F],e:[E,...obj.e],f:[F,...obj.f]});work++;}}
states=next;peak=Math.max(peak,states.size);if(states.size>1000000)return{skip:true,peak,work};}
let r=states.get("");return{value:r.v,peak,work,e:r.e,f:r.f};}
let stats={tables:input.length,checked:0,tests:0,skipped:0,peak:0,work:0,eq:0},wins=[],rows=[];let limit=process.argv[4]==="all";
outer:for(let id=0;id<input.length;id++){let D=input[id].D,K=Math.max(...D.u,...D.v,...D.H.flat()),equal=0,minRat=Infinity;
for(let s=0;s<=(limit?K:0);s++)for(let A=0;A<=2*K;A++)for(let B=0;B<=2*K-A;B++){let target=choose(A+B,A)+BigInt(s)*choose(A+B-2,A-1),r=coeff(D,A,B,s,K);stats.tests++;stats.peak=Math.max(stats.peak,r.peak);stats.work+=r.work;if(r.skip){stats.skipped++;continue;}if(r.value===target){stats.eq++;equal++;}if(r.value>target){let w={id,q:input[id].q,K,A,B,s,value:String(r.value),target:String(target),e:r.e,f:r.f,D};wins.push(w);console.log("WIN "+JSON.stringify(w));break outer;}}
stats.checked++;rows.push({id,K,equal});if(id%50===49)console.log("AT "+JSON.stringify(stats));}
fs.writeFileSync(process.argv[3],JSON.stringify({stats,wins,rows}));console.log("DONE "+JSON.stringify({stats,wins:wins.length}));
