#!/usr/bin/env python3
import sys,json,itertools,functools,math,collections
P=[tuple(map(int,p)) for p in json.load(open(sys.argv[1]))['P']]
n=len(P); assert n==20 and len(set(P))==n
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def ori(i,j,k):return det(sub(P[j],P[i]),sub(P[k],P[i]))
triples=list(itertools.combinations(range(n),3))
assert all(ori(i,j,k) for i,j,k in triples)
def rank(ord,flip=False):
    U={};C={};up=cap=0;upw=capw=None
    for j in range(1,n):
        for i in range(j):
            u=(ord[i],ord[j]);c=u
            for k in range(i):
                s=ori(ord[k],ord[i],ord[j])*(-1 if flip else 1)
                if s>0 and len(U[k,i])+1>len(u):u=U[k,i]+(ord[j],)
                if s<0 and len(C[k,i])+1>len(c):c=C[k,i]+(ord[j],)
            U[i,j]=u;C[i,j]=c
            if len(u)-1>up:up,upw=len(u)-1,u
            if len(c)-1>cap:cap,capw=len(c)-1,c
    return up,cap,upw,capw
assert len({x for x,y in P})==n and len({y for x,y in P})==n
X=sorted(range(n),key=lambda i:P[i][0]); Y=sorted(range(n),key=lambda i:P[i][1])
A=rank(X);B=rank(Y,True)
assert A[0]==B[0]==3
negative=0
for a,b,c in itertools.combinations(X,3):
    if P[a][1]>P[b][1]>P[c][1]:
        negative+=1
        assert ori(a,b,c)<0
assert negative>0
def hull(S):
    Q=sorted(S,key=lambda i:P[i])
    def half(lst):
        H=[]
        for i in lst:
            while len(H)>1 and ori(H[-2],H[-1],i)<0:H.pop()
            H.append(i)
        return H
    return half(Q)[:-1]+half(Q[::-1])[:-1]
checks=0
for S in itertools.combinations(range(n),7):
    checks+=1;assert len(hull(S))<7
six=next(S for S in itertools.combinations(range(n),6) if len(hull(S))==6)
assert not all(P[X[j]][1]<P[X[j+1]][1] for j in range(n-1))
nonlayered=next((i,j,k) for i,j,k in itertools.combinations(X,3) if P[i][1]<P[k][1]<P[j][1] or P[j][1]<P[i][1]<P[k][1])
# Independent projection-normal arrangement: two directed normals for every chord.
D=set()
for i,j in itertools.combinations(range(n),2):
    a,b=sub(P[j],P[i]);v=(-b,a);g=math.gcd(*map(abs,v));v=(v[0]//g,v[1]//g)
    D.add(v);D.add((-v[0],-v[1]))
assert len(D)==n*(n-1)
def half(v):return 0 if v[1]>0 or v[1]==0 and v[0]>0 else 1
def cmp(a,b):
    if half(a)!=half(b):return half(a)-half(b)
    z=det(a,b);return -1 if z>0 else 1 if z<0 else 0
D=sorted(D,key=functools.cmp_to_key(cmp));profile=[];summary=collections.Counter()
for i,a in enumerate(D):
    b=D[(i+1)%len(D)];assert det(a,b)>0
    v=(a[0]+b[0],a[1]+b[1])
    dot=lambda z:z[0]*v[0]+z[1]*v[1]
    assert len(set(map(dot,P)))==n
    order=sorted(range(n),key=lambda j:dot(P[j]))
    R=rank(order);u,c=R[:2]
    # Projection direction v with a positive oriented companion coordinate leaves orientation unchanged.
    # This exhaustive list includes the opposite directed orientation too.
    assert max(u,c)>=4
    summary[(u,c)]+=1
    profile.append([list(a),list(b),u,c,list(R[2]),list(R[3])])
# Antipodal projections reverse sequences and exchange slopes' signs.
for i in range(len(D)//2):
    assert profile[i][2:4]==profile[i+len(D)//2][2:4][::-1]
out={'n':n,'gp':len(triples),'axis_cup':A[0],'axis_swapped_cup':B[0],
     'axis_witnesses':[A[2],B[2]],'negative_triples':negative,
     'seven_subset_checks':checks,'convex_six_witness':six,'nonlayered_triple':nonlayered,
     'directed_rays':len(D),'sectors':len(profile),
     'rank_histogram':{'%d,%d'%k:v for k,v in sorted(summary.items())},
     'min_over_projections_max_cup_cap':min(max(x[2:4]) for x in profile),
     'ordinary_good':0}
print(json.dumps(out,separators=(',',':'),sort_keys=True))
if len(sys.argv)>2:open(sys.argv[2],'w').write(json.dumps(profile,separators=(',',':')))
