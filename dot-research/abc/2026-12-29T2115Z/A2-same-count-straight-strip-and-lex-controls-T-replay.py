#!/usr/bin/env python3
from pathlib import Path
import json
DATA=json.loads(Path(__file__).with_name("A2-same-count-straight-strip-and-lex-controls-T-data.json").read_text())

from fractions import Fraction as F
from collections import Counter
import json,math
Y={-200,-100,65,100,200}
src=[(0,-200),(0,-100),(0,100),(0,200),(50,65)]
def stock(xmin,xmax,ymin,ymax):
    return [(x,y)for x in range(xmin//100*100,(xmax//100+2)*100,100)for y in range(ymin//100*100,(ymax//100+2)*100,100)if y!=0 and xmin<=x<=xmax and ymin<=y<=ymax]+[(x+50,65)for x in range(xmin//100*100,(xmax//100+2)*100,100)if xmin<=x+50<=xmax and ymin<=65<=ymax]
def sq(p,q):return(p[0]-q[0])**2+(p[1]-q[1])**2
def key(p,q,mode):
    dx=p[0]-q[0];dy=p[1]-q[1]
    return dx*dx+dy*dy,-(dx if mode[0]=="h"else dy)**2,dx*dy*(1 if mode[1]=="+"else -1)
def orbit(p,q):
    pp=(p[0]%100,p[1]);qq=(q[0]%100,q[1]);k=(q[0]-qq[0]-p[0]+pp[0])//100
    return min((pp,qq,k),(qq,pp,-k))
def reflect(rec):
    r=dict(rec);r["mode"]=rec["mode"][0]+"-";S=[]
    for s,t,w in rec["support"]:
        x=(-s[0])%100;shift=x+s[0]
        S.append(((x,s[1]),(-t[0]+shift,t[1]),w))
    r["support"]=S
    return r
def check(rec):
    mode=rec["mode"];p=F(rec["p"])
    H=Counter();source=Counter();maxspan=0;n=0
    for s,t,w in rec["support"]:
        s,t=tuple(s),tuple(t);w=F(w);assert s in src and s!=t and w>0
        d=sq(s,t);r=math.isqrt(d);K=key(s,t,mode)
        assert t in stock(t[0],t[0],t[1],t[1])
        candidates=[u for u in stock(t[0]-r,t[0]+r,t[1]-r,t[1]+r)if u!=s and key(u,t,mode)<=K]
        assert candidates
        for u in candidates:
            H[orbit(s,u)]+=w;maxspan=max(maxspan,max(abs(u[i]-s[i])for i in (0,1)));n+=1
        source[s]+=w
    expected=[F(2),F(3,2)+p,F(2),F(3,2),2-p]
    assert [source[s]for s in src]==expected and sum(source.values())==9
    for e,w in H.items():assert w<=(1 if all(v[1]in Y for v in e[:2])else F(1,2))
    return{"mode":mode,"p":str(p),"supportRows":len(rec["support"]),"candidateOccurrences":n,"chargedOrbits":len(H),"maxspan":maxspan}
out=[check(x)for x in DATA]+[check(reflect(x))for x in DATA if x["mode"][1]=="+"]
print(json.dumps({"cases":out,"totals":{k:sum(r[k]for r in out)for k in ("supportRows","candidateOccurrences","chargedOrbits")}}))
