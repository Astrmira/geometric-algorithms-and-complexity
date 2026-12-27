// Independent t=2 soft non-Pólya triangle chain recursive cycle correction.
function run(){const options=[[1,2,-1,-2,-3],[0,2,3,-2,-3],[0,1,-2,-3],[4,5,1,-2,-3],[3,5,-1,-2,-3],[3,4,-2,-3]],B=3,L=[0,1,2],R=[4,5];function cycle(s,set){let visited=new Set(),c=0,ok=true,cross=0;for(const x of set){let v=x,p=new Map();while(v>=0&&set.includes(v)&&!visited.has(v)&&!p.has(v)){p.set(v,p.size);v=s[v]}if(p.has(v)){c++;let a=[...p.keys()].slice(p.get(v));if(a.length%2)ok=false;if(a.includes(B))cross++}for(const a of p.keys())visited.add(a)}return {c,ok,cross}}
let policies=0,full=0,proposal=0,acceptedTimes2=0,escape=0;let s=Array(6).fill(-1);
function go(i){if(i<6){for(const v of options[i]){s[i]=v;go(i+1)}return}policies++;const l=cycle(s,L),r=cycle(s,R),f=cycle(s,[0,1,2,3,4,5]),child=l.ok&&r.ok?2**(l.c+r.c):0,w=f.ok?2**f.c:0;proposal+=child;full+=w;if(s[B]===-2||s[B]===-3)escape+=child;const accepted=f.ok?child*2**f.cross:0;if(accepted!==w)throw Error("pointwise");acceptedTimes2+=accepted}
go(0);if(policies!==10000||full!==12985||proposal!==11760||escape!==4704||acceptedTimes2!==full)throw Error("counts");
return {policies,full,proposal,escape,acceptedTimes2,acceptance:[full,2*proposal],trueZ:4*full,scope:"semantic selected option policy enumeration; no raw compiler replay"};
}
run()
