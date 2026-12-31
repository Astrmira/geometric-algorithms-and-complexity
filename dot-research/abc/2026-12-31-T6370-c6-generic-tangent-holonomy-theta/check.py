from collections import defaultdict
from fractions import Fraction as F
from itertools import combinations, combinations_with_replacement,product
import json
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def eye(D):return tuple(tuple(F(i==j) for j in range(D)) for i in range(D))
def tr(A):return tuple(zip(*A))
def mv(A,x):return tuple(dot(r,x) for r in A)
def mm(A,B):
    tc=tr(B);return tuple(tuple(dot(r,c) for c in tc) for r in A)
def reflection(v):
    a=dot(v,v);assert a
    return tuple(tuple(F(i==j)-2*v[i]*v[j]/a for j in range(len(v))) for i in range(len(v)))
def chord(p,q):return reflection(sub(q,p))
def transport(path):
    T=eye(4)
    for a,b in zip(path,path[1:]):
        R=chord(a,b);assert mv(R,a)==b;T=mm(R,T)
    return T
def relative(path):return mm(chord(path[0],path[-1]),transport(path))
def rank(rows,D):
    a=[list(map(F,r)) for r in rows];k=0
    for j in range(D):
        z=next((i for i in range(k,len(a)) if a[i][j]),None)
        if z is None:continue
        a[k],a[z]=a[z],a[k];c=a[k][j]
        for i in range(k+1,len(a)):
            t=a[i][j]/c
            if t:a[i]=[x-t*y for x,y in zip(a[i],a[k])]
        k+=1
        if k==len(a):break
    return k
def msub(A,s):return tuple(tuple(x-s*F(i==j) for j,x in enumerate(row)) for i,row in enumerate(A))
def unique_axis_no_common(H1,H2,H3):
    A=mm(tr(H1),H2);B=mm(tr(H1),H3)
    return all(rank((*msub(A,a),*msub(B,b)),3)==3 for a,b in product((-1,1),repeat=2))
def sph(p,r):return mul(1/(1-dot(p,r)),sub(r,p))
def inv(p,x):
    assert dot(p,x)==-1
    r=add(p,mul(2/dot(x,x),x));assert dot(r,r)==1
    return r
