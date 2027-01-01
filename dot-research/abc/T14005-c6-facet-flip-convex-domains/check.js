const fs=require('fs'),crypto=require('crypto');const files=[["neighborly7_4inscribed.txt","4f9d47ae9b09a9f0369f4872a8b293db6287818c"],["neighborly8_4inscribed.txt","c070b77d60422feb085008756c1a780e945932f9"],["neighborly9_4inscribed.txt","be0a680cb1535d534515dcaeb10564420fff2075"],["neighborly10_4inscribed.txt","edd23e79293c9fede2fa52a2e6d144c7900769bb"],["neighborly10_6inscribed.txt","5fef1cfc387a534138ecfdd3da4395e49687375e"]];const args=process.argv.slice(2);const DATA=files.map(([name,hash],i)=>{let raw=fs.readFileSync(args[i]||name),sha=crypto.createHash('sha1').update('blob '+raw.length+'\0').update(raw).digest('hex');if(sha!==hash)throw Error(name+' SHA1 mismatch '+sha);return raw.toString()});const SHARP=JSON.parse(fs.readFileSync(args[5]||'sharp.json'));

"use strict";
function ck(x,s=""){if(!x)throw Error(s)}
const pc=x=>{let s=0;while(x){s++;x&=x-1}return s};
function ids(x){let a=[];for(let j=0;x;x>>>=1,j++)if(x&1)a.push(j);return a}
function sub(m,k){let a=[];for(let t=m;t;t=(t-1)&m)if(pc(t)===k)a.push(t);return a}
function det(A){let a=A.map(r=>r.map(BigInt)),n=a.length,sg=1n,prev=1n;for(let i=0;i<n-1;i++){let j=i;while(j<n&&!a[j][i])j++;if(j===n)return 0n;if(j!==i){[a[i],a[j]]=[a[j],a[i]];sg=-sg}let p=a[i][i];for(let j=i+1;j<n;j++)for(let k=i+1;k<n;k++)a[j][k]=(a[j][k]*p-a[j][i]*a[i][k])/prev;for(let j=i+1;j<n;j++)a[j][i]=0n;prev=p}return sg*a[n-1][n-1]}
function abs(x){return x<0n?-x:x}
function gcd(a,b){a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a}
function parse(s){const a=[...s.matchAll(s.includes("(")?/\(([^()]*)\)/g:/\[([^\[\]]*)\]/g)].map(m=>m[1].split(",").map(x=>{let q=x.trim().split("/");return [BigInt(q[0]),q.length>1?BigInt(q[1]):1n]}));return a.map(row=>{let L=row.reduce((s,[a,b])=>s/gcd(s,b)*b,1n);return [L,...row.map(([a,b])=>a*(L/b))]})}
function orderSign(chi,F,i,j){let a=chi[F|(1<<i)|(1<<j)],p=pc(F&~((1<<(i+1))-1))+pc((F|(1<<i))&~((1<<(j+1))-1));return p%2?-a:a}

