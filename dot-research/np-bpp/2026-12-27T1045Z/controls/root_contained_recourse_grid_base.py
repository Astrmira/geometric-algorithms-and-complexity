"""Finite base control, m=5 fixed, for the actual contained-footprint recourse theorem.
Does not simulate the asymptotic lift.
"""
import collections,itertools,json,numpy as np
from scipy.optimize import linprog
m=5;n=9*m*m
R=[[9*k+i,9*k+3+(i+j)%3,9*k+6+(i+2*j)%3] for k in range(m*m) for j in range(3) for i in range(3)]
def swap(k1,j,i1,p,k2,i2):
    r=9*k1+3*j+i1;s=9*k2+3*j+i2
    assert R[r][p]//9==k1 and R[s][p]//9==k2
    R[r][p],R[s][p]=R[s][p],R[r][p]
for i in range(m):
    for j in range(m-1):swap(i*m+j,0,1,0,i*m+j+1,0)
for j in range(m):
    for i in range(m-1):swap(i*m+j,1,1,1,(i+1)*m+j,0)
for i in range(2):swap(i*m+i,2,1,2,(i+1)*m+i+1,0)
assert len({tuple(sorted(r)) for r in R})==n and all(len(set(r))==3 for r in R)
assert set(collections.Counter(v for r in R for v in r).values())=={3}
assert max(collections.Counter(tuple(sorted(p)) for r in R for p in itertools.combinations(r,2)).values())==1
adj=[set() for _ in range(n)]
for r in R:
    for v in r:adj[v].update(set(r)-{v})
seen={0};Q=[0]
for v in Q:
    for u in adj[v]-seen:seen.add(u);Q.append(u)
assert len(seen)==n
P={}
for r in R:
    x=sum(1<<v for v in r)
    while x:
        j=x.bit_length()-1
        if j in P:x^=P[j]
        else:P[j]=x;break
K=[]
for f in range(n):
    if f in P:continue
    x=1<<f
    for j,a in sorted(P.items()):
        if (a&x).bit_count()%2:x|=1<<j
    assert all(sum(x>>v&1 for v in r)%2==0 for r in R)
    K.append(x)
assert len(K)==2*m-2
F=[sum(((a>>v)&1)<<i for i,a in enumerate(K)) for v in range(n)]
D=set(F);assert 0 not in D;f0=min(D)
T={f0^f for f in D if all((g^f0^f) in D for g in D)};assert T=={0}
types=collections.Counter(tuple(sorted(F[v] for v in r)) for r in R);assert len(types)==m*m and set(types.values())=={9} and all(len(set(t))==3 for t in types)
forms=sorted(D); rs=sorted(types); B=np.array([[int(f in t) for f in forms] for t in rs]); mass=np.array([types[t] for t in rs])
foot=[{i for i,t in enumerate(rs) if f in t} for f in forms]
low=[j for j,r in enumerate(foot) if len(r)<=2]; high=[j for j,r in enumerate(foot) if len(r)>2]
assert all(not(foot[i]&foot[j]) for i,j in itertools.combinations(low,2))
delta=[]
for j,Fj in enumerate(foot):
    cov=set().union(*(foot[i] for i in low if foot[i]<=Fj))
    delta.append(int(sum(mass[list(Fj-cov)])))
lp=linprog(-np.array(delta),A_eq=B,b_eq=np.ones(len(rs)),bounds=[(0,None)]*len(forms),method='highs')
assert lp.success and -lp.fun<=81+1e-8
x0={forms[j] for j in low}; w=[int(f in x0) for f in F]; counts=[sum(w[v] for v in r) for r in R];assert set(counts)<={0,1} and counts.count(0)==27 and sum(w)==(n-27)//3
add=[forms[j] for j in high if all(not(foot[j]&foot[i]) for i in low)]
assert len(add)==1
w1=[int(f in x0|set(add)) for f in F]; assert all(sum(w1[v] for v in r)==1 for r in R)
sol=[]
for z in range(1<<len(K)):
    x=(1<<n)-1
    for j,v in enumerate(K):
        if z>>j&1:x^=v
    if all(sum(x>>v&1 for v in row)==1 for row in R):sol.append(x)
print(json.dumps(dict(m=m,n=n,rows=R,rank=len(P),nullity=len(K),stabilizer_size=len(T),distinct_rowtypes=len(types),low_classes=len(low),high_classes=len(high),deficient_classes=sum(d>0 for d in delta),max_delta=max(delta),fractional_deficit_bound=-lp.fun,restricted_D=counts.count(0),restricted_weight=sum(w),with_one_high_D=0,with_one_high_weight=sum(w1),affine_words=1<<len(K),exact_words=len(sol),all_actual_rows_verified=True),indent=1))
