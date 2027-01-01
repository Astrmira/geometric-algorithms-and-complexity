
from fractions import Fraction as F
from itertools import combinations,product
from math import comb
import json,sys,hashlib,gzip,base64
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def norm(a):return dot(a,a)
def rank(M):
    if not M:return 0
    A=[list(map(F,row)) for row in M];r=0
    for j in range(len(A[0])):
        i=next((i for i in range(r,len(A)) if A[i][j]),None)
        if i is None:continue
        A[i],A[r]=A[r],A[i]
        p=A[r][j]
        for i in range(r+1,len(A)):
            if A[i][j]:
                t=A[i][j]/p
                for k in range(j,len(A[0])):A[i][k]-=t*A[r][k]
        r+=1
        if r==len(A):break
    return r
def matroid(P,S):
    d=len(P[0]);n=len(P);V=[[F(1)]+p+[norm(p)] for p in P];r=rank(V)
    kappa=0;B=0;A=[];Bs=[]
    for mask in range(1<<n):
        R=rank([v for i,v in enumerate(V) if mask>>i&1])
        if R<d+2:
            k=mask.bit_count();b=sum(s-1 for i,s in enumerate(S) if mask>>i&1)
            if k>kappa:kappa=k;A=[mask]
            elif k==kappa:A.append(mask)
            if b>B:B=b;Bs=[mask]
            elif b==B:Bs.append(mask)
    return dict(rank=r,kappa=kappa,Bstar=B,max_kappa=A,max_B=Bs,cocircuit_weight=None if r<d+2 else sum(s-1 for s in S)-B)
def Q(x,rho,b,c):return rho*norm(x)-dot(b,x)-c
def witness(P,S,rho,b,c,typ,status,delta):
    d=len(P[0]);cur=[]
    if typ=='radius-zero':
        rho1=F(1);b1=b;c1=c+delta*delta
    elif rho==0:
        rho1=delta*delta;b1=b;c1=c
    else:rho1=rho;b1=b;c1=c
    center=[v/(2*rho1) for v in b1];R2=norm(center)+c1/rho1;assert R2>0
    for i,(p,s) in enumerate(zip(P,S)):
        si=Q(p,rho,b,c);mode=status[i]
        m=s if mode==2 else s-1 if mode==1 else 0
        if si:assert mode==(2 if si<0 else 0)
        pts=[]
        for j in range(s):
            inside=j<m
            if si!=0:
                # tiny generic one-coordinate perturbation of pure labels
                x=p.copy();x[0]+=delta*delta*F(j+1,s+1)
            elif typ=='radius-zero':
                x=p.copy();x[0]+=delta*F(j+1,s+1) if inside else delta*(j+2)
            elif rho:
                # actual sphere center: inward/outward radial displacement.
                step=delta*F(j+1,s+1)*(-1 if inside else 1)
                x=[a+step*(a-z) for a,z in zip(p,center)]
            else:
                # affine halfspace Q=-b.x-c: positive shift b enters.
                step=delta*F(j+1,s+1)*(1 if inside else -1)
                x=[a+step*z for a,z in zip(p,b)]
            assert (norm([a-z for a,z in zip(x,center)])-R2<0 if inside else norm([a-z for a,z in zip(x,center)])-R2>0)
            pts.append(x)
        cur.append(pts)
    assert len(set(tuple(x) for c0 in cur for x in c0))==sum(S)
    return cur,center,R2
