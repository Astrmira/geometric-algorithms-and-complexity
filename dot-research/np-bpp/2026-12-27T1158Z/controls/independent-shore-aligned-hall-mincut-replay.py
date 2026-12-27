"""Fixed 3x3 bipartite graph controls for exact worst-phase Hall-layer mincut.
No external dependencies; all 512 graphs under two phase-gauge layouts.
"""
from itertools import product
from collections import deque
from functools import lru_cache
W=(1,2,4,3,2,5)
MAND=0b110011 # U0,U1,V1,V2 mandatory; U2,V0 optional
score=[sum(W[i] for i in range(6) if m>>i&1) for m in range(64)]
@lru_cache(None)
def match_masks(g):
    out=set()
    def rec(u,mask):
        if u==3:out.add(mask);return
        rec(u+1,mask)
        for v in range(3):
            if not mask>>(3+v)&1 and g>>(3*u+v)&1:rec(u+1,mask|(1<<u)|(1<<(3+v)))
    rec(0,0)
    return out

def actual(g,x,labels):
    a=sum(1<<i for i,k in enumerate(labels) if x[k]==(1 if i<3 else 0))
    m=a&MAND
    return score[m]-max(score[t&m] for t in match_masks(g) if not t&~a)

class Cut:
    def __init__(self,labels):
        self.n=labels;self.const=0;self.unary=[0]*labels;self.arcs=[]
    def new(self):
        k=self.n;self.n+=1;self.unary.append(0);return k
    def lin(self,k,w):self.unary[k]+=w
    def negprod(self,a,b,w):
        # -w*a*b = w*a*(1-b)-w*a, labels indicate SOURCE side.
        self.lin(a,-w)
        if a!=b:self.arcs.append((a,b,w))
    def imp(self,a,b):self.arcs.append((a,b,10**6))
    def solve(self):
        s,t=self.n,self.n+1;A=[{} for _ in range(self.n+2)]
        def edge(a,b,w):
            if w==0:return
            A[a][b]=A[a].get(b,0)+w;A[b].setdefault(a,0)
        for a,b,w in self.arcs:edge(a,b,w)
        c=self.const
        for k,w in enumerate(self.unary):
            if w>=0:edge(k,t,w)
            else:edge(s,k,-w);c+=w
        flow=0
        while True:
            parent={s:None};q=deque([s])
            while q and t not in parent:
                u=q.popleft()
                for v,w in A[u].items():
                    if w>0 and v not in parent:parent[v]=u;q.append(v)
            if t not in parent:return c+flow,{k for k in parent if k<self.n}
            path=[];v=t
            while v!=s:
                u=parent[v];path.append((u,v));v=u
            d=min(A[u][v] for u,v in path)
            for u,v in path:A[u][v]-=d;A[v][u]+=d
            flow+=d

def optimize(g,labels):
    c=Cut(1+max(labels))
    for shore in (0,1):
        ids=list(range(3*shore,3*shore+3));other=list(range(3*(1-shore),3*(1-shore)+3))
        last=0
        for k in sorted({W[i] for i in ids if MAND>>i&1}):
            w=k-last;last=k
            D=[i for i in ids if MAND>>i&1 and W[i]>=k]
            sp={i:c.new() for i in D};tp={j:c.new() for j in other}
            for i in D:
                if shore==0:c.negprod(labels[i],sp[i],w)
                else:
                    # -w*(1-x)*(1-s') = -w + w*x + w*s' - w*x*s'
                    c.const-=w;c.lin(labels[i],w);c.lin(sp[i],w);c.negprod(labels[i],sp[i],w)
                for j in other:
                    e=3*i+j-3 if shore==0 else 3*j+i-3
                    if g>>e&1:
                        if shore==0:c.imp(sp[i],tp[j])
                        else:c.imp(tp[j],sp[i])
            for j in other:
                if shore==0:c.lin(tp[j],w);c.negprod(labels[j],tp[j],w)
                else:c.lin(labels[j],w);c.negprod(labels[j],tp[j],w)
    value,cut=c.solve();x=[int(i in cut) for i in range(1+max(labels))]
    return -value,x

checks=0;phase_count=0
for g in range(512):
    for lab in ((0,1,2,3,4,5),(0,1,2,0,1,2)):
        phases=list(product((0,1),repeat=1+max(lab)))
        target=max(actual(g,x,lab) for x in phases)
        opt,x=optimize(g,lab)
        assert opt==target==actual(g,x,lab),(g,lab,target,opt,x)
        checks+=1;phase_count+=len(phases)
print(f"PASS: {checks} graph/layout cases; {phase_count} explicit phase comparisons, mincut witness recomputed by actual matching.")
