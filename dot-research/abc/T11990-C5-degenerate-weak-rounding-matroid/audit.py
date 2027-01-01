
from fractions import Fraction as F
from itertools import product
import json,sys,gzip,base64,hashlib,sympy as sp
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def n2(x):return sum(t*t for t in x)
def check(z):
    P=[list(map(F,p)) for p in z['P']];S=z['S'];d=len(P[0]);n=len(P);rho=F(z['rho']);b=list(map(F,z['b']));c=F(z['c'])
    Q=[rho*n2(p)-dot(b,p)-c for p in P];Z=[i for i,q in enumerate(Q) if q==0];assert Z==z['Z']
    choices=[[2] if q<0 else [0] if q>0 else [0,1,2] if s>1 else [0,2] for s,q in zip(S,Q)]
    assert {(F(o['delta']),tuple(o['status'])) for o in z['cases']}==set(product([F(1,1000),F(1,10**6)],product(*choices)))
    # Independent exact weak rank and matroid capacity census.
    V=[[F(1)]+p+[n2(p)] for p in P];RR=sp.Matrix(V).rank();kappa=0;B=0;Ak=[];Ab=[]
    for mask in range(1<<n):
        rows=[v for i,v in enumerate(V) if mask>>i&1]
        if not rows or sp.Matrix(rows).rank()<d+2:
            k=mask.bit_count();w=sum(s-1 for i,s in enumerate(S) if mask>>i&1)
            if k>kappa:kappa=k;Ak=[mask]
            elif k==kappa:Ak.append(mask)
            if w>B:B=w;Ab=[mask]
            elif w==B:Ab.append(mask)
    mm=z['matroid'];assert RR==mm['rank'] and kappa==mm['kappa'] and B==mm['Bstar'] and Ak==mm['max_kappa'] and Ab==mm['max_B']
    mx=0;mb=0;ck=0
    for o in z['cases']:
        delta=F(o['delta']);status=o['status'];center=list(map(F,o['center']));R2=F(o['radius2']);assert R2>0
        vals=[];seen=set()
        for i,(p,s) in enumerate(zip(P,S)):
            m=s if status[i]==2 else s-1 if status[i]==1 else 0
            for j in range(s):
                inside=j<m
                if Q[i]:x=[v+(delta*delta*F(j+1,s+1) if a==0 else 0) for a,v in enumerate(p)]
                elif z['typ']=='radius-zero':x=[v+(delta*F(j+1,s+1) if inside else delta*(j+2))*(a==0) for a,v in enumerate(p)]
                elif rho:x=[v+delta*F(j+1,s+1)*(-1 if inside else 1)*(v-u) for v,u in zip(p,center)]
                else:x=[v+delta*F(j+1,s+1)*(1 if inside else -1)*w for v,w in zip(p,b)]
                assert tuple(x) not in seen;seen.add(tuple(x))
                pw=n2([v-u for v,u in zip(x,center)])-R2;assert pw!=0 and ((pw<0)==inside)
                vals.append(pw)
        assert min(map(abs,vals))==F(o['min_margin']);ck+=len(vals)
        mx=max(mx,sum(v==1 for v in status));mb=max(mb,sum(s-1 for s,v in zip(S,status) if v==1))
    assert mx==z['maxmixed'] and mb==z['max_partial_mass'] and ck==z['power_checks']
    if z['macro_forbidden']:
        f=z['macro_forbidden'];C=f['C'];H=sum(k*n2(p) for k,p in zip(C,P))
        assert sum(C)==0 and all(sum(k*p[j] for k,p in zip(C,P))==0 for j in range(d)) and H==F(f['H'])
        assert all(i in Z and ((k*(-1 if f['pure_status'][i]==2 else 1)<0) if H>=0 else (k*(-1 if f['pure_status'][i]==2 else 1)>0)) for i,k in enumerate(C) if k)
        assert any(o['status']==f['pure_status'] for o in z['cases'])
    return dict(id=z['id'],configs=len(z['cases']),power_checks=ck,kappa=kappa,Bstar=B,mixed=mx,partial=mb,forbidden=bool(z['macro_forbidden']))
if __name__=='__main__':
    z=json.load(open(sys.argv[1]));print(json.dumps(check(z),sort_keys=True,separators=(',',':')))
