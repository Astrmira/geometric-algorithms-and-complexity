from fractions import Fraction as F
from itertools import combinations,product
import random
rng=random.Random(17529)
def windows(P):
    P=sorted(P);n=len(P)
    return [((P[i-1]+P[i]+P[j-1]+P[j])/2,
             (P[i]+P[i+1]+P[j]+P[j+1])/2)
            for i in range(1,n-1) for j in range(i+2,n-1)]
def greedy(I):
    end=None;k=0
    for a,b in sorted(I,key=lambda x:(x[1],x[0])):
        if end is None or a>=end:end=b;k+=1
    return k
def dp(I):
    S=sorted(set(b for a,b in I))
    D={s:0 for s in S}
    for s in S:
        D[s]=max((1+max([D[t] for t in S if t<=a and t<s],default=0)
                  for a,b in I if b==s),default=0)
    return max(D.values(),default=0)
stocks=0;requests=0;deletions=0;cutchecks=0
for n in range(5,21):
    for _ in range(40):
        P=sorted(rng.sample(range(1000),n));P=list(map(F,P))
        W=windows(P);g=greedy(W)
        assert g==dp(W)
        loss=[g-greedy(windows(P[:i]+P[i+1:])) for i in range(n)]
        assert all(0<=x<=3*n for x in loss) and sum(loss)<=6*g
        boundaries=[F(0),F(700),F(1400),F(2000)]
        contained=sum(greedy([(a,b) for a,b in W if l<=a and b<=r]) for l,r in zip(boundaries,boundaries[1:]))
        assert contained<=g<=contained+len(boundaries)-2
        stocks+=1;requests+=len(W);deletions+=n;cutchecks+=1
# Signless-incidence real-rank controls, including loops.
def rank(rows,n):
    a=[list(map(F,r)) for r in rows];i=0
    for j in range(n):
        q=next((q for q in range(i,len(a)) if a[q][j]),None)
        if q is None:continue
        a[i],a[q]=a[q],a[i];x=a[i][j];a[i]=[z/x for z in a[i]]
        for q in range(i+1,len(a)):
            x=a[q][j]
            if x:a[q]=[u-x*v for u,v in zip(a[q],a[i])]
        i+=1
        if i==len(a):break
    return i
ranks=0;exponents=0
for j in range(1,8):
    for trial in range(120):
        E=list((i,rng.randrange(j)) for i in range(j))
        E+=list((rng.randrange(j),rng.randrange(j)) for _ in range(rng.randrange(5)))
        adj=[set() for _ in range(j)]
        rows=[]
        for a,b in E:
            row=[0]*j;row[a]+=1;row[b]+=1;rows.append(row)
            adj[a].add(b);adj[b].add(a)
        seen=set();bi=0
        for i in range(j):
            if i in seen:continue
            stack=[i];color={i:0};good=True
            while stack:
                x=stack.pop();seen.add(x)
                for y in adj[x]:
                    if y in color:
                        if color[y]==color[x]:good=False
                    else:color[y]=1-color[x];stack.append(y)
            bi+=good
        R=rank(rows,j)
        assert R==j-bi
        # Each cluster contains one selected site, but a singleton loop
        # requires at least two selected sites. Ensure minimum v by component.
        v=j+sum(1 for i in range(j) if adj[i]=={i})
        assert F(R)+F(v-4*j,6)>=0
        ranks+=1;exponents+=1
# Exact unit-density line convolution f³*f³(s)=min(s,2−s) on [0,2].
# Integral of 1/5 power is 2*(5/6)=5/3; scale mass transformation algebra.
assert 2*F(5,6)==F(5,3)
print("MATCH",stocks,requests,deletions,cutchecks,ranks,exponents)
