#!/usr/bin/env python3
"""Certificate-only standard-library exact check, no numerical optimization."""
from fractions import Fraction as Q
from pathlib import Path
from itertools import product
import json,sys
def D(a,b):return sum(x*y for x,y in zip(a,b))
def S(a,b):return tuple(x-y for x,y in zip(a,b))
def M(t,a):return tuple(t*x for x in a)
def vec(a,n):
    assert len(a)==n
    return tuple(Q(x)for x in a)
def check(data):
    P=[vec(p,4)for p in data["sphere"]]
    pole=vec(data["pole"],4)
    X=[vec(x,3)for x in data["physical"]]
    assert len(P)==len(X)==21 and len(set(P+[pole]))==22 and len(set(X))==21
    assert all(D(p,p)==1 for p in P+[pole])
    E=(Q(0),Q(0),Q(0),Q(1));axis=S(pole,E);vv=D(axis,axis);assert vv>0
    def H(x):return S(x,M(2*D(x,axis)/vv,axis))
    assert H(pole)==E
    for p,x in zip(P,X):
        u=H(p);assert D(u,u)==1 and u[3]<1
        assert tuple(t/(1-u[3])for t in u[:3])==x
        a=D(x,x);y=tuple(2*t/(1+a)for t in x)+((a-1)/(a+1),)
        assert H(y)==p
    cap={ (r["i"],r["j"]):r for r in data["caps"]}
    ball={ (r["i"],r["j"]):r for r in data["balls"]}
    K=set(product(range(7),repeat=2))
    assert len(data["caps"])==len(data["balls"])==49 and set(cap)==set(ball)==K
    signs=pc=pwneg=pwpos=0;minc=minp=minw=minr=None
    for i,j in sorted(K):
        cr,br=cap[i,j],ball[i,j];I={i,7+j,14+4*(i+j)%7}
        assert sorted(I)==cr["labels"]==br["labels"]
        n,c=vec(cr["n"],4),Q(cr["c"]);a=c-D(n,pole)
        assert a>0;pc+=1;minp=a if minp is None else min(minp,a)
        N=H(n);assert a==c-N[3]
        center=vec(br["center"],3);r2=Q(br["radius2"])
        assert center==tuple(t/a for t in N[:3])
        assert r2==D(center,center)-(c+N[3])/a and r2>0
        minr=r2 if minr is None else min(minr,r2)
        for t,(p,x)in enumerate(zip(P,X)):
            v=D(n,p)-c
            assert v>0 if t in I else v<0
            signs+=1;minc=abs(v)if minc is None else min(minc,abs(v))
            y=S(x,center);w=D(y,y)-r2
            assert w<0 if t in I else w>0
            assert w==-(1+D(x,x))*v/a
            pwneg+=int(w<0);pwpos+=int(w>0)
            minw=abs(w)if minw is None else min(minw,abs(w))
    assert signs==1029 and pc==49 and pwneg==147 and pwpos==882
    return {"sites":len(X),"sphere_sites_plus_pole":len(P)+1,"balls":len(ball),"cap_signs":signs,
            "pole_signs":pc,"negative_powers":pwneg,"positive_powers":pwpos,"exact_conversion_identities":signs,
            "min_cap_slack":str(minc),"min_pole_slack":str(minp),"min_power_slack":str(minw),"min_radius2":str(minr)}
if __name__=="__main__":
    dat=json.loads(Path(sys.argv[1]if len(sys.argv)>1 else Path(__file__).with_name("cert.json")).read_text())
    print(json.dumps(check(dat),indent=2,sort_keys=True))
