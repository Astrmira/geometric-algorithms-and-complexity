
from fractions import Fraction as F
from itertools import combinations
from collections import defaultdict,Counter
import json,sys
N=16;T=list(combinations(range(N),3));ti={A:i for i,A in enumerate(T)}
S=list(combinations(range(N),5));si={A:i for i,A in enumerate(S)}
sti=[[ti[A] for A in combinations(J,3)] for J in S]
links=[[] for _ in T]
for j,x in enumerate(sti):
 for i in x:links[i].append(j)
R=[]
for nL in range(1,N):
 nR=N-nL;deg=[0]*len(T);events=defaultdict(list)
 def minus(J):return ti[(J[0],J[2],J[4])]
 def plus(J):return [ti[tuple(sorted((J[1],J[3],x)))] for x in range(N) if x not in J]
 for J in S:
    l=sum(x<nL for x in J)
    if l==1:
        for i in plus(J):deg[i]+=1
    else:deg[minus(J)]+=1
    if l==3:
        a=sum(x+1 for x in J[:3]);b=(J[3]-nL+1)*(J[4]-nL+1)
        events[F(b,16*a)].append(J)
 trace=sum(d==0 for d in deg);counts=[sum(deg[i]==0 for i in x) for x in sti];safe=sum(x==0 for x in counts)
 vals=[[None,trace,safe]];events0=sorted(events)
 def update(i,d):
    global trace,safe
    z=deg[i];deg[i]+=d;assert deg[i]>=0
    if bool(z)==bool(deg[i]):return
    delta=-1 if deg[i]>0 else 1
    trace+=delta
    for j in links[i]:
        old=counts[j];counts[j]+=delta
        assert 0<=counts[j]<=10
        if old==0:safe-=1
        if counts[j]==0:safe+=1
 for C in events0:
    for J in events[C]:
        update(minus(J),-1)
        for i in plus(J):update(i,1)
    vals.append([str(C),trace,safe])
 best=min(v[2] for v in vals);idx=[i for i,v in enumerate(vals) if v[2]==best]
 v=vals[idx[0]]
 c0=F(v[0]) if v[0] is not None else F(0)
 c1=events0[idx[0]] if idx[0]<len(events0) else c0+1
 C=(c0+c1)/2
 R.append(dict(nL=nL,nR=nR,thresholds=len(events0),events=sum(map(len,events.values())),best=best,best_trace=v[1],bestC=str(C),bestIntervals=len(idx),profile=vals))
 print('PASS',nL,nR,len(events0),best,v[1],str(C),flush=True,file=sys.stderr)
print(json.dumps(R,sort_keys=True,separators=(',',':')))
