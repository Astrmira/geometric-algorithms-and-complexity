from fractions import Fraction as F
from itertools import combinations
import json,sys
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def qval(Q,x):return Q[0][0]*x[0]*x[0]+2*Q[0][1]*x[0]*x[1]+Q[1][1]*x[1]*x[1]
def det(a,b):return a[0]*b[1]-a[1]*b[0]
def sub(a,b):return (a[0]-b[0],a[1]-b[1])
def check(data):
    P0=data['points'];den=data['den'];P=[tuple(F(x,den)for x in p)for p in P0]
    assert len(set(P))==len(P)
    E=data['pairs'];assert len(set(k for e in E for k in e))==2*len(E)
    assert all(P0[a][1]==P0[b][1] and P0[a][0]!=P0[b][0] for a,b in E)
    assert len(set(P0[a][1] for a,b in E))==len(E)
    Qs=[[[F(v)for v in row]for row in Q]for Q in data['metrics']]
    A=data['incidence'];assert len(A)==len(Qs) and all(len(row)==len(E)for row in A)
    yes=no=outside=gapcnt=0;lo_margin=None;hi_gap=None
    for i,Q in enumerate(Qs):
        assert Q[0][1]==Q[1][0] and Q[0][0]+Q[1][1]==1 and Q[0][0]>0 and det(Q[0],Q[1])>0
        for j,(a,b) in enumerate(E):
            m=tuple((x+y)/2 for x,y in zip(P[a],P[b]));u=tuple((x-y)/2 for x,y in zip(P[a],P[b]));Q0=qval(Q,u)
            L=[];U=[];C=[]
            for k,x in enumerate(P):
                if k in (a,b):continue
                X=sub(x,m);y=det(u,X);f=qval(Q,X)-Q0;C.append((k,y,f))
                if y>0:L.append((-f/y,k))
                elif y<0:U.append((-f/y,k))
                else:assert f>0,('collinear blocked',i,j,k)
            low=max(L) if L else None;high=min(U) if U else None
            ok=low is None or high is None or low[0]<high[0]
            assert ok==bool(A[i][j]),('wrong incidence',i,j,ok)
            if ok:
                c=(low[0]+high[0])/2 if low and high else low[0]+1 if low else high[0]-1 if high else F(0)
                for k,y,f in C:
                    z=f+c*y;assert z>0;outside+=1
                    lo_margin=z if lo_margin is None else min(lo_margin,z)
                # Endpoint values vanish identically under this affine correction.
                assert qval(Q,sub(P[a],m))-Q0+c*det(u,sub(P[a],m))==0
                assert qval(Q,sub(P[b],m))-Q0+c*det(u,sub(P[b],m))==0
                yes+=1
            else:
                assert low and high and low[0]>high[0]
                g=low[0]-high[0];hi_gap=g if hi_gap is None else min(hi_gap,g)
                no+=1;gapcnt+=1
    gp=0
    for a,b,c in combinations(P0,3):
        assert det(sub(b,a),sub(c,a))!=0
        gp+=1
    rho=max(F(abs(row[0][0]-row[1][1]))for row in Qs)
    # All exact matrices satisfy declared squared disk-radius bound.
    R=F(data['rho'])
    assert all((Q[0][0]-Q[1][1])**2+4*Q[0][1]**2==R**2 for Q in Qs)
    return {'name':data['name'],'vertices':len(P),'metrics':len(Qs),'requests':len(E),'ones':yes,'zeros':no,'strict_outsiders':outside,'negative_strict_gaps':gapcnt,'gp_triples':gp,'contrast':str((1+R)/(1-R)),'min_positive_margin':float(lo_margin)if lo_margin is not None else None,'min_negative_bound_gap':float(hi_gap)if hi_gap is not None else None}
import mpmath as mp, random
mp.mp.dps=80
def mpf(x):
    return mp.mpf(x.numerator)/x.denominator
def make(name,A,seed,R=F(1,1000)):
    m=len(A);n=len(A[0]);P=[];Q=[];W=[];pts=[]
    for i in range(m):
        t=F(2*i+1-m,2*m)
        x=R*(1-t*t)/(1+t*t);y=R*2*t/(1+t*t);W.append((x,y))
        Q.append([[str((1+x)/2),str(y/2)],[str(y/2),str((1-x)/2)]])
    for i,(x,y)in enumerate(W):
        b=max([F(0),-x]+[dot(W[i],W[k])for k in range(m)if k!=i])
        H=(R*R+b)/2;assert H<R*R
        D11,D22,D12=H-x,H+x,-y
        c=D12*D12/D22-D11; assert c>0 and D22>0
        uy=mp.sqrt(mpf(D22/c));ux=mpf(D12/c)/uy;pts.append((ux,uy))
    den=10**15;rng=random.Random(seed);E=[]
    for j in range(n):
        E.append([len(P),len(P)+1])
        C=[(mp.mpf(-1),mp.mpf(0)),(mp.mpf(1),mp.mpf(0))]
        for i in range(m):
            if not A[i][j]:
                x,y=pts[i];C.extend([(x,y),(-x,-y)])
        for k,(x,y) in enumerate(C):
            dy=100*(j+1) if k<2 else rng.randint(-10000,10000)
            P.append([int(mp.nint(x*den))+den*20*j+rng.randint(-10000,10000),int(mp.nint(y*den))+dy])
    return {'name':name,'points':P,'den':den,'metrics':Q,'pairs':E,'incidence':A,'rho':str(R)}
banks=[('metric-shatter-4',[[int((j>>i)&1)for j in range(16)]for i in range(4)],10),('metric-shatter-5',[[int((j>>i)&1)for j in range(32)]for i in range(5)],11),('pair-shatter-5',[[int((i>>j)&1)for j in range(5)]for i in range(32)],12)]
rnd=random.Random(42);banks.append(('irregular-7x19',[[rnd.randrange(2)for j in range(19)]for i in range(7)],13))
for name,A,seed in banks:
    stock=make(name,A,seed)
    r=check(stock)
    print('CHECK',json.dumps(r,separators=(',',':')),flush=True)
    print('STOCK',json.dumps(stock,separators=(',',':')),flush=True)
