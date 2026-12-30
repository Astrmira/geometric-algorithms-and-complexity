#!/usr/bin/env python3
from fractions import Fraction as F
import itertools,json,random,sympy as s
T=s.symbols("t");rng=random.Random(4551)
def val(q,t):return sum(c*t**k for k,c in enumerate(q))
def poly(q):return s.Poly(sum(s.Rational(v.numerator,v.denominator)*T**i for i,v in enumerate(q)),T,domain=s.QQ)
def residual(S,H,i,j,k):
 x=(S[k]-S[i])/(S[j]-S[i])
 return [H[k][d]-(1-x)*H[i][d]-x*H[j][d] for d in range(3)]
def pair_windows(S,H,i,j,digits=45):
 polys=[poly(residual(S,H,i,j,k)) for k in range(len(S)) if k not in (i,j)]
 if any(p.is_zero for p in polys):return [],[]
 R=[]
 for p in polys:
  for (a,b),m in p.intervals(eps=s.Rational(1,10**digits)):
   R.append([F(a),F(b),p])
 R.sort(key=lambda r:(r[0],r[1]))
 U=[]
 for a,b,p in R:
  if U and a<=U[-1][1]:
   c,d,q=U[-1];g=s.gcd(p,q)
   assert g.degree()>0,"unseparated unequal roots"
   # Verify a common root itself lies in both isolators.
   assert any(max(a,c,F(l))<=min(b,d,F(r)) for (l,r),m in g.intervals(eps=s.Rational(1,10**(digits+10))))
   U[-1]=[max(a,c),min(b,d),g]
  else:U.append([a,b,p])
 E=[];bounds=[(None,None)]+[(a,b) for a,b,_ in U]+[(None,None)]
 for (la,lb),(ra,rb) in zip(bounds,bounds[1:]):
  if lb is None and ra is None:w=F(0)
  elif lb is None:w=ra-1
  elif ra is None:w=lb+1
  else:
   assert lb<ra;w=(lb+ra)/2
  if all(val(residual(S,H,i,j,k),w)>0 for k in range(len(S)) if k not in (i,j)):E.append((la,lb,ra,rb))
 return E,[(a,b) for a,b,_ in U]
def choose(E,t,side):
 for la,lb,ra,rb in E:
  if side<0:
   if lb is not None and not lb<t:continue
   hi=t if ra is None else min(t,ra)
   if lb is None:return hi-1
   if lb<hi:return (lb+hi)/2
  else:
   if ra is not None and not t<ra:continue
   lo=t if lb is None else max(t,lb)
   if ra is None:return lo+1
   if lo<ra:return (lo+ra)/2
 return None
def sup(S,H,i,j,t):
 u=val(H[i],t);v=val(H[j],t);m=(v-u)/(S[j]-S[i]);c=u-m*S[i]
 assert all(val(q,t)-m*x-c>0 for k,(x,q) in enumerate(zip(S,H)) if k not in (i,j))
 return m,c
def run(name,S,H,expected,witnesses=[]):
 k=len(S);E={};R=set();check=0;windows=0
 for i,j in itertools.combinations(range(k),2):
  W,Z=pair_windows(S,H,i,j,550 if name.endswith('reciprocal') else 45);R.update(Z)
  if W:E[i,j]=W;windows+=len(W)
 assert expected is None or len(E)==expected
 convex=all((H[j][2]-H[i][2])/(S[j]-S[i])<(H[h][2]-H[j][2])/(S[h]-S[j]) for i,j,h in zip(range(k-2),range(1,k-1),range(2,k)))
 for i,j,t in witnesses:sup(S,H,i,j,t)
 # Cut representatives from all extrema of the exposure spans, plus
 # generic exact samples. Skip a cut if inside a nonexact root isolator.
 spans=sorted(set(x for W in E.values() for x in [W[0][1],W[-1][2]] if x is not None))
 cuts=set([F(i,3) for i in range(-5,6)]+[(u+v)/2 for u,v in zip(spans,spans[1:])]+[t for _,_,t in witnesses])
 if spans:cuts.update([spans[0]-1,spans[-1]+1])
 if name.startswith('strict-pair-'):cuts.add(F(1)) # Q_k=1, exact sharp fan cut
 cuts=sorted(t for t in cuts if not any(a<b and a<=t<=b for a,b in R))
 maxedges=0;certificates=0;strict=0;counts=[];sharp=None
 for t in cuts:
  graph=[]
  for (i,j),W in E.items():
   a=choose(W,t,-1);b=choose(W,t,1)
   if a is None or b is None:continue
   assert a<t<b
   q=(b-t)/(b-a);m,c=sup(S,H,i,j,a);mp,cp=sup(S,H,i,j,b)
   u=q*a*a+(1-q)*b*b;ell=q*m+(1-q)*mp;const=q*c+(1-q)*cp
   vals=[p[0]+p[1]*t+p[2]*u-ell*x-const for x,p in zip(S,H)]
   assert vals[i]==vals[j]==0 and all(v>0 for h,v in enumerate(vals) if h not in (i,j))
   graph.append((i,j));strict+=k-2;certificates+=1
  assert len(graph)<=3*k-6
  if convex:
   assert len(graph)<=2*k-3
   for (i,j),(a,b) in itertools.combinations(graph,2):
    assert not(i<a<j<b or a<i<b<j)
  if name.startswith('strict-pair-') and t==1:
   assert len(graph)==2*k-3 and set(graph)==({(i,k-1) for i in range(k-1)}|{(i,i+1) for i in range(k-1)})
   sharp=len(graph)
  maxedges=max(maxedges,len(graph));counts.append(len(graph))
 return dict(name=name,k=k,exposed_pairs=len(E),exposure_windows=windows,exact_cut_tests=len(cuts),max_crosscut_edges=maxedges,convex_combination_certificates=certificates,strict_projected_power_checks=strict,pair_witnesses=len(witnesses),convex_projection=convex,sharp_fan_cut=sharp)
for k in [4,7,10,13]:
 M=16;Q=[M**(12*(k-i)) for i in range(1,k+1)]
 S=[F(i) for i in range(1,k+1)]
 H=[[x*x,-F(16*k*k,Q[i]),F(1,Q[i]**2)] for i,x in enumerate(S)]
 W=[]
 for i,j in itertools.combinations(range(k),2):
  d=(i-j)**2;r=F(d,16*k*k);W.append((i,j,Q[j]*r));W.append((i,j,Q[j]*(16*k*k-r)))
 print(json.dumps(run("strict-pair-parabola",S,H,k*(k-1)//2,W),sort_keys=True),flush=True)
 print(json.dumps(run("strict-pair-reciprocal",S,[list(reversed(q)) for q in H],k*(k-1)//2,[(i,j,1/t) for i,j,t in W]),sort_keys=True),flush=True)
for k in [7,10,13]:
 S=[F(i) for i in range(k)];H=[[F(rng.randint(-40,40)),F(rng.randint(-30,30)),F(rng.randint(-20,20))] for i in range(k)]
 print(json.dumps(run("free-quadratic-bank",S,H,None),sort_keys=True),flush=True)
