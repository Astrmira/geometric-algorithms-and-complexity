from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import json
E=list(combinations(range(8),2));T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));Q=list(combinations(range(8),4));sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]

def traces(P,rho):
 # Independent physical center parameterization. n is Q-orthogonal to chord d,
 # so c=(a+b)/2+t*n gives exact equal power for a,b.
 B0={};checks=0;slacks=[]
 for i,j in E:
    a,b=P[i],P[j];d=sub(b,a);n=(-rho*d[1],d[0]);m=tuple((x+y)/2 for x,y in zip(a,b));qm=lambda u,v:u[0]*v[0]+rho*u[1]*v[1];assert qm(d,n)==0 and n!=(0,0)
    lower=[];upper=[]
    for k,p in enumerate(P):
       if k in (i,j):continue
       h=2*qm(sub(p,a),n);g=qm(sub(p,a),sub(p,b));assert h!=0
       (upper if h>0 else lower).append(g/h)
    lo=max(lower,default=None);hi=min(upper,default=None)
    if lo is not None and hi is not None and lo>=hi:continue
    t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0);center=(m[0]+t*n[0],m[1]+t*n[1]);power=lambda p:qm(sub(p,center),sub(p,center));R=power(a);assert R==power(b)>0
    ds=[power(p)-R for k,p in enumerate(P) if k not in(i,j)];assert all(x>0 for x in ds);checks+=len(ds);slacks.extend(ds)
    # A rational radius-square expansion gives strict interior for exactly the chosen pair.
    R0=R+min(ds)/2;assert all((power(p)<R0)==(k in(i,j)) for k,p in enumerate(P));B0[i,j]=(center,R0)
 return B0,checks,min(slacks)

stocks=[json.loads("{\"P\":[[\"0\",\"1\"],[\"1911143987377/10000000000000\",\"26967735503361/50000000000000\"],[\"24482617980861/100000000000000\",\"2074729554627/4000000000000\"],[\"6976425871843/25000000000000\",\"52953536836099/100000000000000\"],[\"1291844813873/2500000000000\",\"33639533321841/100000000000000\"],[\"26730621042333/100000000000000\",\"0\"],[\"1069224841714430759191/4000000000000000000000\",\"49999303644911/50000000000000000000000\"],[\"1\",\"52291125024513/100000000000000\"]],\"rho_low\":\"17137684015352242588302410966073516464024524764073287851703/2242292975610523624534315231456699361680067199197325775000000\",\"rho_high\":\"108401090407040336603114797023260464367063217825781997252654693075151/6859494954579178731973014960582552801271914833210348308355897600000\",\"epsilon\":\"1/1000000000\",\"orientation_code\":\"35958396347744383\",\"outsider_checks\":216,\"claimed_upper\":\"45.471666139\",\"class\":3}")];S=0;allchecks=0
for r in stocks:
 P=[tuple(map(F,p)) for p in r['P']];lo,hi=F(r['rho_low']),F(r['rho_high']);B=F(r['claimed_upper']);assert 0<lo<hi and hi/lo<B*B
 code=0
 for k,(a,b,c) in enumerate(T):
    z=cr(sub(P[b],P[a]),sub(P[c],P[a]));assert z;code|=int(z>0)<<k
 assert code==int(r['orientation_code']);Z0,c0,m0=traces(P,lo);Z1,c1,m1=traces(P,hi);assert len(set(Z0)|set(Z1))==28
 # Independent literal crossing-product thresholds from rational segment intersections.
 switches=[];colors={}
 for e,f in combinations(E,2):
    if set(e)&set(f):continue
    a,b=(P[i] for i in e);c,d=(P[i] for i in f);u,v=sub(b,a),sub(d,c);D=cr(u,v)
    if not D:continue
    t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D
    if not (0<t<1 and 0<s<1):continue
    A=t*(1-t)*u[0]**2;B0=t*(1-t)*u[1]**2;C0=s*(1-s)*v[0]**2;H=s*(1-s)*v[1]**2
    assert (A-C0)*(B0-H)<0;z=(C0-A)/(B0-H);assert lo<z<hi;switches.append(z);e,f=(e,f) if A<C0 else (f,e)
    assert e in Z0 and e not in Z1 and f in Z1 and f not in Z0
    for a,b in [(e,0),(f,1)]:assert colors.get(a,b)==b;colors[a]=b
 assert switches
 print('class',r['class'],'exact orientation',code,'crossing thresholds',len(switches),'physical endpoints',len(Z0),len(Z1),'all 28 covered','strict radius powers',c0+c1,'rational squared contrast <',r['claimed_upper'],'squared PASS')
 S+=len(switches);allchecks+=c0+c1
print('TOTAL actual stocks',len(stocks),'orientation determinants',len(stocks)*56,'crossings',S,'strict physical outsider checks',allchecks,'all radius expansions PASS')

# The expanded class-3 orientation is the prior fixed standard representative after this exact relabel.
W=3588788773021710;P=(7,6,3,5,2,0,1,4);TN={t:i for i,t in enumerate(T)}
def par(t):return sum(a>b for a,b in combinations(t,2))%2
cc=sum((((W>>TN[tuple(sorted(P[i] for i in t))])&1)^par(tuple(P[i] for i in t)))<<k for k,t in enumerate(T))
assert cc==int(stocks[0]['orientation_code'])
print('exact class-3 relabel PASS')
