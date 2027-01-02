from itertools import combinations
from pathlib import Path
import json
P=Path('/tmp/es-physical-five-search');R=json.loads((P/'found.json').read_text())+json.loads(Path('/tmp/es-physical-six-search/derived-five.json').read_text());C=json.loads(Path('/tmp/es-physical-six-search/found.json').read_text())[0]
def table(r,N):
 I=dict(zip(combinations(range(N),3),r['signs']))
 return lambda a,b,c:I[tuple(sorted((a,b,c)))]*(-1)**((a>b)+(a>c)+(b>c))
V=table(C,12)
# test virtual interpolation along a,b irrespective of radial adjacency, using every common-vertex pair threshold comparison.
for k,r in enumerate(R):
 U=table(r,11)
 for d in range(6,11):
  for e in range(6,12):
   for f in range(e+1,12):
    A=[i for i in range(11)if i!=d];B=[i for i in range(12)if i not in(e,f)];mp=dict(zip(A,B))
    if not all(U(*t)==V(*(mp[i]for i in t))for t in combinations(A,3)):continue
    lower=[];upper=[];bad=[]
    for i,j in combinations(A,2):
     s=U(i,j,d);a=V(mp[i],mp[j],e);b=V(mp[i],mp[j],f)
     if a==b:
      if a!=s:bad.append((i,j))
     elif b==s:lower.append((mp[i],mp[j],s))
     else:upper.append((mp[i],mp[j],s))
    if bad:continue
    fail=0;dis=0;ok=0
    for i,j,s in lower:
     for a,b,t in upper:
      Q={i,j}&{a,b}
      if not Q:dis+=1;continue
      x=next(iter(Q));y=next(iter({i,j}-{x}));z=next(iter({a,b}-{x}));s0=s*(1 if i==x else -1);t0=t*(1 if a==x else-1)
      if s0*t0*V(x,y,z)*V(x,e,f)<0:ok+=1
      else:fail+=1
    print('parent',k,'old deleted',d,'new split',e,f,'lower',len(lower),lower,'upper',len(upper),upper,'order',ok,fail,dis,flush=True)
    # Threshold comparison graph among EVERY line crossing the split segment, not only required-exclusive constraints.
    W=[(i,j,V(i,j,f))for i,j in combinations(B,2)if V(i,j,e)!=V(i,j,f)]
    Adj={w:[]for w in W}
    for w,z in combinations(W,2):
     i,j,s=w;a,b,t=z;Q={i,j}&{a,b}
     if Q:
      x=next(iter(Q));y=next(iter({i,j}-{x}));u=next(iter({a,b}-{x}));s0=s*(1 if i==x else-1);t0=t*(1 if a==x else-1)
      v=s0*t0*V(x,y,u)*V(x,e,f)
     else:
      # Side of intersection z with split ab relative to w, by interpolation/extrapolation.
      def side(w,z):
       i,j,s=w;a,b,t=z
       h0=V(e,f,a);h1=V(e,f,b);g=-(V(a,b,f)) # sign of det(split direction, z direction)
       l0=V(i,j,a)*s;l1=V(i,j,b)*s
       if h0!=h1:
        return l0 if l0==l1 else 0
       # u=-h0/g; if u>0 but not inside it is >1.
       if l0==l1:return 0
       return l0 if h0==g else l1
      x=side(w,z);y=side(z,w)
      if x and y:assert x==-y
      v=x or -y
      if v:print('disjoint order via side evaluation',w,z,v,flush=True)
     if v>0:Adj[w].append(z)
     elif v<0:Adj[z].append(w)
    def path(x,y):
     Q=[x];prev={x:None}
     for w in Q:
      if w==y:
       R=[]
       while w is not None:R.append(w);w=prev[w]
       return R[::-1]
      for z in Adj[w]:
       if z not in prev:prev[z]=w;Q.append(z)
     return None
    allok=True
    for w in lower:
     for i,j,s in upper:
      z=(i,j,-s);p=path(w,z);print('threshold path',w,z,p,flush=True);allok&=bool(p)
    print('virtual segment contraction certified by crossing-line order',allok,'crossing count',len(W),flush=True)
