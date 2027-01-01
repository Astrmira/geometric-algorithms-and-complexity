#!/usr/bin/env python3
from fractions import Fraction as F
from random import Random
rng=Random(20270101)
M=64
def val(p,x): return sum(p[j]*x**j for j in range(4))
def table(mode,B=F(3),sgn=-1):
    X=[F(j-5,4) for j in range(1,10)]
    Y=[F(rng.randrange(-24,25),8) for x in X]
    P=[]
    while len(P)<12:
        p=[F(rng.randrange(-16,17),8) for _ in range(3)]
        p.append((F(rng.randrange(-25,26),8) if mode=="dense" else
                  (F(0) if rng.randrange(5)==0 else sgn*B**rng.randrange(-2,3))))
        if all(abs(y-val(p,x))>=F(1,M) for x,y in zip(X,Y)): P.append(p)
    return X,Y,P
def patch(X,Y,P,C,b,v,targets):
    # Actual original ratio tau = b*(1+u*c3/4) is in the palette.
    t=F(1,M**8); u=4*v/b
    assert 0<u<=F(1,100*M**3)
    for p,c,tau in zip(P,C,targets):
        assert abs(c[3]-p[3])<=F(1,8*M**4)
        assert c[:3]==p[:3]
        lam=1+u*c[3]/4
        assert lam>0 and b*lam==tau
        def H(z,w):
            return t**3*c[0]+t*t*c[1]*(z-w)/4+t*c[2]*(2-z-w)/4+c[3]*(z-w-z*z+1)/8
        def Q(z,w): return z*z+w*w-2-2*u*H(z,w)
        assert Q(F(0),F(0))<0
        qz=-2*u*(t*t*c[1]/4-t*c[2]/4+c[3]/8)
        qw=-2*u*(-t*t*c[1]/4-t*c[2]/4-c[3]/8)
        hx,hy=-qz/(2*lam),-qw/2
        assert abs(hx)<F(1,4) and abs(hy)<F(1,4)
        for x,y in zip(X,Y):
            s=t*x; d=1+s*s
            Z=(1+2*s-s*s)/d; W=(1-2*s-s*s)/d+u*t**3*y
            assert Z>F(1,2) and W>F(1,2)
            q=Q(Z,W)
            assert q*(y-val(p,x))>0
            counts["signs"]+=1
        counts["columns"]+=1
        counts["exact_ratio_locks"]+=1
        counts["anchors"]+=1
        counts["quadrants"]+=1
counts=dict(dense_banks=0,geometric_banks=0,signs=0,columns=0,exact_ratio_locks=0,anchors=0,quadrants=0,lacunary_triples=0)
for b in (F(1,4),F(1),F(9,4),F(7)):
  for ell in (F(1,8),F(1,10**7),F(1,10**30)):
    for _ in range(4):
        X,Y,P=table("dense")
        N=2*M**9*1000
        if ell>b/2: ell=b/2
        lo=b-ell/2
        step=ell/N; eta=step/2
        v=min(ell/(8*M),b/F(400*M**3))
        assert eta<=v/F(16*M**4)
        targets=[]; C=[]
        for p in P:
            raw=b+v*p[3]
            j=round((raw-lo)/step); assert 0<=j<=N
            tau=lo+step*j
            assert abs(tau-raw)<=eta
            targets.append(tau); C.append(p[:3]+[(tau-b)/v])
        patch(X,Y,P,C,b,v,targets)
        counts["dense_banks"]+=1
for base in (F(2),F(3),F(7,2),F(5)):
  for r0 in (F(3,4),F(1),F(5,3)):
    for d in (F(1,3),F(-1,5)):
      for N in (75,120):
        b=1/r0**2; slope=-2*d/r0**3
        X,Y,P=table("geometric",base,-1 if slope<0 else 1)
        v=abs(slope)*base**(-N)
        targets=[]; C=[]
        for p in P:
            if p[3]==0: k=N+55
            else:
                e=next(e for e in range(-2,3) if abs(p[3])==base**e)
                k=N-e
            r=r0+d*base**(-k)
            tau=1/r**2
            targets.append(tau); C.append(p[:3]+[(tau-b)/v])
        patch(X,Y,P,C,b,v,targets)
        counts["geometric_banks"]+=1
# Finite arithmetic controls of the gap-ratio obstruction in the sparsest sequence.
S=[F(1,2**(2**j)) for j in range(1,11)]+[F(0)]
for j in range(1,9):
  for k in range(j+1,10):
    for l in range(k+1,11):
      a,b,c=S[j-1],S[k-1],S[l-1]
      assert (a-b)/(b-c)>=F(2**(2**j)-1)
      counts["lacunary_triples"]+=1
print("exact prescribed-palette tangent MATCH")
for k,v in counts.items(): print(k,v)
