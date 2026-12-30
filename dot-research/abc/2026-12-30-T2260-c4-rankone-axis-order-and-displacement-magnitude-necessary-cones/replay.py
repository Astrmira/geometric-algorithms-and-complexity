from axis_order_cone import *
from fractions import Fraction as F
from random import Random
from math import atan2,pi
from itertools import product
W=[11259033427116627,28099140433384273,562937067976513,3588788773021710,30328992650626643,27021617719842801,30394929302078209]
V=[25,13,18,22,7,22,7];B=[1,0,1,1,1,0,1]
EXPECTED=[(12,10,119,119,458),(10,12,119,119,552),(10,12,119,119,522),(10,12,119,119,519),(15,15,221,221,688),(13,14,180,180,585),(14,13,180,180,585)]
R=Random(2951)
def sub(a,b):return a[0]-b[0],a[1]-b[1]
def dot(a,b):return a[0]*b[0]+a[1]*b[1]
def cr(a,b):return a[0]*b[1]-a[1]*b[0]
def sign(x):assert x;return 1 if x>0 else -1
def codeof(P):return sum((cr(sub(P[b],P[a]),sub(P[c],P[a]))>0)<<k for k,(a,b,c) in enumerate(T))
def det4(P,w,zz):
    a,b,c,d=w;U,V,W=(sub(P[i],P[d]) for i in (a,b,c));x,y,z=(zz[i]-zz[d] for i in (a,b,c))
    return cr(U,V)*z+cr(V,W)*x+cr(W,U)*y
def dd(P,t,X,Y):
    if len(t)==1:return F(P[t[0]][Y])
    return (dd(P,t[1:],X,Y)-dd(P,t[:-1],X,Y))/F(P[t[-1]][X]-P[t[0]][X])
def angle_cmp(u,v):
    z=cr(v,u)
    if z:return sign(z)
    if u[0]==v[0]==0:return (u[1]>0)-(v[1]>0)
    assert dot(u,v)>0
    return 0
def lessrow(directions,row):
    i,j,a=row;u,v=directions[i],directions[j];c=angle_cmp(u,v)
    if a==0:return c<0
    if a==1:return c<=0 or dot(u,v)>0
    if a==-1:return c<0 and dot(u,v)<0
    if a==2:return not(u[0]==v[0]==0 and u[1]>0>v[1])
    if a==-2:return False
    return a>2
# Actual arbitrary stocks and axis choices: compare all divided differences directly.
ddchecks=0;casechecks=0;axisbanks=0
for it in range(100):
    P=[(R.randrange(-10000,10001),R.randrange(-10000,10001)) for _ in range(8)]
    if len({p[0] for p in P})<8 or len({p[1] for p in P})<8:continue
    if any(not cr(sub(P[b],P[a]),sub(P[c],P[a])) for a,b,c in T):continue
    if any(not det4(P,q,[p[o]**2 for p in P]) for q in Q for o in (0,1)):continue
    code=codeof(P)
    for o in (0,1):
        P0=tuple(sorted(range(8),key=lambda i:P[i][o]));D={q:sign(det4(P,q,[p[o]**2 for p in P])) for q in Q};assert signed_monotone(code,D,P0)
        for k in (4,5):
          for w in combinations(P0,k):
            s=dd(P,w,o,1-o)
            if k==4:assert sign(s)==((-1)**o)*D[tuple(sorted(w))]*parity(w)
            for p,q in combinations(tuple(combinations(w,k-1)),2):
                assert dd(P,q,o,1-o)-dd(P,p,o,1-o)==s*(sum(P[i][o] for i in set(q)-set(p))-sum(P[i][o] for i in set(p)-set(q)));ddchecks+=1
    a,b=R.choice(E);v=sub(P[b],P[a]);u=(v[1],-v[0]);Z=sorted(range(8),key=lambda k:(dot(P[k],u),dot(P[k],v)));Q0=[(dot(P[k],u),dot(P[k],v)) for k in Z]
    if any(Q0[j][0]==Q0[i][0] for i,j in E if set((Z[i],Z[j]))!=set((a,b))):continue
    axis=(R.randrange(1,100),R.randrange(-100,101));ax2=(-axis[1],axis[0]);
    if axis[1]==0 or len({dot(q,axis) for q in Q0})<8 or len({dot(q,ax2) for q in Q0})<8:continue
    X=tuple(sorted(range(8),key=lambda i:dot(Q0[i],axis)));Y=tuple(sorted(range(8),key=lambda i:dot(Q0[i],ax2)));h=int(axis[1]>0);Dr=[sub(Q0[j],Q0[i]) for i,j in E]+[(0,-1)]
    rr=case_rows(X,Y,h);assert all(lessrow(Dr,z) for z in rr),(axis,Q0,X,Y,h)
    casechecks+=len(rr);axisbanks+=1
