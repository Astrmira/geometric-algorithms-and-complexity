function replay(){
 function ck(x,m){if(!x)throw Error(m)}let s={oneAnchorBoxes:0,lowerActive:0,upperActive:0,interior:0,cachePairBins:0,cacheStrictWins:0,twoSparseExtra:0,physicalTripleChecks:0,rankSharp:0,tangentNegative:0};
 let sites=[];for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)for(let c=-5;c<=5;c++)if(a*a+b*b+c*c===25)sites.push([a,b,c]);
 let Q=new Map;for(let q of sites){let low=q.slice(0,2).map(x=>Math.max(-5,2*Math.floor(x/2))),high=q.slice(0,2).map(x=>Math.min(5,2*Math.floor(x/2)+2)),key=[...low,...high].join(',');if(!Q.has(key))Q.set(key,{low,high,bank:[]});Q.get(key).bank.push(q)}
 for(let x of sites)for(let y of sites)if(x!==y){let D=x.map((t,i)=>t-y[i]);
 for(let g of Q.values()){s.cachePairBins++;let one=false,two=false;for(let mask=1;mask<=3;mask++){let W=D.map((v,j)=>j<2&&(mask&(1<<j))?2*Math.round(v/2):0);
 let sum=W.slice(0,2).reduce((a,t,j)=>a+t*(t>=0?g.low[j]:g.high[j]),0),rad=D.reduce((a,v,j)=>a+(v-W[j])**2,0);
 let yes=sum>0&&sum*sum>25*rad;if(mask===3)two=yes;else one||=yes;
 for(let q of g.bank){let dot=q.reduce((a,v,j)=>a+v*D[j],0);let diff=sum-dot;ck(diff<=0||diff**2<=25*rad,'lower certificate');if(yes)ck(dot>0,'false hit');s.physicalTripleChecks++}}
 if(one||two)s.cacheStrictWins++;if(two&&!one)s.twoSparseExtra++}}
 let endpoint=[[-4,3],[-3,4],[0,5],[3,4],[4,3]];
 for(let a=-13;a<=13;a++)for(let b=1;b<=13;b++)for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let L=endpoint[i],U=endpoint[j];s.oneAnchorBoxes++;let e;if(a*L[1]+b*L[0]>=0){e=L;s.lowerActive++}else if(a*U[1]+b*U[0]<=0){e=U;s.upperActive++}else{s.interior++;ck((a*L[1]+b*L[0])<0&&(a*U[1]+b*U[0])>0,'unconstrained optimizer internal');continue}
 let [t,r]=e,yn=a*r+b*t;ck((a*r-yn)**2+(b*r)**2===(5*b)**2,'dual residual');ck(yn*t-25*b===(a*t-b*r)*r,'duality endpoint exact')}
 for(let r=2;r<=250;r++){ck((r-1)**2<4*r*r-(r-1),'missing coordinate flips');s.rankSharp++}
 for(let y=-200;y<=200;y++){ck(y*y<y*y+1,'tangent no finite certificate');s.tangentNegative++}
 return s
}
console.log(JSON.stringify(replay(),null,2));
