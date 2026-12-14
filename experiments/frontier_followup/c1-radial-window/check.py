from random import Random
from fractions import Fraction
from itertools import product
R=Random(920)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def cross(a,b,c):
    return (b[1]-a[1])*(c[2]-a[2])-(c[1]-a[1])*(b[2]-a[2])
counts=[0]*6
for pts in [[(i,i*i) for i in range(6)],[(i,i) for i in (0,0,1,2,4,1,3)],[(0,0),(1,4),(-3,1),(2,2),(0,1),(1,-2)]]:
    d=[(1,*p) for p in pts];n=len(d)
    # All integer coordinates <=25; Cramer's rule on an invertible minor
    # gives coefficient sum <=3*6*25**3.
    T=400000;B=2**36;D=max(map(norm,d));assert B>4*(D+1)*T
    P=[tuple(B**(i+1)*w for w in row) for i,row in enumerate(d)]
    Hs={}
    for h in product(range(-6,7),repeat=3):
        v=[dot(h,a) for a in d]
        if all(v) and max(map(abs,v))<2**18:Hs[tuple(x>0 for x in v)]=h
    for sign,h in Hs.items():
        for l in range(1,n+1):
            for r in range(l,n+1):
                z=B**r*2**18;C=B**(l+r)
                c=tuple(x*z//2 for x in h)
                for i,p in enumerate(P,1):
                    score=norm(p)-2*dot(c,p)+C
                    assert score!=0 and (score<0)==(l<=i<=r and sign[i-1])
                    counts[0]+=1
    # arbitrary homogeneous affine scores and real C sampled by integer powers
    for _ in range(220):
        h=tuple(R.randint(-7,7)*B**R.randrange(n+1) for i in range(3))
        V=[dot(h,a) for a in d]
        remain=set(abs(v) for v in V if v)
        bands=[]
        while remain:
            m=max(remain);part={v for v in remain if T*v>=m}
            bands.append((min(part),m));remain-=part
        assert len(bands)<=3
        for C in [0,B**R.randrange(2*n+1),-B**R.randrange(2*n+1),-norm(P[R.randrange(n)])]:
            G=[Fraction(norm(p)+C,B**(i+1)) for i,p in enumerate(P)]
            keys=[]
            for i,g in enumerate(G):
                q=B**(2*i+2)
                side=(int(q>=C) if C>=0 else -1 if 2*D*q<=-C else 1 if q>=-2*C else 0)
                if (side==0 and C<0) or any(a<=abs(g)<=b for a,b in bands):key=('single',i)
                else:key=(side,sum(abs(g)>b for a,b in bands))
                if not keys or keys[-1]!=key:cut=g;keys.append(key)
                assert (V[i]>g)==(V[i]>cut)==(dot(h,P[i])>norm(P[i])+C)
                counts[1]+=1
            assert len(keys)<=15;counts[2]=max(counts[2],len(keys))
# Hull histories, including two sites and prefixes before second insertion.
def records(U):
    births={};out=set()
    for i in range(n):
        if i not in U:continue
        seen=[j for j in U if j<=i]
        E={(a,b) for a in seen for b in seen if a!=b and all(cross(d[a],d[b],d[j])>=0 for j in seen)}
        for e in list(births):
            if e not in E:out.add((e,births.pop(e),i-1))
        for e in E:births.setdefault(e,i)
        if len(seen)<2:continue
        for h in normals:
            best=max(dot(h,d[j]) for j in seen)
            hit={j for j in range(i+1) if dot(h,d[j])>best}
            root=max(seen,key=lambda j:dot(h,d[j]))
            assert all(any(cross(d[a],d[b],d[j])<0 for a,b in E if root in (a,b)) for j in hit)
            counts[3]+=1
    out|={(e,start,n-1) for e,start in births.items()}
    assert len(out)<=2*len(U)
    return out
n=7
for _ in range(4):
    d=R.sample([(1,j,j*j) for j in range(n)],n)
    normals=[(0,a,b) for a in range(-2,3) for b in range(-2,3)]
    sets={frozenset(j for j in range(n) if m>>j&1) for m in range(1<<n)}
    H={A:records(A) for A in sets}
    for rec in set.union(*H.values()):
        (a,b),u,v=rec;assert u==max(a,b)
        C={j for j in range(v+1) if cross(d[a],d[b],d[j])<0}
        S={a,b}|({v+1} if v+1<n else set())
        for A in sets:
            assert (rec in H[A])==(S<=A and not C&A);counts[4]+=1
    for J in set(tuple(sorted(A)[:2]) for A in sets):
        S=set(J);C=set(range(J[-1] if len(J)==2 else n))-S
        for A in sets:
            assert (tuple(sorted(A)[:2])==J)==(S<=A and not C&A);counts[5]+=1
print('forward signs, converse signs, max pieces, planar missed caps, edge records, initial records:', *counts)
