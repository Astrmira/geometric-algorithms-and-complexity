#!/usr/bin/env python3
"""Exact sample and constant-bound replay for physical shear-representative interpolation.
Usage: python replay.py A2-balanced-shear-interface-data.json
No numerical optimizer or floating arithmetic.
"""
import sys,json,math
from fractions import Fraction as F
from pathlib import Path
from functools import lru_cache
raw=sys.argv[1];D=json.loads(raw if raw.startswith("{")else Path(raw).read_text())
a0=3000;T=4000;Y=2000;R=1000
assert a0%100==0 and T%100==0
# Geometry margins for the actual monograph scale 60000 with centers 20000 apart.
Dmin=20000;halfTube=2000;coreMaxSupport=1300;maxCoreExteriorReach=2000
assert Dmin//2-(a0+T)>=3000
assert a0>maxCoreExteriorReach and a0>halfTube
assert Dmin-2*halfTube>850 and Dmin-2*a0>850
# All source-target radii of endpoint/intermediate banks are <224; every weak
# competitor is within 448 of its source. Thus periods more than 1000 away
# are entirely on one affine side and all relevant points stay in the tube.
maxR=max(math.isqrt((s[0]-t[0])**2+(s[1]-t[1])**2)+1 for b in D["banks"]for s,t,w in b["support"])
assert maxR<=224 and 50+2*maxR<1000 and 200+2*maxR<halfTube
assert 1250+2*maxR<2000
# Coefficient-sum upper bounds throughout t in [0,1].
# H0'' abs <=360, H1''<=192, H0'''<=780,H1'''<=408.
# no crude derivative bound needed: exhaustive finite period check
# Each component Hessian entry <=600/T; the conservative pair-error bound
# 4800 R^3/T is strictly less than half an integer tertiary gap.
# exact finite check below replaces the asymptotic Taylor estimate
def stepfield(sigma,c):
    @lru_cache(None)
    def BC(x):
        if x<=a0:return F(sigma-c),F(c*x)
        if x>=a0+T:return F(sigma),F(0)
        t=F(x-a0,T)
        H0=1-10*t**3+15*t**4-6*t**5
        H1=t-6*t**3+8*t**4-3*t**5
        D0=-30*t**2+60*t**3-30*t**4
        D1=1-18*t**2+32*t**3-15*t**4
        C=c*a0*H0+T*c*H1
        Cp=F(c*a0,T)*D0+c*D1
        return sigma-Cp,C
    @lru_cache(None)
    def U(p):
        b,c0=BC(p[0]);return b*p[1],c0
    assert BC(a0)==(F(sigma-c),F(c*a0)) and BC(a0+T)==(F(sigma),F(0))
    return U
def ptbox(x0,x1,y0,y1):
    P=[]
    for j in range((x0-50)//100-1,x1//100+3):
        for iy in range(y0//100-1,y1//100+2):
            x=100*j;y=100*iy
            if iy and x0<=x<=x1 and y0<=y<=y1:P.append((x,y))
        p=100*j+50,65
        if x0<=p[0]<=x1 and y0<=65<=y1:P.append(p)
    return P
def sq(a,b):return (a[0]-b[0])**2+(a[1]-b[1])**2
# Independent nearest-allocation check using complete local candidate boxes.
def nearest(t):
    return min(sq(t,u)for u in ptbox(t[0]-150,t[0]+150,t[1]-150,t[1]+150)if u!=t)
base=[]
for s in[(0,-200),(0,-100),(0,100),(0,200),(50,65)]:
    v=F(0)
    for u in ptbox(s[0]-150,s[0]+150,s[1]-150,s[1]+150):
        if u!=s and sq(s,u)==nearest(u):v+=F(1,2)if sq(s,u)==nearest(s)else F(1)
    base.append(v)
assert base==[F(2),F(3,2),F(2),F(3,2),F(1)]
def primary(a,b,axis):
    dx,dy=a[0]-b[0],a[1]-b[1]
    return dx*dx+dy*dy,-((dx if axis=="h"else dy)**2)
def third(a,b,U):
    dx,dy=a[0]-b[0],a[1]-b[1]
    x,y=U(a);u,v=U(b)
    return dx*(x-u)+dy*(y-v)
positions=list(range(a0-1000,a0+T+1001,100))
stats=[];tot=0;bad=[];strongbad=0
for b in D["banks"]:
    mode=b["mode"];sigma=1 if mode[1]=="+"else -1
    for c in (0,sigma):
        U=stepfield(sigma,c);checks=0;strict=0;rows=0
        for x in positions:
            for s0,t0,w in b["support"]:
                s,t=(s0[0]+x,s0[1]),(t0[0]+x,t0[1])
                p=primary(s,t,mode[0]);dy=s[1]-t[1];dx=s[0]-t[0]
                old=sigma*dx*dy;actual=third(s,t,U);r=math.isqrt(p[0])+1
                assert r<R
                rows+=1
                for u in ptbox(t[0]-r,t[0]+r,t[1]-r,t[1]+r):
                    if u==s or primary(u,t,mode[0])!=p:continue
                    q=sigma*(u[0]-t[0])*(u[1]-t[1])
                    checks+=1
                    v=third(u,t,U)-actual
                    if q>old:
                        strict+=1
                        if v<=0:
                            if len(bad)<20:bad.append({"mode":mode,"p":b["p"],"c":c,"s":s,"t":t,"u":u,"oldGap":q-old,"newGap":str(v)})
                            tot+=1
                    if q<old:
                        strict+=1
                        if v>=0:strongbad+=1
        stats.append({"mode":mode,"p":b["p"],"transverseAffineCoefficient":c,"rows":rows,"equalFirstTwo":checks,"strictThirdSigns":strict})
assert tot==0 and strongbad==0,'every strict tertiary comparison in every period preserved'
print(json.dumps({"T":T,"a0":a0,"testPeriods":len(positions),"mandatoryBase":[str(x)for x in base],"badExcluded":tot,"strongReverse":strongbad,"firstBad":bad,"stats":stats},indent=2))