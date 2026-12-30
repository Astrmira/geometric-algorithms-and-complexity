#!/usr/bin/env python3
from fractions import Fraction as F
from math import lcm,ceil
from random import Random
rng=Random(20261230)
D=F(1,20);gamma=1-5*D
K=4;L=8;Q=32;N=L*Q;mask=N-1
assert N&(N-1)==0
def mm(A,B):
    return tuple(tuple(sum(A[i][h]*B[h][j] for h in range(2)) for j in range(2)) for i in range(2))
def det(A):return A[0][0]*A[1][1]-A[0][1]*A[1][0]
def inv(A):
    q=det(A);return ((A[1][1]/q,-A[0][1]/q),(-A[1][0]/q,A[0][0]/q))
def trans(A):return tuple(zip(*A))
def mul(A,v):return tuple(sum(A[i][j]*v[j] for j in range(2)) for i in range(2))
def norm(v):return sum(x*x for x in v)
def rot(t):
    c=(1-t*t)/(1+t*t);s=2*t/(1+t*t)
    assert c*c+s*s==1
    return ((c,-s),(s,c))
def shape(a,R):return mm(R,((a,F(0)),(F(0),1/a)))
def ellipse_gram(a,R):
    M=inv(shape(a,R));return mm(trans(M),M)
def offsets(a,R):
    G=ellipse_gram(a,R);h=gamma*gamma*Q*Q
    co=[G[0][0],2*G[0][1],G[1][1],h]
    den=lcm(*(x.denominator for x in co))
    A,B,C,H=map(int,(den*x for x in co))
    rad=ceil(gamma*a*Q)
    out=[]
    for dx in range(-rad,rad+1):
        for dy in range(-rad,rad+1):
            if A*dx*dx+B*dx*dy+C*dy*dy<=H:
                out.append((dx,dy))
    assert (0,0) in out
    return out
def cover(motif,offs):
    actual=bytearray(N*N)
    for px,py in motif:
        for dx,dy in offs:
            actual[((py-dy)&mask)*N+((px-dx)&mask)]=1
    return actual
bank=[]
for a in map(F,[1,'3/2',2]):
    for r in map(F,[0,'1/12','1/5','1/3','1/2',1,2]):
        R=rot(r);offs=offsets(a,R)
        assert 2*gamma*a<L
        bank.append((a,r,R,offs))
S0=set()
while len(S0)<200:S0.add((rng.randrange(N),rng.randrange(N)))
S=set(S0);missing_total=0;initial_missed=0;offsets_total=0
for a,r,R,offs in bank:
    initial=sum(x==0 for x in cover(S0,offs));initial_missed+=initial
    cov=cover(S,offs)
    missed=[(i%N,i//N) for i,v in enumerate(cov) if not v]
    # Every missing physical inner ellipse is repaired by its actual center.
    assert all(p not in S for p in missed)
    S.update(missed);missing_total+=len(missed)
    offsets_total+=len(offs)
    print('finite bank a',a,'orientation stereographic',r,'actual offsets',len(offs),
          'initial misses',initial,'new repairs',len(missed))
assert len(S)==len(S0)+missing_total and missing_total>0
for a,r,R,offs in bank:
    assert all(cover(S,offs))
print('finite bank tests',len(bank)*N*N,'offsets',offsets_total,'initial',len(S0),
      'initial misses',initial_missed,'repairs',missing_total,'final motif',len(S))

# Certified strict containment and actual recovered open-query witnesses.
trials=0;boundary=0;boundary_samples=0
for a1,r,R1,offs in bank:
    F1=shape(a1,R1)
    for j in range(40):
        m=rng.randint(-20,20)
        a=a1*(1+F(m,1000))
        if a<1 or a>2:a=a1*(1-F(m,1000))
        assert 1<=a<=2 and 1/(1+D)<=a1/a<=1+D
        dr=F(rng.randint(-50,50),10000)
        RR=rot(dr);R0=mm(R1,RR);F0=shape(a,R0);F0i=inv(F0)
        assert 2*(1-RR[0][0])<=(D/K)**2
        M=mm(F0i,F1);MTM=mm(trans(M),M)
        lam=(1+3*D)**2
        B=((lam-MTM[0][0],-MTM[0][1]),(-MTM[1][0],lam-MTM[1][1]))
        assert B[0][0]>=0 and B[1][1]>=0 and det(B)>=0
        assert (1+3*D)*(gamma+D)<1
        if j<10:
            # force centers near a period boundary
            cp=(rng.choice([0,1,N-2,N-1]),rng.choice([0,1,N-2,N-1]))
        else:cp=(rng.randrange(N),rng.randrange(N))
        hits=[(dx,dy) for dx,dy in offs if ((cp[0]+dx)&mask,(cp[1]+dy)&mask) in S]
        assert hits
        dx,dy=rng.choice(hits)
        if not (0<=cp[0]+dx<N and 0<=cp[1]+dy<N):boundary+=1
        p=(F(cp[0]+dx,Q),F(cp[1]+dy,Q));c1=tuple(F(w,Q) for w in cp)
        va=(F(rng.randint(-25,25),1000),F(rng.randint(-25,25),1000))
        assert norm(va)<=D*D/2
        dc=mul(F1,va);c=tuple(x+y for x,y in zip(c1,dc))
        assert norm(mul(inv(F1),tuple(x-y for x,y in zip(p,c1))))<=gamma*gamma
        assert norm(mul(F0i,tuple(x-y for x,y in zip(p,c))))<1
        # Also check literal boundary points of the inner ellipse independently.
        for rt in [F(i,7) for i in range(-6,7)]+[F(5),F(12),F(-9)]:
            U=rot(rt);uv=(U[0][0],U[1][0])
            pp=mul(F1,tuple(gamma*x for x in uv));pp=tuple(x+y for x,y in zip(c1,pp))
            assert norm(mul(F0i,tuple(x-y for x,y in zip(pp,c))))<1
            boundary_samples+=1
        trials+=1
assert boundary>0
print('true perturbed open hits',trials,'period-crossing lifts',boundary,
      'whole-ellipse SPD containment certificates',trials,'actual boundary point tests',boundary_samples)
# Exact elementary grid/count constants used in the analytic proof.
for d in map(F,['1/20','1/30','1/100','1/1000']):
    assert (1+d)/(1-d)<=1+3*d
    assert (1+3*d)*(1-4*d)<1
print('margin inequalities exact; no claim finite bank covers the full continuum of parameters')
