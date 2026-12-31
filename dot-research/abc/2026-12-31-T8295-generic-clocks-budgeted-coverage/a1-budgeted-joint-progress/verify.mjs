function controls(){
 let rng=0x24e86bd1,rand=()=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return rng},ri=n=>Math.floor(rand()*n/4294967296),stats={stocks:0,rows:0,trueDesigns:0,allBundles:0,oracleStates:0,oracleChecks:0,greedySteps:0,singleResource:0,twoResource:0,oneSide:0,twoSide:0,referenceBundles:0,assertions:0,minObservedRatio:1};
 function C(b,w){stats.assertions++;if(!b)throw Error(w)}
 const pop=m=>m.toString(2).split('1').length-1,add=(a,b)=>[a[0]+b[0],a[1]+b[1]],P=[];for(let i=-65;i<=65;i++)for(let j=-65;j<=65;j++)if(i*i+j*j===4225)P.push([i,j]);const dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
 for(let t=0;t<100;t++){let n=3+ri(2),nq=2+ri(2),X=[],Q=[];while(X.length<n){let x=P[ri(P.length)];if(!X.includes(x))X.push(x)}while(Q.length<nq){let q=P[ri(P.length)];if(!Q.includes(q))Q.push(q)}let score=Q.map(q=>X.map(x=>dot(q,x))),rows=[];for(let q=0;q<nq;q++)for(let s=0;s<n;s++)if(score[q][s]<Math.max(...score[q]))rows.push({s,q});let m=rows.length,FULL=(1<<m)-1;stats.rows+=m;C(X.every(x=>dot(x,x)===4225)&&Q.every(x=>dot(x,x)===4225),'actual unit stock');
 let E=[];for(let s=0;s<n;s++)for(let v=0;v<n;v++)if(s!==v&&ri(100)<70)E.push({s,v,c:[ri(4),ri(4)]});E=E.slice(0,8);
 let width=Q.map(q=>X.map(x=>{let e=ri(1600);return [e,Math.floor(e/3),0]})),pc=Array.from({length:n},()=>{let a=[1+ri(3),1+ri(3)];return [[0,0],a,add(a,[ri(4),ri(4)])]}),incoming=Array.from({length:n},(_,v)=>E.map((e,i)=>({e,i})).filter(o=>o.e.v===v));
 let mask=(e,k,l,one)=>rows.reduce((z,{s,q},i)=>s===e.s&&score[q][e.v]-width[q][e.v][l]>score[q][s]+(one?0:width[q][s][k])?z|1<<i:z,0);
 for(let one of [true,false]){let bundles=[];for(let v=0;v<n;v++)for(let l=0;l<3;l++){let inc=incoming[v],choices=[];function rec(i,c,z){if(i===inc.length){if(z)bundles.push({v,l,c:add(c,pc[v][l]),z,choices:choices.slice()});return}let {e,i:ei}=inc[i];rec(i+1,c,z);for(let k of one?[2]:[0,1,2]){let b=mask(e,k,l,one);if(!b)continue;choices.push({ei,k});rec(i+1,add(add(c,e.c),one?[0,0]:pc[e.s][k]),z|b);choices.pop()}}rec(0,[0,0],0)}
 stats.allBundles+=bundles.length;
 for(let multi of [false,true]){let budget=[3+ri(9),3+ri(9)],eligible=c=>c[0]<=budget[0]&&(!multi||c[1]<=budget[1]),sc=c=>multi?c[0]*budget[1]+c[1]*budget[0]:c[0],cap=multi?budget[0]*budget[1]:budget[0],opt={count:0,L:Array(n).fill(0),edges:[],cost:[0,0]},L=[];
 function brute(i){if(i<n){for(let k=0;k<3;k++){L[i]=k;brute(i+1)}return}let base=L.reduce((s,k,j)=>add(s,pc[j][k]),[0,0]);if(!eligible(base))return;
 for(let bits=0;bits<1<<E.length;bits++){let c=base,z=0,I=[];for(let j=0;j<E.length;j++)if(bits>>j&1){let e=E[j];c=add(c,e.c);z|=mask(e,L[e.s],L[e.v],one);I.push(j)}stats.trueDesigns++;if(eligible(c)&&pop(z)>opt.count)opt={count:pop(z),L:L.slice(),edges:I,cost:c}}
 }
 brute(0);let D0=Math.max(...Array.from({length:n},(_,s)=>opt.edges.filter(i=>E[i].s===s).length)),kappa=one?1:D0+1,referenceCost=[0,0],referenceMask=0;
 for(let v=0;v<n;v++){let I=opt.edges.filter(i=>E[i].v===v);if(!I.length)continue;let c=pc[v][opt.L[v]],z=0;for(let i of I){let e=E[i];c=add(add(c,e.c),one?[0,0]:pc[e.s][opt.L[e.s]]);z|=mask(e,opt.L[e.s],opt.L[v],one)}C(eligible(c),'every optimal reference individual bundle eligible');referenceCost=add(referenceCost,c);referenceMask|=z;stats.referenceBundles++}
 C(pop(referenceMask)===opt.count&&referenceCost[0]<=kappa*opt.cost[0]&&(!multi||referenceCost[1]<=kappa*opt.cost[1]),'reference inflation and exact coverage');
 let Bf=bundles.filter(b=>eligible(b.c));
 function oracle(U,single){let best=null;function consider(v,l,c,z,choices){let b=pop(z&U);if(!b||!eligible(c))return;let x={v,l,c,z,choices,b};if(single?(!best||b>best.b):(!best||(sc(c)===0&&sc(best.c)>0)||b*sc(best.c)>best.b*sc(c)))best=x}
 for(let v=0;v<n;v++)for(let l=0;l<3;l++){if(!eligible(pc[v][l]))continue;let dp=new Map();dp.set(multi?pc[v][l].join(',')+',0':'0',{c:pc[v][l],z:0,choices:[],b:0});
 for(let {e,i:ei} of incoming[v]){let next=new Map(dp);for(let state of dp.values())for(let k of one?[2]:[0,1,2]){let z=mask(e,k,l,one),b=pop(z&U);if(!b)continue;let c=add(add(state.c,e.c),one?[0,0]:pc[e.s][k]);if(!eligible(c))continue;let ben=state.b+b,key=multi?c.join(',')+','+ben:String(ben),old=next.get(key);if(!old||(!multi&&c[0]<old.c[0]))next.set(key,{c,z:state.z|z,choices:state.choices.concat({ei,k}),b:ben});stats.oracleStates++}dp=next}
 for(let state of dp.values())if(state.b){C(pop(state.z&U)===state.b,'DP disjoint source benefits');consider(v,l,state.c,state.z,state.choices)}
 }
 let bruteB=null;for(let z of Bf){let b=pop(z.z&U);if(!b)continue;if(single?(!bruteB||b>bruteB.b):(!bruteB||(sc(z.c)===0&&sc(bruteB.c)>0)||b*sc(bruteB.c)>bruteB.b*sc(z.c)))bruteB={...z,b}}
 C((!best&&!bruteB)||(best&&bruteB&&(single?best.b===bruteB.b:best.b*sc(bruteB.c)===bruteB.b*sc(best.c))),'budget eligible oracle exact');stats.oracleChecks++;return best
 }
 let singleton=oracle(FULL,true),U=FULL,total=0,chosen=[],f=0;
 for(let j=0;j<=m&&U;j++){let a=oracle(U,false);if(!a)break;if(total+sc(a.c)>cap)break;total+=sc(a.c);U&=~a.z;chosen.push(a);f=pop(FULL&~U);stats.greedySteps++}
 if(singleton&&singleton.b>f)chosen=[singleton];
 let levels=Array(n).fill(0),Sel=new Set(),union=0;for(let b of chosen){levels[b.v]=Math.max(levels[b.v],b.l);union|=b.z;for(let ch of b.choices){Sel.add(ch.ei);if(!one)levels[E[ch.ei].s]=Math.max(levels[E[ch.ei].s],ch.k)}}
 let actual=levels.reduce((s,k,j)=>add(s,pc[j][k]),[0,0]),z=0;for(let i of Sel){let e=E[i];actual=add(actual,e.c);z|=mask(e,levels[e.s],levels[e.v],one)}
 C(eligible(actual)&&(union&z)===union,'true merged budget feasible and preserves rows');
 let val=pop(z),k=BigInt(kappa*(multi?2:1)),num=120n*k**4n-60n*k**3n+20n*k*k-5n*k+1n,den=240n*k**5n;
 C(BigInt(val)*den>=BigInt(opt.count)*num,'certified exponential approximation via stronger rational upper Taylor');
 if(opt.count)stats.minObservedRatio=Math.min(stats.minObservedRatio,val/opt.count);if(multi)stats.twoResource++;else stats.singleResource++;if(one)stats.oneSide++;else stats.twoSide++;
 }
 }
 stats.stocks++;
 }
 return stats
}
console.log(JSON.stringify(controls(),null,2))