// NAV fixed prime-power-only actual physical N90 and modulo-4 cyclic-cut proof replay.
// Run Node >=18. Generates all rows and profile/words, exhaustive first-copy 4^9 kernel.
function main(){
 const p=2,m=4,mod=x=>((x%m)+m)%m;
 const rows0=[];for(let i=0;i<3;i++){rows0.push([i,4+i,9+2*i],[i+1,4+i,10+2*i]);}
 rows0.push([0,1,7],[2,3,8],[7,8,15]);
 const deg=Array(16).fill(0);for(let r of rows0)for(let v of r)deg[v]++;
 if(deg.some(x=>x>3)||deg.reduce((a,b)=>a+3-b,0)!==21)throw Error('partial degree');
 const rows=[];for(let c=0;c<3;c++)for(let r of rows0)rows.push(r.map(v=>16*c+v));
 const deficits=[];let next=48;for(let v=0;v<16;v++)for(let h=deg[v];h<3;h++){let u=next++,w=next++;deficits.push([v,u,w]);for(let c=0;c<3;c++)rows.push([16*c+v,u,w]);}
 const N=rows.length;if(N!==90||next!==90)throw Error('N');let occ=Array.from({length:N},()=>[]),keys=new Set;for(let [i,r] of rows.entries()){if(new Set(r).size!==3||r.some(v=>v<0||v>=N))throw Error('proper');const key=[...r].sort((x,y)=>x-y).join(',');if(keys.has(key))throw Error('distinct');keys.add(key);for(let v of r)occ[v].push(i)}if(occ.some(x=>x.length!==3))throw Error('degree');
 let Q=[0],seen=new Set(Q);for(let i of Q)for(let v of rows[i])for(let j of occ[v])if(!seen.has(j)){seen.add(j);Q.push(j)}if(seen.size!==N)throw Error('connected');
 const profile={};for(let c=0;c<3;c++)for(let v=9;v<16;v++)profile[16*c+v]=v===15?1:0;
 function word(base,target,modulus){let w=Array(N).fill(0);for(let c=0;c<3;c++)for(let v=0;v<16;v++)w[16*c+v]=base[v];for(let [v,u,z] of deficits){w[u]=modulus?((target-w[v])%modulus+modulus)%modulus:target-w[v];w[z]=0;}for(let [v,b] of Object.entries(profile))if(w[v]!==b*target)throw Error('profile');for(let r of rows){let s=r.reduce((a,i)=>a+w[i],0);if(modulus?((s-target)%modulus+modulus)%modulus:s!==target)throw Error('actual word')}return w}
 const rationalTwice=word([1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,2],2,0);
 const fieldWords={};for(let q of[2,3,5,7,11]){let base=Array(16).fill(0);base[15]=1;if(q===2){for(let i=4;i<9;i++)base[i]=1;}else for(let i=0;i<7;i++)base[i]=(q+1)/2;fieldWords[q]=word(base,1,q)}
 const V=rows0.map(r=>Array.from({length:9},(_,i)=>r.includes(i)?1:0)),b=rows0.map(r=>1-r.filter(v=>v>=9).reduce((a,v)=>a+(v===15?1:0),0));
 const all=Array.from({length:9},(_,i)=>i),zero=Array(9).fill(0),key=x=>x.join(','),eq=(a,b)=>key(a)===key(b);
 function val(S,c){return{u:Array.from({length:9},(_,j)=>mod(S.reduce((a,i,k)=>a+V[i][j]*c[k],0))),r:mod(S.reduce((a,i,k)=>a+b[i]*c[k],0)),cost:c.filter(Boolean).length}}
 function enumerate(S,fn){let c=Array(S.length).fill(0);function go(i){if(i===S.length){fn(c);return}for(let j=0;j<m;j++){c[i]=j;go(i+1)}}go(0)}
 let K=[],hist=Array(4).fill(0),kernelChecks=0;enumerate(all,c=>{kernelChecks++;let f=val(all,c);if(eq(f.u,zero)){K.push([...c]);hist[f.r]++;}});if(K.length!==4||hist.join(',')!=='2,0,2,0')throw Error('kernel');
 const expected=[];for(let g=0;g<4;g++)expected.push([g,mod(-g),mod(2*g),mod(-2*g),mod(3*g),mod(-3*g),mod(-g),mod(-g),g]);if(K.map(key).sort().join(';')!==expected.map(key).sort().join(';'))throw Error('normal formula');
 const cuts=[],states=[];let bruteVectors=0,responseChecks=0,joinChecks=0,witnessChecks=0;
 function cut(S){let W=new Map;for(let c of K){let f=val(S,S.map(i=>c[i]));W.set(key(f.u),f.u)}let w=null;for(let x of W.values()){let A=new Set;for(let k=0;k<m;k++)A.add(key(x.map(v=>mod(k*v))));if(A.size===W.size&&[...A].every(t=>W.has(t))){w=x;break;}}if(!w)throw Error('not cyclic');let U=[zero];for(let q=1;q<W.size;q*=2)U.push(w.map(v=>mod(q*v)));cuts.push({S,W:[...W.values()],w,order:W.size,canonical:U});return U}
 function tree(S){return S.length===1?{S}:{S,A:tree(S.slice(0,Math.floor(S.length/2))),B:tree(S.slice(Math.floor(S.length/2)))}}
 function solve(T){const U=cut(T.S),records=[];
 if(!T.A){for(let u of U){let cand=[];for(let c=0;c<m;c++){let f=val(T.S,[c]);if(eq(f.u,u))cand.push({...f,c:[c]})}cand.sort((a,b)=>a.cost-b.cost||a.r-b.r);let first=cand[0],second=first&&cand.find(x=>x.r!==first.r);records.push([first,second].filter(Boolean));}}
 else{let A=solve(T.A),B=solve(T.B);function opts(X){let Y=[];for(let j=0;j<X.U.length;j++)for(let rec of X.records[j])for(let s of j===0?[1]:[1,3])Y.push({u:X.U[j].map(v=>mod(v*s)),r:mod(rec.r*s),c:rec.c.map(v=>mod(v*s)),cost:rec.cost}) ;return Y}let L=opts(A),R=opts(B);
 for(let u of U){let best=[];for(let a of L)for(let b of R){joinChecks++;let sum=a.u.map((v,i)=>mod(v+b.u[i]));if(!eq(sum,u))continue;let r=mod(a.r+b.r),cost=a.cost+b.cost,c=[...a.c,...b.c];if(!best[r]||best[r].cost>cost)best[r]={u,r,c,cost}}let C=best.filter(Boolean).sort((a,b)=>a.cost-b.cost||a.r-b.r);records.push(C.slice(0,2));}}
 let brute=U.map(()=>Array(m).fill(Infinity));enumerate(T.S,c=>{bruteVectors++;let f=val(T.S,c),j=U.findIndex(u=>eq(u,f.u));if(j>=0)brute[j][f.r]=Math.min(brute[j][f.r],f.cost)});for(let j=0;j<U.length;j++){for(let ban=-1;ban<m;ban++){let expected=Math.min(...brute[j].map((v,k)=>k===ban?Infinity:v));let actual=Math.min(...records[j].filter(x=>x.r!==ban).map(x=>x.cost));responseChecks++;if(expected!==actual)throw Error('response');}for(let r of records[j]){let f=val(T.S,r.c);witnessChecks++;if(!eq(f.u,U[j])||f.r!==r.r||f.cost!==r.cost)throw Error('witness')}}
 states.push({S:T.S,U,records});return{U,records};}
 const root=solve(tree(all));let sep=root.records[0][1];if(!sep||sep.cost!==9||sep.r!==2)throw Error('root optimum');
 let physicalCoefficients=Array(N).fill(0);for(let i=0;i<9;i++)physicalCoefficients[i]=sep.c[i];let normal=Array(N).fill(0),rhs=0;for(let i=0;i<N;i++)if(physicalCoefficients[i]){let c=physicalCoefficients[i],r=rows[i];rhs=mod(rhs+c*(1-r.filter(v=>v in profile).reduce((a,v)=>a+profile[v],0)));for(let v of r)if(!(v in profile))normal[v]=mod(normal[v]+c)}if(normal.some(Boolean)||rhs!==2)throw Error('physical separator')
 return{N,rows,profile,deficits,rationalTwice,fieldWords,firstCopy:{V,b,m,kernel:K,hist,cuts,states,physicalCoefficients,normal,rhs,price:sep.cost},checks:{kernelChecks,bruteVectors,responseChecks,joinChecks,witnessChecks,actualRationalRows:N,actualFieldRows:N*Object.keys(fieldWords).length}};
}
if(typeof module!=='undefined'&&require.main===module)console.log(JSON.stringify(main(),null,2));
