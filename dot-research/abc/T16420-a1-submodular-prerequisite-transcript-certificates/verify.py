#!/usr/bin/env python3
"""Independent exact shared-prerequisite certificate scheduler controls."""
from fractions import Fraction as Q
from itertools import combinations,permutations
from collections import deque
from functools import lru_cache
from random import Random
import json
rng=Random(372618)
def bit(i):return 1<<i
def has(M,i):return bool(M&bit(i))
def members(M):
    while M:
        q=M&-M;yield q.bit_length()-1;M-=q
def union(xs):
    z=0
    for x in xs:z|=x
    return z
def cost_tables(req,cost):
    n=len(req)
    resource=[0]*(1<<n);F=[Q(0)]*(1<<n)
    for M in range(1,1<<n):
        q=M&-M;resource[M]=resource[M-q]|req[q.bit_length()-1]
        F[M]=sum((Q(cost[a])for a in members(resource[M])),Q(0))
    closure=[union(bit(i)for i in range(n)if req[i]&~R==0)for R in resource]
    assert all(F[M]==F[closure[M]] for M in range(1<<n))
    return resource,F,closure
def loads(b):
    z=[Q(0)]*(1<<len(b))
    for M in range(1,len(z)):
        q=M&-M;z[M]=z[M-q]+b[q.bit_length()-1]
    return z
def mincut(req,cost,b,I,O):
    n=len(req);k=len(cost);S=n+k;T=S+1;N=T+1
    R=[[Q(0)for _ in range(N)]for _ in range(N)]
    INF=1+sum(b)+sum(cost)
    for i,w in enumerate(b):R[S][i]+=w
    for i,M in enumerate(req):
        for a in members(M):R[i][n+a]+=INF
    for a,w in enumerate(cost):R[n+a][T]+=Q(w)
    for i in members(I):R[S][i]+=INF
    for i in members(O):R[i][T]+=INF
    flow=Q(0)
    while True:
        p=[-1]*N;p[S]=S;q=deque([S])
        while q and p[T]<0:
            u=q.popleft()
            for v,r in enumerate(R[u]):
                if r>0 and p[v]<0:
                    p[v]=u;q.append(v)
        if p[T]<0:break
        v=T;path=[]
        while v!=S:path.append((p[v],v));v=p[v]
        d=min(R[u][v]for u,v in path);flow+=d
        for u,v in path:R[u][v]-=d;R[v][u]+=d
    active={S};q=deque([S])
    while q:
        u=q.popleft()
        for v,r in enumerate(R[u]):
            if r>0 and v not in active:active.add(v);q.append(v)
    assert T not in active
    A=union(bit(i)for i in range(n)if i in active)
    assert A&I==I and not A&O
    return A,flow-sum(b)
class Sched:
    def __init__(self,req,cost,stats):
        self.req=req;self.cost=cost;self.n=len(req)
        self.resource,self.F,self.closure=cost_tables(req,cost)
        self.b=[Q(0)]*self.n;self.P=self.closure[0]
        self.stats=stats;self.witnesses=[];self.charge=Q(0)
    def step(self,W,certs):
        assert 0<W and W.bit_count()<=2 and not W&self.P
        assert all(W&S for S in certs)
        self.stats["semanticWitnessHits"]+=len(certs)
        B=loads(self.b);d0=min((self.F[M]-B[M])/(M&W).bit_count() for M in range(len(B))if M&W)
        best=None
        J=W
        while J:
            A,slack=mincut(self.req,self.cost,self.b,J,W^J)
            assert slack==self.F[A]-B[A]
            val=slack/J.bit_count()
            brute=min(self.F[M]-B[M]for M in range(len(B))if M&W==J)
            assert slack==brute
            self.stats["mincuts"]+=1
            if best is None or (val,A)<best:best=(val,A)
            J=(J-1)&W
        delta,A=best
        assert delta==d0 and delta>=0
        for i in members(W):self.b[i]+=delta
        B=loads(self.b)
        assert all(z<=f for z,f in zip(B,self.F))
        assert B[A]==self.F[A] and B[self.P]==self.F[self.P]
        old=self.P;self.P=self.closure[old|A]
        assert self.P&W and old<=self.P and B[self.P]==self.F[self.P]
        self.charge+=delta;self.witnesses.append((W,delta))
        self.stats["witnesses"]+=1
        self.stats["freeClosureItems"]+=(self.P&~(old|A)).bit_count()
        self.stats["purchasedItems"]+=(self.P&~old).bit_count()
        self.stats["polyChecks"]+=len(B)
    def finish(self,certs):
        opt=min(self.F[S]for S in certs)
        assert self.P in certs and self.F[self.P]<=2*self.charge<=2*opt
        return self.F[self.P],opt
