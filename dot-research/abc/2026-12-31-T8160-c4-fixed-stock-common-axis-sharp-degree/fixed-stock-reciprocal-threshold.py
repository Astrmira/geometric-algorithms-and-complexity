"""Fixed physical stocks, all possible shared reciprocal metrics and all crossing local pairs. Necessary (weaker than globally consistent edge affiliations). Exact rational result, no roots or approximations. python3 -B crossing-metric-obstruction.py true-projection-stock-0.b64 true-projection-stock-1.b64"""
from fractions import Fraction as F
from itertools import combinations
import json,base64,lzma,pathlib,sys,math
if not __debug__:raise RuntimeError('use normal Python mode')
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def plus(a,b):return tuple(x+y for x,y in zip(a,b))
def minus(a,b):return tuple(x-y for x,y in zip(a,b))
def norm(v):return sum(z*z for z in v)
def dot(v,z):return sum(x*y for x,y in zip(v,z))
def rot(a):return -a[1],a[0]
def orient(a,b,c):return cross(minus(b,a),minus(c,a))
def hull(n,inds,P):
 L=[];I=sorted(inds,key=lambda j:P[j])
 for i in I:
  while len(L)>=2 and orient(P[L[-2]],P[L[-1]],P[i])<=0:L.pop()
  L.append(i)
 U=[]
 for i in I[::-1]:
  while len(U)>=2 and orient(P[U[-2]],P[U[-1]],P[i])<=0:U.pop()
  U.append(i)
 return L[:-1]+U[:-1]
def local_forms(P):
 L=[]
 for q in combinations(range(len(P)),4):
  I=hull(len(P),q,P)
  if len(I)!=4:continue
  pr=[P[i] for i in I]
  # det[1,x,y,f] = sum_i (-1)^(i+3) cof_i * f_i in 0-based coordinates.
  d=[]
  for k in range(4):
   a,b,c=pr[:k]+pr[k+1:];d.append((-1 if k%2==0 else 1)*orient(a,b,c))
  coef=lambda vals:sum(a*b for a,b in zip(d,vals))
  A=coef([x*x+y*y for x,y in pr]);B=coef([x*x-y*y for x,y in pr]);C=coef([2*x*y for x,y in pr])
  L.append((I,A,B,C))
 return L
