'use strict';
const ck=(x)=>{if(!x)throw Error('assert')};
class G{
 constructor(){this.V=new Set;this.E=new Set}
 k(a,b){return a<b?a+'|'+b:b+'|'+a}
 e(a,b){ck(a!==b);this.V.add(a);this.V.add(b);this.E.add(this.k(a,b))}
 adj(a,b){return this.E.has(this.k(a,b))}
 clique(A){A.forEach(v=>this.V.add(v));for(let i=0;i<A.length;i++)for(let j=0;j<i;j++)this.e(A[i],A[j])}
 verify(B,links){let used=new Set;for(let X of B){ck(X.length&&X.every(v=>this.V.has(v)&&!used.has(v)));for(let v of X)used.add(v);let seen=new Set([X[0]]);while(true){let n=seen.size;for(let v of X)if([...seen].some(w=>this.adj(v,w)))seen.add(v);if(n===seen.size)break}ck(seen.size===X.length)}for(let [i,j]of links)ck(B[i].some(v=>B[j].some(w=>this.adj(v,w))))}
 k5(B){ck(B.length===5);this.verify(B,Array.from({length:5},(_,i)=>Array.from({length:i},(_,j)=>[i,j])).flat())}
 k33(A,B){ck(A.length===3&&B.length===3);this.verify([...A,...B],A.flatMap((_,i)=>B.map((_,j)=>[i,j+3])))}
}
let stats={degreeThree:0,degreeClique:0,degreeContracted:0,intervals:0,saturationStocks:0,pointK5:0,railK33:0,splitStocks:0,splitPortPatterns:0,splitForcedK5:0,splitTwoMarkerK5:0,splitContractedK5:0,maxPath:32};
for(let code=0;code<729;code++){
 let C=Array.from({length:6},(_,i)=>Math.floor(code/3**i)%3); // 0 flexible; 1 lower z; 2 upper z
 if([0,2,4].some(i=>C[i]&&C[i+1]&&C[i]!==C[i+1]))continue;
 let A=[1,2,0].map(c=>C.flatMap((x,i)=>x===c?['p'+i]:[])),g=new G,d='d';g.V.add(d);
 for(let i=0;i<6;i++){g.V.add('p'+i);if(C[i])g.e(d,'p'+i);for(let j=0;j<i;j++)if(!C[i]||!C[j]||C[i]===C[j])g.e('p'+i,'p'+j)}
 for(let i=0;i<3;i++)g.e('p'+(2*i),'p'+(2*i+1));
 let [P,Q,F]=A,done=false;stats.degreeThree++;
 for(let i=0;i<2&&!done;i++){let X=A[i].concat(F),Y=A[1-i];if(X.length>=5){g.k5(X.slice(0,5).map(v=>[v]));done=true;stats.degreeClique++}
 else if(X.length===4&&Y.length){g.k5([...X.map(v=>[v]),[d,Y[0]]]);done=true;stats.degreeContracted++}}
 ck(done)
}
for(let r=1;r<=stats.maxPath;r++){
 let intervals=[];for(let a=0;a<=r;a++)for(let b=a;b<=r;b++)intervals.push([a,b]);
 for(let I of intervals)for(let J of intervals){
   let [a,b]=I,[c,d]=J,lo=Math.max(a,c),hi=Math.min(b,d);
   if(Math.min(a,c)!==0||Math.max(b,d)!==r||lo>hi)continue;
   stats.intervals++;let L=[I,J],cap=L.map(([a,b])=>Array.from({length:r+1},(_,v)=>v<a||v>b?0:4-2*((v>a)+(v<b))));let common=Array.from({length:r+1},(_,v)=>v).filter(v=>cap[0][v]>0&&cap[1][v]>0);ck(common.length<=2);
   for(let mask=0;mask<2**common.length;mask++){
     let list=[];let s=(v,z)=>list.push({v,z,kind:'s',name:'s'+list.length}),m=v=>list.push({v,z:2,kind:'q',name:'q'+list.length});
     for(let v=0;v<=r;v++){let q=common.includes(v)&&((mask>>common.indexOf(v))&1)?2:0;for(let i=0;i<q;i++)m(v);
       for(let z=0;z<2;z++){ck(cap[z][v]>=q&&(cap[z][v]-q)%2===0);for(let i=0;i<cap[z][v]-q;i++)s(v,z)}}
     let units=list.filter(x=>x.kind==='s').length/2+list.filter(x=>x.kind==='q').length;ck(units===4);stats.saturationStocks++;
     const D='D',touch=x=>x.kind==='q'||(x.v>=lo&&x.v<=hi),at=(v,z)=>list.filter(x=>x.v===v&&(x.z===2||x.z===z)).map(x=>x.name);
     function sourceGraph(g){g.V.add(D);for(let x of list){g.V.add(x.name);if(touch(x))g.e(x.name,D)}for(let v=0;v<=r;v++)for(let z=0;z<2;z++)g.clique(at(v,z))}
     if(a===b||c===d){
       let z=a===b?0:1,v=L[z][0],g=new G;sourceGraph(g);let S=at(v,z);ck(S.length===4);g.k5([[D],...S.map(v=>[v])]);stats.pointK5++;
     }else if(lo<hi){
       let g=new G;sourceGraph(g);g.e('H0','H1');for(let x of list){g.e(x.name,'H0');g.e(x.name,'H1')}
       let P=list.filter(touch).map(x=>x.name);ck(P.length>=3);g.k33([[D],['H0'],['H1']],P.slice(0,3).map(v=>[v]));stats.railK33++;
     }else {
       let v=lo;ck(v>0&&v<r);stats.splitStocks++;
       let SS=[at(v,0),at(v,1)],qs=list.filter(x=>x.v===v&&x.kind==='q');ck(SS.every(S=>S.length===2)&&(qs.length===0||qs.length===2));
       for(let m=0;m<16;m++){let g=new G;sourceGraph(g);stats.splitPortPatterns++;
         let P=[['p0','p1'],['p2','p3']];g.clique(P[0]);g.clique(P[1]);
         const forced=j=>(m>>j)&1;for(let j=0;j<4;j++){let p='p'+j,z=j>>1;if(forced(j))g.e(D,p);for(let s of SS[z])g.e(s,p);if(!forced(j))for(let s of SS[1-z])g.e(s,p);for(let i=0;i<j;i++)if((i>>1)!==z&&!(forced(i)&&forced(j)))g.e(p,'p'+i)}
         if([0,1].some(z=>forced(2*z)&&forced(2*z+1))){let z=forced(0)&&forced(1)?0:1;g.k5([[D],...SS[z].concat(P[z]).map(v=>[v])]);stats.splitForcedK5++}
         else if(qs.length===2){let p=forced(2)?'p3':'p2';g.k5([...SS[0].concat(P[0],[p]).map(v=>[v])]);stats.splitTwoMarkerK5++}
         else {g.k5([[D,SS[1][0]],...SS[0].concat(P[0]).map(v=>[v])]);stats.splitContractedK5++}
       }
     }
   }
 }
}
console.log(JSON.stringify(stats));