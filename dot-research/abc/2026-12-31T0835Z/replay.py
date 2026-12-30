from itertools import combinations
from fractions import Fraction as F
from random import Random
import json
perm=[14,13,11,2,7,0,15,1,3,10,5,9,6,12,8,4]
sgn=[1,1,1,-1,-1,1,1,1,1,-1,-1,-1,1,-1,1,1]
def sign(x):return (x>0)-(x<0)
def det(M):
    # fraction-free Bareiss, arbitrary exact integer rows
    M=[list(r) for r in M];n=len(M);last=1;ss=1
    for k in range(n-1):
        i=next((i for i in range(k,n)if M[i][k]),None)
        if i is None:return 0
        if i!=k:M[i],M[k]=M[k],M[i];ss=-ss
        p=M[k][k]
        for i in range(k+1,n):
          for j in range(k+1,n):
            z=M[i][j]*p-M[i][k]*M[k][j];assert z%last==0
            M[i][j]=z//last
        for i in range(k+1,n):M[i][k]=0
        last=p
    return ss*M[-1][-1]
def norm2(p):return sum(x*x for x in p)
def o3(a):return det([[1,perm[i],perm[i]**2]for i in a])
def o4(a):return sgn[a[-1]]*sign(o3(a[:3]))
def beta(D,C,extra=3):
    return abs(D).bit_length()-abs(C).bit_length()+extra if D else 0