def primitive(c):
 v=math.lcm(*(z.denominator for z in c));x,y=map(int,(c[0]*v,c[1]*v));k=math.gcd(abs(x),abs(y))
 if k==0:return None
 return (x//k,y//k) if x>0 or x==0 and y>0 else(-x//k,-y//k)
def circle_test(P):
 L=local_forms(P);S=[(B/abs(A),C/abs(A)) for I,A,B,C in L if A!=0]
 if not S:return {'classification':'unrestricted by individual crossing pairs','quads':len(L)}
 cand={primitive(x) for x in S}
 for u,v in combinations(S,2):
  cand|={primitive(rot(plus(u,v))),primitive(rot(minus(u,v)))}
 cand|={(1,0),(0,1)};cand.discard(None)
 def val(q):return min(dot(v,q)**2/norm(q) for v in S)
 bestxy=max(sorted(cand),key=val);mx=val(bestxy);ρ2=1/mx if mx else None
 act=[I for I,A,B,C in L if A and (B*bestxy[0]+C*bestxy[1])**2==A*A*norm(bestxy)*mx]
 return {'quads':len(L),'nonsymmetric_quads':len(S),'directions':len(cand),'best_direction':[str(z) for z in bestxy],'radial_min2':str(ρ2),'active':act,'excludes_all_allowed':mx==0 or ρ2>F(25,36),'excludes_all_spd':mx==0 or ρ2>=1}
def stock(d):
 h=list(map(F,d['h']));J=d['gaps'];Y=list(map(F,d['Y']));return [(sum((v for j,v in zip(J,h) if j<i),F(0)),y) for i,y in enumerate(Y)]

def line_direct(L):
 V=[(B/abs(A),C/abs(A)) for I,A,B,C in L if A]
 if not V:return []
 if any(not norm(v) for v in V):return []
 P={(F(0),F(0))}
 for v in V:
  nn=norm(v);P.update((s*v[0]/nn,s*v[1]/nn) for s in (1,-1))
 for v,w in combinations(V,2):
  z=cross(v,w)
  if not z:continue
  for s in (1,-1):
   for t in (1,-1):
    P.add(((s*w[1]-t*v[1])/z,(t*v[0]-s*w[0])/z))
 out=[]
 for p in P:
  mask=sum(1<<j for j,v in enumerate(V) if abs(dot(v,p))>=1);out.append((norm(p),p,mask))
 return out
def small(P):
 L=local_forms(P);ll=[z for z in L if z[1]];V=[(B/abs(A),C/abs(A)) for I,A,B,C in ll];T=line_direct(L);allm=(1<<len(V))-1;vs=[item for item in T if item[2]==allm];assert vs
 g=min(w[0] for w in vs);assert g==F(circle_test(P)['radial_min2'])
 masks={m for r,p,m in T if r<=1};msc=[]
 for k in range(1,len(V)+1):
  for ids in combinations(range(len(V)),k):
   mm=sum(1<<j for j in ids)
   if all((m&mm)!=mm for m in masks):
    s=min(r for r,p,m in T if m&mm==mm)
    msc.append(([ll[j][0] for j in ids],s,ids))
  if msc:break
 q,s,ids=max(msc,key=lambda el:el[1]);print('MINIMALS',len(q),len(msc),'constraints',q,'small-core-margin-squared',s,'all-squared',g,'float',float(s),float(g),'points',len(T),'unit-masks',len(masks),flush=True)
 # A simple subset-only exact proof: use only these k physical convex quadrilaterals.
 Z=[ll[j] for j in ids];K=line_direct(Z);g2=min(q for q,p,m in K if m==(1<<len(Z))-1)
 assert g2==s and g2>1
 return {'squared_full':str(g),'small_obstruction_quads':q,'small_obstruction_squared':str(s),'minimal_cardinality':len(ids),'number_of_minimal_cardinality_cores':len(msc),'check_points_all':len(T),'check_points_small':len(K),'distinct_full_unit_disk_masks':len(masks)}


def coeff_stock(P):
 return [(tuple(sorted((I[0],I[2]))),tuple(sorted((I[1],I[3]))),A,B,C) for I,A,B,C in local_forms(P)]
def opening(T,q):
 colors={};st=[]
 for e,f,A,B,C in T:
  s=B*q[0]+C*q[1]
  if not s:return None
  s=int(s>0)
  if colors.get(e,s)!=s or colors.get(f,1-s)!=1-s:return None
  colors[e]=s;colors[f]=1-s;st.append(s)
 return colors
def radial_sweep(P):
 T=coeff_stock(P)
 if not T:return {'case':'no crossings','rho2':F(0),'attained':True}
 assert all(B or C for _,_,A,B,C in T)
 br=sorted({-B/C for _,_,A,B,C in T if C})
 ranges=list(zip([None]+br,br+[None]));okay=[]
 for l,u in ranges:
  t=F(0) if l is None and u is None else u-1 if l is None else l+1 if u is None else (u+l)/2
  if opening(T,(1,t)) is not None:okay.append((l,u))
 if not okay:return {'case':'no consistent angular sector','rho2':None,'sectors':0}
 def inclose(v):
  x,y=v
  return any((l is None or u is None) if not x else ((l is None or l<=F(y,x)) and (u is None or F(y,x)<=u))for l,u in okay)
 E=[(B/abs(A),C/abs(A))for _,_,A,B,C in T if A]
 if not E:return {'case':'all cyclic','rho2':F(0),'attained':False,'sectors':len(okay)}
 C={primitive((B,C)) for B,C in E}|{primitive((-C,B)) for e,f,A,B,C in T}|{(0,1),(1,0)}
 for v,w in combinations(E,2):C.update([primitive(rot(plus(v,w))),primitive(rot(minus(v,w)))])
 C.discard(None);C=[q for q in C if inclose(q)]
 def vv(q):return min(dot(w,q)**2/norm(q) for w in E)
 q=max(sorted(C),key=vv);r2=1/vv(q)
 return {'case':'finite threshold' if r2<1 else 'no reciprocal SPD','rho2':r2,'attained':False,'sectors':len(okay),'best_direction':q}
def edge_owned(P,Q,e):
 def lift(z):x,y=z;return Q[0]*x*x+2*Q[1]*x*y+Q[2]*y*y
 j,k=e;v=minus(P[k],P[j]);s=(lift(P[k])-lift(P[j]))/norm(v);lo=hi=None
 for z,p in enumerate(P):
  if z in e:continue
  d=minus(p,P[j]);a=cross(v,d);b=lift(p)-lift(P[j])-s*dot(v,d)
  if a>0:hi=b/a if hi is None else min(hi,b/a)
  elif a<0:lo=b/a if lo is None else max(lo,b/a)
  elif b<=0:return False
 return lo is None or hi is None or lo<hi
def actual(P,u,v):
 assert u*u+v*v<1
 pair=list(combinations(range(len(P)),2));return all(edge_owned(P,(1+u,v,1-u),e) or edge_owned(P,(1-u,-v,1+u),e) for e in pair)
def color_pred(P,u,v):
 T=coeff_stock(P);assign={}
 for e,f,A,B,C in T:
  z=B*u+C*v
  if abs(z)<=abs(A):return False
  for t,s in [(e,z>0),(f,z<0)]:
   if t in assign and assign[t]!=s:return False
   assign[t]=s
 return True

def hpmins(rows):
 if not rows:return F(0)
 Z={(F(0),F(0))}
 for w,b in rows:Z.add(tuple(b*t/norm(w) for t in w))
 for (u,l),(v,k) in combinations(rows,2):
  h=cross(u,v)
  if h:Z.add(((l*v[1]-k*u[1])/h,(k*u[0]-l*v[0])/h))
 ok=[norm(z) for z in Z if all(dot(w,z)>=b for w,b in rows)]
 return min(ok) if ok else None
def independent_poly(P):
 D=coeff_stock(P);adj={}
 for e,f,*_ in D:adj.setdefault(e,[]).append(f);adj.setdefault(f,[]).append(e)
 color={};ci={};k=0
 for e in adj:
  if e in color:continue
  color[e]=1;ci[e]=k;stack=[e]
  while stack:
   i=stack.pop()
   for j in adj[i]:
    if j not in color:color[j]=-color[i];ci[j]=k;stack.append(j)
    elif color[j]==color[i]:return None
  k+=1
 if not D:return F(0)
 ans=[]
 for mask in range(1<<(k-1)):
  sg=[1]+[1 if mask&(1<<j) else -1 for j in range(k-1)]
  H=[((B*color[e]*sg[ci[e]],C*color[e]*sg[ci[e]]),abs(A))for e,f,A,B,C in D]
  # Existence of a strict interior orientation checked before minimizing the weak closure.
  if hpmins([(v,F(1)) for v,r in H]) is None:continue
  b=hpmins(H);assert b is not None;ans.append(b)
 return min(ans) if ans else None

def ctrl():
 R=__import__('random').Random(580107);P0=[]
 for n in (4,5,6,7,8):
  for j in range(18):
   P=[]
   while len(P)<n:
    p=(F(R.randint(-10,10)),F(R.randint(-10,10)))
    if p not in P and all(orient(a,b,p) for a,b in combinations(P,2)):P.append(p)
   P0.append(P)
 circ=lambda t:((1-t*t)/(1+t*t),2*t/(1+t*t))
 Ts=list(map(F,[-3,-1,0,1,3]));P5=[circ(t) for t in Ts]
 P0.extend([P5,P5[:4],[tuple(map(F,z)) for z in [(0,0),(5,0),(0,6),(1,1)]]])
 # Exact independently evaluate a variety of arbitrary fixed SPD pairs.
 tests=passed=0;cases={};delta=[]
 for P in P0:
  z=radial_sweep(P);assert z['rho2']==independent_poly(P);k=z['case'];cases[k]=cases.get(k,0)+1
  for u,v in [(F(0),F(0)),(F(1,3),F(1,2)),(F(-3,5),F(5,7)),(F(-1,11),F(17,20)),(F(1,4),F(-4,5))]:
   yy=actual(P,u,v);assert yy==color_pred(P,u,v);tests+=1;passed+=yy
   if yy:assert z['rho2']<=u*u+v*v and z['rho2'] is not None
  if z.get('rho2') is not None and coeff_stock(P):
   l0=circle_test(P);b=F(l0['radial_min2']) if 'radial_min2' in l0 else 0;assert z['rho2']>=b
   if z['rho2']>b:delta.append((P,z,b))
 print('SWEEP',len(P0),'stocks',cases,'exact direct all-edge-metric controls',tests,'positive',passed,'consistency premium',len(delta),flush=True)
 if delta:
  P,z,b=min(delta,key=lambda a:len(a[0]));print('PREMIUM',len(P),P,str(b),str(z['rho2']),flush=True)
 print('PENTAGON',radial_sweep(P5),circle_test(P5),'FOUR',radial_sweep(P5[:4]),flush=True)

if __name__=='__main__':ctrl()