P=(F(1),F(0),F(0),F(0));Q=(F(0),F(1),F(0),F(0))
normals=[tuple(map(F,v)) for v in [(1,0,0),(0,1,0),(0,0,1),(1,1,0),(1,0,1),(0,1,1)]]
Rs=[reflection(w) for w in normals]
def factors_mats(L):
    cnt=L-1;d={}
    if cnt==0:ranges=[()]
    elif cnt==1:ranges=[(i,) for i in range(len(Rs))]
    elif cnt%2==0:ranges=list(product(range(len(Rs)),repeat=2))
    else:ranges=list(product(range(len(Rs)),repeat=3))
    for f in ranges:
        M=eye(3)
        for a in f:M=mm(M,Rs[a])
        fs=tuple(f)+(0,0)*((cnt-len(f))//2)
        assert len(fs)==cnt
        if M not in d:d[M]=fs
    return tuple(d.items())
banks={L:factors_mats(L) for L in range(1,8)}
def pick(lengths):
    for H1,f1 in banks[lengths[0]]:
        for H2,f2 in banks[lengths[1]]:
            for H3,f3 in banks[lengths[2]]:
                if unique_axis_no_common(H1,H2,H3):return (H1,H2,H3),(f1,f2,f3)
    raise AssertionError('no certificate')
def lift_matrix(A):
    out=[(F(1),F(0),F(0),F(0))]
    out.extend((F(0),*row) for row in A)
    return tuple(out)
def actual_path(fs,used):
    path=[P,Q];cur=eye(4);checks=0
    for i in fs:
        w=(F(0),*normals[i]);a=path[-2];b=path[-1]
        T0=transport(path[:-1]);wa=mv(T0,w);assert dot(a,wa)==0 and dot(wa,wa)>0
        x0=sph(a,b)
        for l in range(1,1000):
            r=inv(a,add(x0,mul(F(l),wa)))
            if r not in used:break
        else:raise AssertionError('finite exclusions')
        used.add(r)
        tri=mm(chord(a,b),mm(chord(r,b),chord(a,r)))
        assert tri==reflection(wa) and mv(tri,a)==a
        path.insert(-1,r)
        cur=mm(cur,reflection(w))
        assert relative(path)==cur and mv(cur,P)==P and mm(tr(cur),cur)==eye(4)
        checks+=1
    return path,cur,checks
tot=defaultdict(int)
for lengths in combinations_with_replacement(range(1,8),3):
    if lengths.count(1)>1 or lengths==(1,2,2):continue
    Hs,fs=pick(lengths);used={P,Q};paths=[];actual=[]
    for H,f,L in zip(Hs,fs,lengths):
        path,M,checks=actual_path(f,used);assert len(path)==L+1
        assert M==lift_matrix(H);actual.append(M);paths.append(path)
        tot['actual_insertion_matrix_identities']+=checks
    assert len(used)==sum(lengths)-1
    A=mm(tr(actual[0]),actual[1]);B=mm(tr(actual[0]),actual[2])
    for a,b in product((-1,1),repeat=2):
        assert rank((*msub(A,a),*msub(B,b),P),4)==4
        tot['ambient_rank4_sign_certificates']+=1
    tot['rational_theta_witnesses']+=1
    tot['actual_distinct_spherical_macro_points']+=len(used)
    if max(lengths)<=4:tot['basic_parity_type_witnesses']+=1
print(json.dumps(dict(kind='forbidden_thetas',**tot),sort_keys=True))
# Exceptional diamond: common invariant tangent direction, actual point and line data.
used={P,Q};a,_,_=actual_path((0,),used);b,_,_=actual_path((1,),used)
# Reflection normals in root tangent are e_2 and e_3.  Root direction e_4 stays fixed.
v=(F(0),F(0),F(0),F(1));vectors={P:v,Q:mv(chord(P,Q),v)};edges=set()
for path in ([P,Q],a,b):
    z=v
    for x,y in zip(path,path[1:]):
        z1=mv(chord(x,y),z)
        if y in vectors:assert vectors[y]==z1
        else:vectors[y]=z1
        assert dot(x,z)==dot(y,z1)==0 and rank([z,z1,sub(y,x)],4)==2
        edges.add(tuple(sorted((x,y))));z=z1
assert len(used)==len(vectors)==4 and len(edges)==5
print(json.dumps(dict(kind='exceptional_diamond',actual_macros=len(used),compatible_edges=len(edges)),sort_keys=True))
# Actual strict macro K4 in an affine latitude on S^3, using concurrent tangent lines.
def solve(A,b):
    D=len(A);a=[list(map(F,r))+[F(v)] for r,v in zip(A,b)]
    for i in range(D):
        j=next(j for j in range(i,D) if a[j][i]);a[j],a[i]=a[i],a[j]
        t=a[i][i];a[i]=[x/t for x in a[i]]
        for j in range(D):
            if j==i:continue
            t=a[j][i];a[j]=[x-t*y for x,y in zip(a[j],a[i])]
    return tuple(r[-1] for r in a)
c=F(3,5);r=F(4,5);K=[(r*x,r*y,r*z,c) for x,y,z in [(1,0,0),(0,1,0),(0,0,1),(-1,0,0)]]
Z=(F(0),F(0),F(0),1/c);V=[sub(Z,p) for p in K]
for p,v in zip(K,V):assert dot(p,p)==1 and dot(p,v)==0
signs=0
for i,j in combinations(range(4),2):
    assert rank([V[i],V[j],sub(K[i],K[j])],4)==2
    h=solve([(1,*p[:3]) for p in K],[F(t in (i,j)) for t in range(4)])
    n=(*h[1:],(1-h[0])*c/(1-c*c))
    assert dot(n,V[i])==dot(n,V[j])==dot(n,sub(K[i],K[j]))==0
    for k,p in enumerate(K):
        if k not in (i,j):assert dot(n,sub(K[i],p))>0;signs+=1
print(json.dumps(dict(kind='concurrent_K4',actual_macros=4,true_strict_macro_pairs=6,strict_outsider_signs=signs),sort_keys=True))