P=[];planes=spheres=0;bits=[]
for i,t in enumerate(perm):
    X=t;Y=t*t
    if i<3:P.append((X,Y,0));bits.append(0);continue
    b=1;plane=[];sphere=[]
    for tri in combinations(P,3):
      R=[[1,*q]for q in tri]
      A=det(R+[[0,0,0,1]]);B=det(R+[[1,X,Y,0]]);assert A
      b=max(b,beta(B,A,3));plane.append((A,B))
    for tet in combinations(P,4):
      R=[[1,*q,norm2(q)]for q in tet]
      C=det(R+[[0,0,0,0,1]]);D=det(R+[[0,0,0,1,0]]);E=det(R+[[1,X,Y,0,X*X+Y*Y]])
      assert C
      b=max(b,beta(D,C,3),(beta(E,C,3)+1)//2)
      sphere.append((C,D,E))
    h=sgn[i]*(1<<b);P.append((X,Y,h));bits.append(b)
    for A,B in plane:assert sign(A*h+B)==sgn[i]*sign(A);planes+=1
    for C,D,E in sphere:assert sign(C*h*h+D*h+E)==sign(C);spheres+=1
n=len(P);N=n+1;pole=n
# Independently compute every actual rational sphere affine determinant by clearing row denominators.
L=[[1+norm2(p),*(2*v for v in p),norm2(p)-1]for p in P]+[[1,0,0,0,1]]
D={a:sign(det([L[i]for i in a]))for a in combinations(range(N),5)}
assert all(D.values())
# Independent physical affine/cospherical minors, compare their predicted lex signs.
g4=g5=0
for a in combinations(range(n),4):
    assert sign(det([[1,*P[i]]for i in a]))==o4(a);g4+=1
for a in combinations(range(n),5):
    assert sign(det([[1,*P[i],norm2(P[i])]for i in a]))==o4(a[:4]);g5+=1
def detwith(q,i):return D[tuple(sorted((*q,i)))]*((-1)**sum(x>i for x in q))
actual=[];support_checks=0
for q in combinations(range(N),4):
    ss=[detwith(q,i)for i in range(N)if i not in q];support_checks+=len(ss)
    if all(s==ss[0]for s in ss):actual.append(q)
# Independent lex sign and hull computation via a different physical interpretation.
lex=[];pr=0
for q in combinations(range(n),4):
    good=True
    for i in range(n):
      if i in q:continue
      a=tuple(sorted((*q,i)));s=o4(a[:4])*(-1)**sum(x>i for x in q);pr+=1
      if s!=o4(q):good=False
    if good:lex.append(q)
for q in combinations(range(n),3):
    ss=[o4(tuple(sorted((*q,i))))*(-1)**sum(x>i for x in q)for i in range(n)if i not in q];pr+=len(ss)
    if all(s==ss[0]for s in ss):lex.append((*q,pole))
assert sorted(actual)==sorted(lex)
assert len(actual)==119 and sum(pole in q for q in actual)==28
edges={p for q in actual for p in combinations(q,2)};assert len(edges)==N*(N-1)//2
# Actual unit sphere points (no numerical approximations).
for p in P:
    r=norm2(p);phi=[F(2*x,1+r)for x in p]+[F(r-1,r+1)];assert norm2(phi)==1
# Every weak 2-color partition (fix vertex 0 to color 0), then independent alpha and weak-3 witness.
M=[sum(1<<i for i in q)for q in actual];allmask=(1<<N)-1;checks=0
for c in range(0,1<<N,2):
    for e in M:
        checks+=1
        if not (e&c) or (e&c)==e:break
    else:raise AssertionError("unexpected weak 2-coloring")
alpha=0;w=0;ach=0
for m in range(1<<N):
    if m.bit_count()<=alpha:continue
    for e in M:
        ach+=1
        if (m&e)==e:break
    else:alpha=m.bit_count();w=m
rng=Random(59311)
for trial in range(1,100000):
    c=[rng.randrange(3)for _ in range(N)]
    if all(len({c[i]for i in q})>1 for q in actual):break
else:raise AssertionError("no 3 coloring found")
# Independent prefix hull/placing replay of the architecture-wide coloring rule.
def phull(m):
    out={}
    for q in combinations(range(m),3):
        ss=[sign(det([[1,*P[j]]for j in (*q,i)]))for i in range(m)if i not in q]
        if ss and all(s==ss[0]for s in ss):out[q]=ss[0]
    return out
def pdelaunay(m):
    T=set()
    for q in combinations(range(m),4):
        C=sign(det([[1,*P[j]]for j in q]))
        if all(sign(det([[1,*P[j],norm2(P[j])]for j in (*q,i)]))==C for i in range(m)if i not in q):T.add(q)
    return T
def cycedges(m):
    r=sorted(range(m),key=lambda i:perm[i]);return {tuple(sorted((i,j)))for i,j in zip(r,r[1:]+r[:1])}
cols=[0,1,2];horizon_checks=0;prefix_hulls=0;prefix_tetra=0;prefix_color_checks=0
for i in range(3,n):
    r=sorted(range(i+1),key=lambda j:perm[j]);k=r.index(i);prev=r[k-1];nxt=r[(k+1)%len(r)]
    cols.append(next(c for c in range(3)if c not in (cols[prev],cols[nxt])))
    assert all(cols[a]!=cols[b] for a,b in cycedges(i+1));prefix_color_checks+=len(cycedges(i+1))
    HH=phull(i+1);TT=pdelaunay(i+1);prefix_hulls+=len(HH);prefix_tetra+=len(TT)
    assert all(len({cols[j]for j in q})>1 for q in HH);prefix_color_checks+=len(HH)
    assert all(len({cols[j]for j in q})>1 for q in TT);prefix_color_checks+=len(TT)
    if i==3:assert len(HH)==4 and len(TT)==1;continue
    old=phull(i);vis=set()
    for q,ss in old.items():
        v=sign(det([[1,*P[j]]for j in (*q,i)]))!=ss;assert v==(-ss*sign(o3(q))==sgn[i])
        if v:vis.add(q)
    H=set()
    for q in vis:
        for e in combinations(q,2):
            if sum(set(e)<=set(f)for f in vis)==1:H.add(e)
    assert H==cycedges(i);horizon_checks+=len(H)
    assert set(HH)==set(old)-vis | {tuple(sorted((*e,i)))for e in H}
    assert TT==pdelaunay(i)|{tuple(sorted((*q,i)))for q in vis}
cols.append(0);assert all(len({cols[j]for j in q})>1 for q in actual)
out=dict(N=N,physical_sites=n,perm=perm,signs=sgn,vertical_dyadic_exponents=bits,physical_coordinates=P,facets=[list(q)for q in actual],Delaunay_tetrahedra=sum(pole not in q for q in actual),pole_facets=sum(pole in q for q in actual),edge_count=len(edges),plane_sign_tests=planes,sphere_power_sign_tests=spheres,physical_4minors=g4,physical_5minors=g5,actual_lifted_5minors=len(D),actual_hull_sign_tests=support_checks,independent_lex_sign_tests=pr,two_color_assignments=1<<(N-1),two_color_tests=checks,chi=3,three_color_witness=c,three_color_trials=trial,deterministic_prefix_colors=cols,prefix_horizon_edges=horizon_checks,prefix_hull_triangles=prefix_hulls,prefix_Delaunay_tetrahedra=prefix_tetra,prefix_color_comparisons=prefix_color_checks,alpha=alpha,alpha_witness=[i for i in range(N)if w&(1<<i)],alpha_mask_tests=ach,max_integer_bits=max(abs(v).bit_length()for p in P for v in p))
print(json.dumps(out,separators=(',',':')))