def bounds(x,q,k):
    if k==1:return sum(a*b for a,b in zip(x,q)),sum(a*b for a,b in zip(x,q))
    lo=[(a//k)*k for a in x];hi=[a+k-1 for a in lo]
    return sum(a*(b if a>=0 else c)for a,b,c in zip(q,lo,hi)),sum(a*(c if a>=0 else b)for a,b,c in zip(q,lo,hi))
def key(v,i):return (v,-i)
def order(S,score,k):return sorted(S,key=lambda i:key(score[i],i),reverse=True)[:k]
def trace(scores,adj):
    ans=[]
    for q,score in enumerate(scores):
        C=list(range(min(4,len(score))))
        for t in range(4):
            k=min(2,len(C));win=order(C,score,k);ans.append((q,tuple(C),tuple(win)))
            C=sorted(set(win+adj[win[0]]+adj[win[-1]]))
    return ans
def certify(T,get,P):
    for q,C,win in T:
        pairs=list(zip(win,win[1:]))+[(win[-1],j)for j in C if j not in win]
        for a,b in pairs:
            if not key(get(q,a,P)[0],a)>key(get(q,b,P)[1],b):return False
    return True
def execute(T,get,nextitem,sched,certs,stats,adj,n):
    # Candidate state is committed only by exact certified ordered IDs.
    prevq=-1;expected=[]
    for q,C,truth in T:
        if q!=prevq:expected=list(range(min(4,n)));prevq=q
        assert tuple(expected)==C
        pool=list(expected);out=[]
        while len(out)<len(truth):
            if len(pool)==1:a=pool[0]
            else:
                ranks=sorted(pool,key=lambda i:key(get(q,i,sched.P)[1],i),reverse=True)
                a,b=ranks[:2]
                if not key(get(q,a,sched.P)[0],a)>key(get(q,b,sched.P)[1],b):
                    W=0
                    for i in (a,b):
                        l,u=get(q,i,sched.P)
                        if l!=u:
                            j=nextitem(q,i,sched.P);assert j is not None;W|=bit(j)
                    assert W
                    sched.step(W,certs);continue
            out.append(a);pool.remove(a)
        assert tuple(out)==truth;stats["semanticActions"]+=1
        expected=sorted(set(out+adj[out[0]]+adj[out[-1]]));stats["adaptiveSuccessors"]+=1
def semantic_bank(progressive,stats):
    n=4 if progressive else 5;Qn=1 if progressive else 2;dim=3
    X=[tuple(rng.randrange(-13,14)for _ in range(dim))for _ in range(n)]
    Y=[tuple(rng.randrange(-4,5)for _ in range(dim))for _ in range(Qn)]
    score=[[sum(a*b for a,b in zip(x,q))for x in X]for q in Y]
    adj=[rng.sample(range(n),rng.randrange(2,n+1))for _ in range(n)]
    T=trace(score,adj)
    # Fixed actions: raw/page groups shared across queries, individual score/level actions.
    req=[];cost=[rng.randrange(0,8)for _ in range(5)];levels=2 if progressive else 1
    for q in range(Qn):
        for i in range(n):
            base=bit(i%3)|bit(3+i%2)
            for ell in range(levels):
                z=len(cost);cost.append(rng.randrange(0,9));base|=bit(z)
                if rng.randrange(3)==0:base|=bit(rng.randrange(5))
                req.append(base)
    # indices q,i,level; prerequisites already contain all earlier levels.
    def idx(q,i,j):return (q*n+i)*levels+j
    def knownlevel(q,i,P):
        v=0
        for j in range(levels):
            if P&bit(idx(q,i,j)):v=j+1
        return v
    def get(q,i,P):
        l=knownlevel(q,i,P)
        size=([8,2,1]if progressive else [4,1])[l]
        return bounds(X[i],Y[q],size)
    def nextitem(q,i,P):
        l=knownlevel(q,i,P)
        return idx(q,i,l)if l<levels else None
    sched=Sched(req,cost,stats)
    possible=set(sched.closure)
    certs={M for M in possible if certify(T,get,M)}
    assert certs
    stats["offlineMasks"]+=len(possible);stats["offlineCerts"]+=len(certs)
    execute(T,get,nextitem,sched,certs,stats,adj,n)
    a,b=sched.finish(certs)
    stats["cost"]+=a;stats["opt"]+=b;stats["progressiveBanks"if progressive else "exactBanks"]+=1
    return a,b
# Convex nondecreasing PL function v+s*x+Σ inc*(x−t)_+ with t>0, integer slopes.
def fx(f,x):return f[0]+f[1]*x+sum(k*max(Q(0),x-t)for t,k in f[2])
def fd(f,x):return f[1]+sum(k for t,k in f[2]if t<=x)
def sumf(fs,c):
    v=sum((f[0]for f in fs),Q(-c));s=sum(f[1]for f in fs);bp={}
    for f in fs:
        for t,k in f[2]:bp[t]=bp.get(t,0)+k
    return v,s,sorted(bp.items())
def clip(f):
    v,s,pts=f
    if v>=0:return f
    last=Q(0);val=v;sl=s
    for t,k in pts:
        end=val+sl*(t-last)
        if end>=0 and sl:
            z=last-val/sl;break
        val=end;last=t;sl+=k
    else:
        if sl==0:return Q(0),0,[]
        z=last-val/sl
    assert z>0 and fx(f,z)==0
    der=fd(f,z)
    out=(Q(0),0,[(z,der)]+[(t,k)for t,k in pts if t>z])
    assert der>0
    return out
def lastzero(f):
    assert f[0]==0
    if f[1]>0:return Q(0)
    assert f[2];return f[2][0][0]
def forest_bank(stats):
    n=rng.randrange(4,9);r=rng.randrange(2,9);N=r+n
    parent=[-1 if i==0 or rng.randrange(4)==0 else rng.randrange(i)for i in range(r)]
    parent.extend(rng.randrange(-1,r)for _ in range(n))
    cost=[Q(rng.randrange(0,10))for _ in range(N)];ch=[[]for _ in range(N)]
    for i,p in enumerate(parent):
        if p>=0:ch[p].append(i)
    req=[]
    for i in range(r,N):
        A=0;k=i
        while k>=0:A|=bit(k);k=parent[k]
        req.append(A)
    R,F,_=cost_tables(req,cost)
    P=0;active=0;b=[Q(0)]*n;charges=[];Wlist=[]
    def baseline():
        E=[Q(0)]*N
        for v in range(N-1,-1,-1):
            if has(active,v):continue
            val=b[v-r]-cost[v]if v>=r else sum(E[w]for w in ch[v])-cost[v]
            E[v]=max(Q(0),val)
        assert all(E[v]==0 for v in range(N)if not has(active,v)and(parent[v]<0 or has(active,parent[v])))
        return E
    E=baseline();SE=[sum(E[w]for w in ch[v])for v in range(N)]
    # Random unresolved witnesses and exact residual oracle checks.
    while P!=(1<<n)-1:
        U=[i for i in range(n)if not has(P,i)]
        W=union(bit(i)for i in rng.sample(U,min(len(U),rng.randrange(1,3))))
        touch=set();roots=set()
        for i in members(W):
            v=r+i
            while v>=0 and not has(active,v):
                touch.add(v)
                if parent[v]<0 or has(active,parent[v]):roots.add(v)
                v=parent[v]
        funcs={};tchild={v:[]for v in touch}
        for w in touch:
            if parent[w] in touch:tchild[parent[w]].append(w)
        def get(v):return funcs.get(v,(E[v],0,[]))
        for v in sorted(touch,reverse=True):
            if v>=r:
                f=(b[v-r]-cost[v],int(has(W,v-r)),[])
            else:
                fs=[get(w)for w in tchild[v]]
                unchanged=SE[v]-sum(E[w]for w in tchild[v]);f=sumf(fs,cost[v]-unchanged)
            funcs[v]=clip(f)
            assert funcs[v][0]==E[v]
            assert funcs[v][1]+sum(k for t,k in funcs[v][2])<=2 and len(funcs[v][2])<=2
        delta,root=min((lastzero(funcs[v]),v)for v in roots)
        B=loads(b)
        brute=min((F[P|A]-F[P]-B[A])/(A&W).bit_count()for A in range(1<<n)if not(A&P)and A&W)
        assert delta==brute
        for i in members(W):b[i]+=delta
        after=baseline();newE={v:fx(funcs[v],delta)for v in touch}
        for v,val in newE.items():
            assert val==after[v]
            if parent[v]>=0 and not has(active,parent[v]):SE[parent[v]]+=val-E[v]
        for v,val in newE.items():E[v]=val
        assert all(SE[v]==sum(E[w]for w in ch[v])for v in range(N)if not has(active,v))
        selected_nodes=0;A=0
        def pick(v):
            nonlocal A,selected_nodes
            selected_nodes|=bit(v);stats["forestScannedChildren"]+=len(ch[v])
            if v>=r:A|=bit(v-r);return
            count=0
            for w in ch[v]:
                f=get(w);val=fx(f,delta);der=fd(f,delta)
                if val>0 or(val==0 and der>0):pick(w);count+=1
            assert count
        pick(root)
        assert A&W and not A&P and R[A]&~active==selected_nodes
        B=loads(b);assert F[P|A]-F[P]==B[A]
        P|=A;active|=selected_nodes;assert R[P]==active and F[P]==B[P]
        checkE=baseline()
        assert all(E[v]==checkE[v] and SE[v]==sum(checkE[w]for w in ch[v]) for v in range(N)if not has(active,v))
        charges.append(delta);Wlist.append(W)
        stats["forestWitnesses"]+=1;stats["forestPathNodes"]+=len(touch);stats["forestFullNodesControl"]+=N
        stats["forestTightLeaves"]+=A.bit_count()
    opt=min(F[A]for A in range(1<<n)if all(A&W for W in Wlist))
    assert F[P]<=2*sum(charges)<=2*opt
    stats["forestCost"]+=F[P];stats["forestOpt"]+=opt

def dynamic_bank(stats):
    n=8;k=12;req=[union(bit(a)for a in rng.sample(range(k),rng.randrange(1,5)))for _ in range(n)]
    cost=[Q(rng.randrange(0,8))for _ in range(k)];R,F,close=cost_tables(req,cost)
    b=[Q(0)]*n;P=0;known=0;Wlist=[];charge=Q(0)
    arr=list(range(n));rng.shuffle(arr)
    for start in range(0,n,2):
        known|=union(bit(i)for i in arr[start:start+2])
        P=close[P]&known;B=loads(b);assert B[P]==F[P] and all(B[A]<=F[A]for A in range(1<<n))
        stats["dynamicExpansions"]+=1
        U=list(members(known&~P))
        if not U:continue
        W=union(bit(i)for i in rng.sample(U,min(len(U),rng.randrange(1,3))))
        # Exclude currently unrevealed items in each min-cut call.
        best=None;J=W
        while J:
            A,slack=mincut(req,cost,b,J,(W^J)|(((1<<n)-1)^known))
            val=slack/J.bit_count()
            if best is None or (val,A)<best:best=val,A
            J=(J-1)&W
        delta,A=best
        assert delta==min((F[A]-B[A])/(A&W).bit_count()for A in range(1<<n)if A&~known==0 and A&W)
        for i in members(W):b[i]+=delta
        P=close[P|A]&known
        B=loads(b);assert P&W and B[P]==F[P] and all(B[A]<=F[A]for A in range(1<<n))
        Wlist.append(W);charge+=delta;stats["dynamicWitnesses"]+=1
    opt=min(F[A]for A in range(1<<n)if all(A&W for W in Wlist))
    assert F[P]<=2*charge<=2*opt
    stats["dynamicCost"]+=F[P];stats["dynamicOpt"]+=opt

def replica():
    banks=[]
    for m in range(2,8):
        # Lazy policy's expected purchases exactly harmonic under random deletion order.
        tot=0;c=0
        for perm in permutations(range(m)):
            active=set(range(m));bought=set()
            for q in perm:
                if not(active&bought):bought.add(min(active))
                assert active&bought
                active.remove(q)
            tot+=len(bought);c+=1
        avg=Q(tot,c);H=sum(Q(1,k)for k in range(1,m+1));assert avg==H
        # Adaptive deterministic adversary exposes all remaining unread pages as request.
        unread=set(range(m));requests=[]
        while unread:
            requests.append(union(bit(i)for i in unread));p=min(unread);unread.remove(p)
        last=bit(m-1);assert all(S&last for S in requests)
        banks.append(dict(m=m,permutations=c,randomAverage=str(avg),deterministic=m,offline=1))
    return banks
def run():
    stats=dict(exactBanks=0,progressiveBanks=0,cost=Q(0),opt=Q(0),semanticActions=0,adaptiveSuccessors=0,offlineMasks=0,offlineCerts=0,semanticWitnessHits=0,mincuts=0,witnesses=0,freeClosureItems=0,purchasedItems=0,polyChecks=0,forestWitnesses=0,forestScannedChildren=0,forestPathNodes=0,forestFullNodesControl=0,forestTightLeaves=0,forestCost=Q(0),forestOpt=Q(0))
    for _ in range(36):semantic_bank(False,stats)
    for _ in range(36):semantic_bank(True,stats)
    for _ in range(240):forest_bank(stats)
    # Explicit two logical precision levels on one paid shared record: closure acquires the other.
    one=Sched([1,1],[5],stats);one.step(1,{3});assert one.P==3 and one.F[one.P]==5
    stats.update(dynamicExpansions=0,dynamicWitnesses=0,dynamicCost=Q(0),dynamicOpt=Q(0))
    for _ in range(70):dynamic_bank(stats)
    return dict(stats={k:(str(v)if isinstance(v,Q)else v)for k,v in stats.items()},forestBanks=240,replicas=replica())
if __name__=="__main__":print(json.dumps(run(),indent=2,sort_keys=True))
