import json
from fractions import Fraction as F
from itertools import product
from pathlib import Path

J=json.loads(Path("cert.json").read_text())
def v(x): return tuple(map(F,x))
def dot(x,y): return sum(a*b for a,b in zip(x,y))
def sub(x,y): return tuple(a-b for a,b in zip(x,y))
def scale(a,v): return tuple(a*x for x in v)
def norm2(x): return dot(x,x)
S=[v(x) for x in J["sphere"]]; P=[v(x) for x in J["physical"]]; pole=v(J["pole"])
assert len(S)==len(P)==21 and len(set(S))==len(set(P))==21
assert len(pole)==4 and all(len(x)==4 and norm2(x)==1 for x in S) and norm2(pole)==1 and pole not in S
assert all(len(x)==3 for x in P)
north=(F(0),F(0),F(0),F(1)); u=sub(pole,north); u2=norm2(u)
def H(x): return x if not u2 else sub(x,scale(2*dot(u,x)/u2,u))
assert H(pole)==north
for s,p in zip(S,P):
    q=H(s)
    assert norm2(q)==1 and q[3]<1
    assert tuple(x/(1-q[3]) for x in q[:3])==p
cap={(a["i"],a["j"]):a for a in J["caps"]}
bal={(a["i"],a["j"]):a for a in J["balls"]}
pairs=set(product(range(7),repeat=2))
assert len(J["caps"])==len(J["balls"])==49 and set(cap)==set(bal)==pairs
minc=minp=minb=minr=None
sizes=[]
for i,j in sorted(pairs):
    ids={i,7+j,14+4*(i+j)%7}
    cr=cap[i,j]; br=bal[i,j]
    assert set(cr["labels"])==set(br["labels"])==ids and len(cr["labels"])==len(br["labels"])==3
    n=v(cr["n"]); h=F(cr["c"]); center=v(br["center"]); r2=F(br["radius2"])
    assert len(n)==4 and len(center)==3 and r2>0
    pole_gap=h-dot(n,pole); assert pole_gap>0
    minp=pole_gap if minp is None else min(minp,pole_gap)
    nr=H(n); A=h-nr[3]; assert A==pole_gap and A>0
    assert center==scale(1/A,nr[:3]); assert r2==norm2(center)-(h+nr[3])/A
    hits=set()
    for z,(s,p) in enumerate(zip(S,P)):
        cap_score=dot(n,s)-h
        ball_score=r2-norm2(sub(p,center))
        assert cap_score==A*ball_score/(1+norm2(p))
        assert cap_score!=0 and ball_score!=0
        assert (cap_score>0)==(ball_score>0)==(z in ids)
        if ball_score>0:hits.add(z)
        minc=abs(cap_score) if minc is None else min(minc,abs(cap_score))
        minb=abs(ball_score) if minb is None else min(minb,abs(ball_score))
    assert hits==ids; sizes.append(len(hits))
    minr=r2 if minr is None else min(minr,r2)
print(json.dumps({"distinct_sites":len(P),"rational_sphere_sites":len(S),"requests":len(pairs),"squared_distance_signs":len(pairs)*len(P),"cap_signs":len(pairs)*len(S),"pole_signs":len(pairs),"exact_identity_checks":len(pairs)*len(S),"min_cap_slack":str(minc),"min_pole_slack":str(minp),"min_power_slack":str(minb),"min_radius2":str(minr),"min_power_slack_float":float(minb),"all_exact":True},indent=2))