def stere(u,v):return [2*u/(1+u*u+v*v),2*v/(1+u*u+v*v),(1-u*u-v*v)/(1+u*u+v*v)]
CASES=[]
CASES.append(dict(P=[[F(1),F(0)],[F(0),F(1)],[F(-1),F(0)],[F(0),F(-1)]],S=[2,3,2,4],rho=F(1),b=[F(0),F(0)],c=F(1),typ='sphere',obstruction=[1,-1,1,-1]))
CASES.append(dict(P=[list(map(F,p)) for p in [(-1,0,0),(0,0,0),(1,0,0),(0,2,1),(2,-1,1)]],S=[2,3,2,2,1],rho=F(0),b=[F(0),F(1),F(0)],c=F(0),typ='halfspace',obstruction=[1,-2,1,0,0]))
CASES.append(dict(P=[stere(F(u,3),F(v,3)) for u,v in [(1,0),(0,1),(-1,1),(2,-1),(1,2),(-2,-1)]],S=[2,2,3,2,4,2],rho=F(1),b=[F(0)]*3,c=F(1),typ='sphere',obstruction=None))
CASES.append(dict(P=[list(map(F,p)) for p in [(0,0),(2,1),(-3,2)]],S=[3,2,2],rho=F(1),b=[F(0)]*2,c=F(0),typ='radius-zero',obstruction=None))
CASES.append(dict(P=[[F(1),F(0)],[F(0),F(1)],[F(-1),F(0)],[F(0),F(-1)],[F(2),F(3)]],S=[3,4,2,5,1],rho=F(1),b=[F(0)]*2,c=F(1),typ='sphere',obstruction=[1,-1,1,-1,0]))
def go(id):
    z=CASES[id];P=z['P'];S=z['S'];rho=z['rho'];b=z['b'];c=z['c'];typ=z['typ'];C=z['obstruction']
    mm=matroid(P,S);Z=[i for i,p in enumerate(P) if Q(p,rho,b,c)==0];choices=[]
    for i,p in enumerate(P):
        s=Q(p,rho,b,c);choices.append([2] if s<0 else [0] if s>0 else [0,1,2] if S[i]>1 else [0,2])
    cases=[];maxm=0;maxB=0;count=0
    for delta in [F(1,1000),F(1,10**6)]:
        for status in product(*choices):
            clouds,center,R2=witness(P,S,rho,b,c,typ,status,delta)
            maxm=max(maxm,sum(m==1 for m in status));maxB=max(maxB,sum(s-1 for s,m in zip(S,status) if m==1));count+=sum(S)
            # Store compact witness masks and physical power margin; coordinates recovered from formula.
            vals=[norm([a-z for a,z in zip(x,center)])-R2 for cloud in clouds for x in cloud]
            cases.append(dict(delta=str(delta),status=status,center=list(map(str,center)),radius2=str(R2),min_margin=str(min(map(abs,vals)))))
    bad=None
    if C:
        assert sum(C)==0 and all(sum(k*p[j] for k,p in zip(C,P))==0 for j in range(len(P[0])))
        H=sum(k*norm(p) for k,p in zip(C,P));status=[2 if Q(p,rho,b,c)<0 else 0 for p in P]
        for i,k in enumerate(C):
            if k:assert i in Z;status[i]=2 if k*(1 if H>=0 else -1)>0 else 0
        # each k*desired residual sign opposite H, hence impossible macro strict power.
        assert all(((-1 if status[i]==2 else 1)*k<0 if H>=0 else (-1 if status[i]==2 else 1)*k>0) for i,k in enumerate(C) if k)
        assert any(tuple(status)==tuple(o['status']) for o in cases);bad=dict(C=C,H=str(H),pure_status=status)
    return dict(id=id,P=[list(map(str,p)) for p in P],S=S,rho=str(rho),b=list(map(str,b)),c=str(c),typ=typ,Z=Z,matroid=mm,maxmixed=maxm,max_partial_mass=maxB,macro_forbidden=bad,cases=cases,power_checks=count)
i=int(sys.argv[1]);z=go(i);x=(json.dumps(z,sort_keys=True,separators=(',',':'))+'\n').encode()
print(json.dumps(dict(id=i,sha=hashlib.sha256(x).hexdigest(),bytes=len(x),b64=base64.b64encode(gzip.compress(x,mtime=0)).decode(),summary=dict(P=len(z['P']),configs=len(z['cases']),B=z['max_partial_mass'],mixed=z['maxmixed'],matroid=z['matroid'],power_checks=z['power_checks'],forbidden=bool(z['macro_forbidden']))),sort_keys=True,separators=(',',':')))
