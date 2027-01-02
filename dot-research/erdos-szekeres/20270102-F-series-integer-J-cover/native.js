function main(){
let seed=0x4338a72b;const rnd=m=>{seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%m;};
function H(P,r,a=-Infinity,c=Infinity){let Q=P.filter(p=>p[r]>=a&&p[(r+1)%3]<=c).sort((x,y)=>x[r]-y[r]),D=[],m=0;for(let i=0;i<Q.length;i++){let v=1;for(let j=0;j<i;j++)if(Q[j][(r+1)%3]<Q[i][(r+1)%3])v=Math.max(v,D[j]+1);D.push(v);m=Math.max(m,v)}return m;}
function bank(P,r){let n=P.length,A=P.map(p=>p[r]).sort((a,b)=>b-a),C=P.map(p=>p[(r+1)%3]).sort((a,b)=>a-b),T=Array.from({length:n+1},()=>Array(n+1).fill(0)),B=[];for(let i=1;i<=n;i++)for(let j=1;j<=n;j++){let h=H(P,r,A[i-1],C[j-1]),e=h-T[i-1][j]-T[i][j-1]+T[i-1][j-1];T[i][j]=h;if(e===1)B.push([A[i-1],C[j-1]]);else if(e!==0)throw Error('mixed')}return B}
function jPairs(P,G,Hh,a0,c0){let out=[];for(let i=0;i<G.length;i++)for(let j=0;j<Hh.length;j++){let[C,D]=G[i],[E,A]=Hh[j];if(D<=E&&A<=a0&&C>=c0&&P.some(p=>p[0]>=A&&p[1]>=c0&&p[2]>=D)&&P.some(p=>p[0]<=a0&&p[1]<=C&&p[2]<=E))out.push([i,j]);}return out;}
function includes(B,x){return B.some(y=>x[0]===y[0]&&x[1]===y[1])}
let stats={stocks:0,blocks:0,roots:0,rankChecks:0,virtualOldPairs:0,virtualPairs:0,prefixPairs:0,finalPairs:0,assignments:0,noGrowth:0,gOnly:0,hOnly:0,both:0,wideBothLoopCase:0,oneBlock:0},bankCases=[];
bankCases.push([[[0,0,0]],[[1,-10,9],[20,-1,-19]]]);
for(let trial=0;trial<1400;trial++){let m=1+rnd(7),sz=Array.from({length:m},()=>1+rnd(5)),n=sz.reduce((a,b)=>a+b),As=[rnd(100)-50],Cs=[rnd(100)-50];for(let i=1;i<n;i++){As.push(As[i-1]+1+rnd(200));Cs.push(Cs[i-1]+1+rnd(200))}let blocks=[],ai=0,ci=n;for(let j=0;j<m;j++){let z=sz[j];blocks.push(Array.from({length:z},(_,i)=>{let a=As[ai+i],c=Cs[ci-z+i];return[a,c,-a-c]}));ai+=z;ci-=z;}if(new Set(blocks.flat().map(p=>p[2])).size===n)bankCases.push(blocks);}
for(let blocks of bankCases){let P=blocks.flat(),m=blocks.length,Gfull=bank(P,1),Hfull=bank(P,2),used=new Set(),R=blocks.map(b=>b[rnd(b.length)]);stats.stocks++;stats.blocks+=m;stats.roots+=P.length;stats.oneBlock+=m===1;
for(let j=0;j<m;j++){let Q=blocks.slice(0,j+1).flat(),a=blocks[j][0][0],c=blocks[j].at(-1)[1],l=blocks[j].at(-1)[2],u=blocks[j][0][2],old=blocks.slice(0,j).map((b,i)=>[b[0][0],b.at(-1)[1],R[i][2]]),Gv=bank([...old,[a,c,l]],1),Hv=bank([...old,[a,c,u]],2),Go=bank(old,1),Ho=bank(old,2),Ga=bank(Q,1),Ha=bank(Q,2);
if(!Go.every(x=>includes(Gv,x))||!Ho.every(x=>includes(Hv,x)))throw Error('old bank not retained');let dg=Gv.length-Go.length,dh=Hv.length-Ho.length;if(dg<0||dg>1||dh<0||dh>1)throw Error('growth');if(!dg&&!dh)stats.noGrowth++;else if(dg&&dh)stats.both++;else if(dg)stats.gOnly++;else stats.hOnly++;
if(j&&l<Math.min(...old.map(p=>p[2]))&&u>Math.max(...old.map(p=>p[2])))stats.wideBothLoopCase++;
for(let [r,W]of [[1,[...old,[a,c,l]]],[2,[...old,[a,c,u]]]]){
let A=[...new Set([...W,...Q].map(p=>p[r]))],C=[...new Set([...W,...Q].map(p=>p[(r+1)%3]))];for(let aa of A)for(let cc of C){if(H(W,r,aa,cc)>H(Q,r,aa,cc))throw Error('rank dominance');stats.rankChecks++}}
let ov=jPairs(Q,Go,Ho,a,c),v=jPairs(Q,Gv,Hv,a,c),p=jPairs(Q,Ga,Ha,a,c),z=jPairs(P,Gfull,Hfull,a,c);
if(ov.length<j||v.length<j+1||p.length<v.length||z.length<p.length)throw Error('count chain '+JSON.stringify({blocks,j,ov,v,p,z}));
stats.virtualOldPairs+=ov.length;stats.virtualPairs+=v.length;stats.prefixPairs+=p.length;stats.finalPairs+=z.length;let q=z.find(x=>!used.has(x.join(',')));if(!q)throw Error('no greedy bucket');used.add(q.join(','));
let[C,D]=Gfull[q[0]],[E,A]=Hfull[q[1]],S=P.filter(p=>p[0]>=A&&p[2]>=D),T=P.filter(p=>p[1]<=C&&p[2]<=E),aa=Math.max(A,Math.min(...T.map(p=>p[0]))),cc=Math.min(C,Math.max(...S.map(p=>p[1])));
if(!blocks[j].every(p=>p[0]>=aa&&p[1]<=cc)||H(blocks[j],0)!==blocks[j].length)throw Error('actual block not covered');stats.assignments++;
}
}
return stats;
}
console.log(JSON.stringify(main(),null,2));
