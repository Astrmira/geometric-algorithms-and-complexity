from itertools import product,combinations
from functools import lru_cache
from random import Random
from bisect import bisect_right
from collections import Counter
import json
R=Random(202701021945);C=Counter()

def lis(p):
    T=[]
    for x in p:
        j=bisect_right(T,x)
        if j==len(T):T.append(x)
        else:T[j]=x
    return len(T)
def L(P,r):
    Q=sorted(P,key=lambda p:p[r]);return lis([p[(r+1)%3]for p in Q])
def pair(P):
    D=set()
    for _,_,t in P:
        w=L([p for p in P if p[2]<=t],1)
        h=L([p for p in P if p[2]>=t],2)
        D.update(product(range(1,w+1),range(1,h+1)))
    return D
def maxima(D):
    return {c for c in D if not any(z!=c and z[0]>=c[0]and z[1]>=c[1]for z in D)}
def make(n):
    if n==1:return [(0,0,0)],[-1]
    P=[];F=[];left=n-1
    while left:
        k=R.randrange(1,left+1);left-=k;Q,T=make(k)
        a=max((p[0]for p in P),default=-5)+R.randrange(5,11)-min(p[0]for p in Q)
        c=max((p[1]for p in P),default=-5)+R.randrange(5,11)-min(p[1]for p in Q)
        j=len(P);P.extend((u+a,v+c,d-a-c)for u,v,d in Q)
        F.extend(n-1 if i<0 else j+i for i in T)
    d=R.choice([min(p[2]for p in P)-1,max(p[2]for p in P)+1,R.randrange(min(p[2]for p in P),max(p[2]for p in P)+1)])
    while d in {p[2]for p in P}:d+=1
    a=max(max(p[0]for p in P),-d-min(p[1]for p in P))+1
    P.append((a,-a-d,d));F.append(-1)
    return P,F