print('actual arbitrary exact divided difference identities',ddchecks,'actual perpendicular-axis banks',axisbanks,'strict row signs',casechecks,'PASS',flush=True)
# Old exact complete K8 witness. Rotate into the pinned chart; check physical signs independently.
P=[[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]]
actual=0
for i,j in E:
    d=sub(P[j],P[i]);u=(d[1],-d[0]);v=d
    for flip,tie in product((-1,1),repeat=2):
        Z=sorted(range(8),key=lambda k:(flip*dot(P[k],u),tie*flip*dot(P[k],v)));P1=[P[k] for k in Z];Q0=[(flip*dot(p,u),flip*dot(p,v)) for p in P1];w=codeof(Q0);e=EN[tuple(sorted((Z.index(i),Z.index(j))))];b=int(Q0[E[e][1]][1]>Q0[E[e][0]][1])
        if w not in W or (e,b)!=(V[W.index(w)],B[W.index(w)]):continue
        dx,dy,col=determinants(w);actualD=[{q:sign(det4(Q0,q,[p[o]**2 for p in P1])) for q in Q} for o in (0,1)]
        if actualD[0]==dx:assert actualD[1]==dy;axi=(flip*u[0],flip*v[0]);axj=(flip*u[1],flip*v[1])
        else:assert actualD[1]==dx and actualD[0]==dy;axi=(flip*u[1],flip*v[1]);axj=(-flip*u[0],-flip*v[0])
        if axi[0]<0:axi=tuple(-x for x in axi);axj=tuple(-x for x in axj)
        assert axi[0]>0 and axi[1]!=0 and axj==(-axi[1],axi[0]);X=tuple(sorted(range(8),key=lambda k:dot(Q0[k],axi)));Y=tuple(sorted(range(8),key=lambda k:dot(Q0[k],axj)));h=int(axi[1]>0)
        aX,aY=(X,Y) if X[0]<X[-1] else (X[::-1],Y[::-1]);assert (aX,aY) in order_pairs(w)
        Dr=[sub(Q0[j],Q0[i]) for i,j in E]+[(0,-1)];assert all(lessrow(Dr,z) for z in case_rows(X,Y,h))
        rr=[r for r in cases(w,e,b)[0] if all(lessrow(Dr,z) for z in r)];assert rr
        theta=[atan2(p[0],-p[1])/pi for p in Dr[:-1]];theta[e]=float(b);assert choose(w,e,b,theta) is None
        print('real complete K8 stock chart',W.index(w),'axis order',X,Y,'half',h,'strict retained cases',len(rr),'exact determinant signs',2*len(Q),'PASS',flush=True);actual+=1
assert actual>=1
# Artificial, direction-order-compatible rational angle controls.
counts=[0,0,0];maxpick=0
for cl,(w,e,b,z0) in enumerate(zip(W,V,B,EXPECTED)):
    R0,raw,sk=cases(w,e,b);rr,_,_=rowbank(w,e,b);z=(len(axis_orders(w,0)),len(axis_orders(w,1)),len(order_pairs(w)),len(R0),len(rr));assert z==z0,(cl,z,z0)
    A=direction_poset(w);pred=[{i for i,B0 in enumerate(A) if j in B0} for j in range(C)];local=[0,0,0];mp=0
    for trial in range(80):
        P0=[];remaining=set(range(C))
        while remaining:
            avail=sorted(j for j in remaining if not pred[j]&remaining);assert avail
            j=R.choice(avail);P0.append(j);remaining.remove(j)
        assert P0[0 if b==0 else -1]==e
        pos=[0]*C
        for k,j in enumerate(P0):pos[j]=k
        p=1+R.randrange(1,10);theta=tuple(F(pos[i],C-1)**p if trial%2 else 1-(1-F(pos[i],C-1))**p for i in range(C));A0=theta+(F(0),)
        feasible=any(all(A0[i]-A0[j]<=F(a,2) for i,j,a in r) for r in R0)
        S=choose(w,e,b,[float(t) for t in theta]);local[0]+=1
        if feasible:assert S is None;local[1]+=1
        elif S is not None:
            _,S0=S;SS=verify_cover(w,e,b,S0);assert all(A0[i]-A0[j]>F(a,2) for i,j,a in SS)
            assert all(any(z in r for z in SS) for r in R0);local[2]+=1;mp=max(mp,len(SS))
    counts=[a+b for a,b in zip(counts,local)];maxpick=max(maxpick,mp)
    print('class',cl,'expected summary',z,'raw cases',raw,'strict impossible',sk,'artificial banks feasible/excluded',local,'max selected rows',mp,'PASS',flush=True)
assert counts[2]>0
print('TOTAL artificial banks / weakly allowed / exactly excluded',counts,'max selected rows',maxpick,'PASS')