function cat(H){let n=H.length,d=H[0].length-1,N=(1<<n)-1,chi=new Int8Array(N+1);ck(d%2===0&&H.every(p=>p[0]**2n===p.slice(1).reduce((s,x)=>s+x*x,0n)));
 for(let K of sub(N,d+1)){let z=det(ids(K).map(i=>H[i]));ck(z!==0n);chi[K]=z>0n?1:-1}
 let bases=sub(N,d+1),Fs=sub(N,d);
 function facets(chi){let F=[];for(let K of Fs){let sign=0,valid=true;for(let i of ids(N^K)){let a=chi[K|(1<<i)]*(pc(K&~((1<<(i+1))-1))%2?-1:1);if(sign&&sign!==a){valid=false;break}sign=a}if(valid)F.push(K)}return F}
 let F=facets(chi);ck(sub(N,d/2).every(A=>F.some(K=>(K&A)===A)),"actual neighborly");
 let valid=[];
 for(let L of F){let out=ids(N^L),A=ids(L),ref=0,good=true;for(let i=0;i<out.length;i++)for(let j=i+1;j<out.length;j++){let g=0;for(let k=0;k<A.length;k++)if(orderSign(chi,L^(1<<A[k]),out[i],out[j])>0)g|=1<<k;let key=Math.min(g,((1<<d)-1)^g);if(!ref)ref=key+1;else if(ref!==key+1)good=false}if(good)valid.push(L)}
 function flip(chi,L){let a=chi.slice();for(let K of bases)if((K&L)===L)a[K]*=-1;return a}
 function induce(F){let a=new Int16Array(N+1);for(let K of F){let R=N^K;for(let T=R;;T=(T-1)&R){a[K|T]++;if(!T)break}}return a}
 function alpha(a){let best=0;for(let S=0;S<=N;S++)if(a[S]===0)best=Math.max(best,pc(S));return best}
 return {n,d,N,chi,F,valid,facets,flip,induce,alpha};
}
function replay(DATA,res){let hist={},alphaHist={},sharp=null,counts={banks:0,stars:0,subsets:0,compatiblePairs:0,cubeSubsetChecks:0,maxAlphaChange:0,floorHalfProtected:0};for(let line of DATA){let H=parse(line),b=cat(H),{n,d,N,chi,F,valid,facets,flip,induce,alpha}=b,F0=new Set(F),f=induce(F),a=alpha(f),by=[];
 counts.banks++;hist[valid.length]=(hist[valid.length]||0)+1;alphaHist[a]=(alphaHist[a]||0)+1;
 for(let L of valid){let next=facets(flip(chi,L)),S1=new Set(next),add=next.filter(K=>!F0.has(K)),del=F.filter(K=>!S1.has(K));ck(add.length===d&&del.length===d,"exact d facet switch");
 let leaf=ids(add.concat(del).reduce((s,K)=>s|(K&~L),0)),A=[],B=[];ck(leaf.length===2);let [x,y]=leaf;
 for(let v of ids(L)){let R=L^(1<<v),old=del.find(K=>(K&R)===R),nn=add.find(K=>(K&R)===R);ck(old!==undefined&&nn!==undefined&&old!==nn);if(old===(R|(1<<y))){ck(nn===(R|(1<<x)));A.push(v)}else{ck(old===(R|(1<<x))&&nn===(R|(1<<y)));B.push(v)}}
 ck(A.length===d/2&&B.length===d/2,"balanced ridge split");let g=induce(next);
 for(let S=0;S<=N;S++){let t=g[S]-f[S];ck(Math.abs(t)<=1,"induced count Lipschitz");counts.subsets++}
 let aa=alpha(g),delta=Math.abs(a-aa);ck(delta<=1);counts.maxAlphaChange=Math.max(counts.maxAlphaChange,delta);if(delta&&!sharp)sharp={id:Number(line.split(":")[0]),n,d,center:ids(L),leaves:leaf,split:[A,B],before:a,after:aa,H:H.map(r=>r.map(String)),oldFacet:F.map(ids),newFacet:next.map(ids)};
 by.push({L,next,add,del,g});counts.stars++;
 }
 for(let i=0;i<by.length;i++)for(let j=i+1;j<by.length;j++)if(pc(by[i].L&by[j].L)<=d-3){let p=by[i],q=by[j];ck(!p.add.concat(p.del).some(x=>q.add.concat(q.del).includes(x)),"commuting update supports disjoint");let next=facets(flip(flip(chi,p.L),q.L)),g=induce(next);
 let expected=new Set(F);for(let z of [p,q]){z.del.forEach(K=>expected.delete(K));z.add.forEach(K=>expected.add(K))}ck(expected.size===next.length&&next.every(K=>expected.has(K)),"cube facet affine");
 for(let S=0;S<=N;S++){ck(g[S]===p.g[S]+q.g[S]-f[S],"cube induced affine");if(f[S]===0&&p.g[S]===0&&q.g[S]===0)ck(g[S]===0,"local convex zero");counts.cubeSubsetChecks++}counts.compatiblePairs++}
 }
 return {counts,hist,alphaHist,sharp}
}
let s=SHARP,A=cat(s.oldH.map(r=>r.map(BigInt))),B=cat(s.newH.map(r=>r.map(BigInt))),L=s.L.reduce((m,i)=>m|1<<i,0);ck(A.valid.includes(L));let T=A.flip(A.chi,L),K=sub(A.N,A.d+1);ck(K.every(M=>T[M]*B.chi[M]===T[K[0]]*B.chi[K[0]]));ck(A.alpha(A.induce(A.F))===5&&B.alpha(B.induce(B.F))===6);let R=DATA.map((x)=>replay(x.trim().split("\n")));console.log(JSON.stringify(R,null,2));