def check(P,F,full_check=True):
    n=len(P);assert all(sum(p)==0 for p in P)
    assert all(len(set(p[r]for p in P))==n for r in range(3))
    A=[{i}for i in range(n)];children=[[]for _ in P];root=F.index(-1)
    for i,p in enumerate(F):
        if p>=0:children[p].append(i)
        while p>=0:A[i].add(p);p=F[p]
    for i,j in combinations(range(n),2):
        comp=(P[i][0]-P[j][0])*(P[i][1]-P[j][1])<0
        assert comp==(i in A[j]or j in A[i])
        if j in A[i]:assert P[i][0]<P[j][0]and P[i][1]>P[j][1]
        if i in A[j]:assert P[j][0]<P[i][0]and P[j][1]>P[i][1]
    S=[[j for j in range(n)if i in A[j]]for i in range(n)]
    D=[pair([P[j]for j in s])for s in S];G={p:k for k,p in enumerate(sorted(D[root]))}
    mask=[sum(1<<G[p]for p in d)for d in D]
    @lru_cache(None)
    def ok(i,ban):
        d=mask[i]&~ban
        while d:
            v=d&-d;d-=v
            if all(ok(j,ban|v)for j in children[i]):return True
        return False
    @lru_cache(None)
    def corner(i,budget):
        budget&=mask[i]
        M=maxima({c for c in D[i]if budget>>G[c]&1})
        return any(all(corner(j,budget^(1<<G[c]))for j in children[i])for c in M)
    assert ok(root,0)
    K=[{p for p in d if not ok(i,1<<G[p])}for i,d in enumerate(D)]
    Full=[K[i]==D[i]for i in range(n)]
    for i,d in enumerate(D):
        assert ok(i,0)
        if full_check and len(d)<=15:
            v=mask[i];s=v
            while True:
                if ok(i,s):
                    for c in maxima(d)-K[i]:
                        bit=1<<G[c]
                        if s and not(s&bit):
                            assert any(ok(i,(s^b)|bit)for b in (1<<G[x]for x in d)if s&b)
                            C['strong_exchange_checks']+=1
                if s==0:break
                s=(s-1)&v
            # Enumerate all downsets via row-length recursion without 2^d repeated scans.
            W=max(a for a,b in d)
            H=[max(b for a0,b in d if a0==a)for a in range(1,W+1)]
            def rec(a,h,b):
                if a==W:
                    assert corner(i,b)==ok(i,mask[i]^b)
                    C['outer_corner_budgets']+=1
                    return
                for k in range(min(h,H[a])+1):
                    rec(a+1,k,b|sum(1<<G[a+1,j]for j in range(1,k+1)))
            rec(0,H[0],0)
        M=set().union(*(D[j]for j in children[i]))
        for c in maxima(d):
            J=[j for j in children[i]if c in D[j]]
            assert len(J)<=1
            if J:
                j=J[0];T=[P[k][2]for k in S[j]]
                assert min(T)<P[i][2]<max(T)
                C['maximal_inside_claims']+=1
            if c in K[i]:
                if not Full[i]:assert any(c in K[j]for j in J)
                z=i
                while not Full[z]:
                    z=next(j for j in children[z]if c in K[j])
                    assert c in maxima(D[z])
                assert c in D[z]
                C['compulsory_support_descents']+=1
        if Full[i]:
            C['mandatory_subtrees']+=1
            gap=d-M
            assert len(gap)<=1
            if gap:
                C['positive_new_cell_cases']+=1
                if M:
                    J=[]
                    for c in maxima(M):
                        z=next(j for j in children[i]if c in K[j])
                        assert c in maxima(D[z])
                        while not Full[z]:z=next(j for j in children[z]if c in K[j])
                        J.append(z)
                    J=set(J);J={z for z in J if not any(t!=z and t in A[z]for t in J)}
                    assert set().union(*(D[z]for z in J))==M
                    for z,t in combinations(J,2):
                        assert z not in A[t]and t not in A[z]
                        q=[P[j][2]for j in S[z]];r=[P[j][2]for j in S[t]]
                        assert max(q)<min(r)or max(r)<min(q)
                    C['mandatory_support_covers']+=1;C['support_subtrees']+=len(J)
            else:
                z=next(j for j in children[i]if maxima(d)<=D[j])
                assert D[z]==d
                W=max(a for a,b in d);H=max(b for a,b in d)
                w0=max(a for a,b in d if b==H);h0=max(b for a,b in d if a==W)
                for j in children[i]:
                    if j==z:continue
                    Z=[P[k][2]for k in S[j]];Y=[P[k][2]for k in S[z]]
                    if max(Z)<min(Y):assert all(a<=w0 and b<=H for a,b in D[j])
                    else:
                        assert min(Z)>max(Y);assert all(a<=W and b<=h0 for a,b in D[j])
                    C['border_children']+=1
                C['zero_growth_cases']+=1
        C['subtrees']+=1
    return root,D,G,ok

for t in range(400):
    P,F=make(3+t%8);check(P,F);C['actual_stocks']+=1
# Nonmatroid omission fixture.
A=(2,0,1,3);B=(10003,10001,10002,10000)
P=[(1000+100*i,-1000-100*i-x,x)for i,x in enumerate(A)]+[(100*i,-100*i-x,x)for i,x in enumerate(B)]+[(10302,-10301,-1)]
F=[1,2,3,8,5,6,7,8,-1]
r,D,G,ok=check(P,F)
assert D[r]=={(a,b)for a,h in enumerate((3,3,2,1),1)for b in range(1,h+1)}
for Q in ({(2,2),(3,2),(4,1)},{(1,3),(2,3),(3,2),(4,1)}):
    z=sum(1<<G[p]for p in Q);assert ok(r,z)
    assert all(not ok(r,z|1<<G[p])for p in D[r]-Q)
    C['unequal_maximal_omission_sets']+=1
print('PASS')
print(json.dumps(dict(sorted(C.items())),sort_keys=True))
