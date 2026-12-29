from fractions import Fraction as F
from itertools import combinations
from collections import Counter
from math import lcm
import random,json
C=Counter()
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def det(a):
 a=[list(r) for r in a];n=len(a);prev=1;sg=1
 for k in range(n-1):
  i=next((i for i in range(k,n) if a[i][k]),None)
  if i is None:return 0
  if i!=k:a[k],a[i]=a[i],a[k];sg=-sg
  p=a[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=a[i][j]*p-a[i][k]*a[k][j]
    assert v%prev==0
    a[i][j]=v//prev
  for i in range(k+1,n):a[i][k]=0
  prev=p
 return sg*a[-1][-1]
def normal(A):
 return tuple((-1)**j*det([[a[k] for k in range(5) if k!=j] for a in A]) for j in range(5))

# Laurent polynomials with exact rational coefficients.
def pconst(a):return {0:F(a)} if a else {}
def padd(a,b):
 c=a.copy()
 for i,v in b.items():c[i]=c.get(i,F(0))+v
 return {i:v for i,v in c.items() if v}
def pscale(s,a):return {i:F(s)*v for i,v in a.items() if s*v}
def psub(a,b):return padd(a,pscale(-1,b))
def pmul(a,b):
 c={}
 for i,u in a.items():
  for j,v in b.items():c[i+j]=c.get(i+j,F(0))+u*v
 return {i:v for i,v in c.items() if v}
def pshift(a,k):return {i+k:v for i,v in a.items()}
def psign(a):
 if not a:return 0
 v=a[min(a)];return (v>0)-(v<0)
def pdot(a,b):
 t={}
 for x,y in zip(a,b):t=padd(t,pmul(x,y))
 return t
def cpdot(a,b):
 t={}
 for x,y in zip(a,b):t=padd(t,pscale(x,y))
 return t
def evalp(a,e):return sum((v*e**i for i,v in a.items()),F(0))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(s,a):return tuple(s*x for x in a)
def cross(a,b):return (a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
def ori(a,b,d):return (b[0]-a[0])*(d[1]-a[1])-(b[1]-a[1])*(d[0]-a[0])
def fit(P,vals,I):
 i,j,k=I;a,b,c=[P[q] for q in I];d,e=sub(b,a),sub(c,a)
 de=d[0]*e[1]-d[1]*e[0];assert de
 U=psub(vals[j],vals[i]);V=psub(vals[k],vals[i])
 sx=pscale(1/de,psub(pscale(e[1],U),pscale(d[1],V)))
 sy=pscale(1/de,psub(pscale(d[0],V),pscale(e[0],U)))
 sc=psub(psub(vals[i],pscale(a[0],sx)),pscale(a[1],sy))
 return sc,sx,sy
def aff(f,x,y):return padd(f[0],padd(pmul(f[1],x),pmul(f[2],y)))
def affc(f,p):return padd(f[0],padd(pscale(p[0],f[1]),pscale(p[1],f[2])))
def boundary(A,P):
 E=set()
 for i,j in combinations(A,2):
  D=[ori(P[i],P[j],P[d]) for d in A if d not in [i,j]]
  if all(v>=0 for v in D) or all(v<=0 for v in D):E.add((i,j))
 return E
def rootcmp(a,b):
 return psign(psub(pmul(a[0],b[1]),pmul(b[0],a[1])))*psign(a[1])*psign(b[1])
def graph(P,A,VV,labels,basis,source,mode,sg,stat):
 # source-local projected coordinates at actual sites; local labels are epsilon*y.
 p=P[source];u,v,n=basis[source];X=[];H=[];K=[]
 for poly in VV:
  rel=tuple(psub(a,pconst(b)) for a,b in zip(poly,p))
  X.append((pshift(pscale(1/dot(u,u),cpdot(u,rel)),-1),pshift(pscale(1/dot(v,v),cpdot(v,rel)),-1)))
  if mode=='sphere':
   H.append(pscale(sg,psub(pdot(poly,poly),pconst(1))))
   K.append(cpdot(n,rel))
  else:
   H.append(pscale(sg,cpdot(n,rel)));K.append(pdot(rel,rel))
 l=sorted(j for j,(i,k) in enumerate(labels) if i==source)
 hh=[H[j] for j in l];kk=[K[j] for j in l]
 for a,j in enumerate(l):
  assert X[j]==(pconst(A[a][0]),pconst(A[a][1]))
 memo={}
 def rec(S,depth):
  S=tuple(sorted(S));stat['depth']=max(stat['depth'],depth)
  if len(S)<=3:return boundary(S,A)
  if S in memo:return memo[S]
  E=boundary(S,A);I=next((I for I in combinations(S,3) if ori(*(A[j] for j in I))),None)
  if I is None:memo[S]=E;return E
  hfit=fit(A,hh,I);kfit=fit(A,kk,I)
  rh=[psub(hh[j],affc(hfit,A[j])) for j in S];rk=[psub(kk[j],affc(kfit,A[j])) for j in S]
  roots=[]
  for j,(i,a) in enumerate(labels):
   if i==source:continue
   f0=psub(H[j],aff(hfit,*X[j]));f1=psub(K[j],aff(kfit,*X[j]))
   assert min(f1)==0 and psign(f1)==(-1 if mode=='sphere' else 1)
   roots.append((pscale(-1,f0),f1))
  T=roots[0]
  for q in roots[1:]:
   cmp=rootcmp(q,T)
   if (mode=='sphere' and cmp<0) or (mode=='plane' and cmp>0):T=q
  num,den=T
  R=[padd(pmul(a,den),pmul(b,num)) for a,b in zip(rh,rk)]
  stat['reference_endpoint_nodes']+=1
  if not any(R):
   stat['zero_residual_nodes']+=1;memo[S]=E;return E
  pow=min(min(q) for q in R if q);sgn=psign(den)
  h={j:sgn*q.get(pow,F(0)) for j,q in zip(S,R)}
  assert any(h.values()) and all(not h[i] for i in I)
  faces=set()
  hp=[pconst(h.get(j,0)) for j in range(len(A))]
  for J in combinations(S,3):
   if not ori(*(A[j] for j in J)):continue
   f=fit(A,hp,J);res={j:h[j]-evalp(affc(f,A[j]),F(1)) for j in S}
   if min(res.values())>=0:
    B=tuple(j for j in S if not res[j])
    assert len(B)<len(S);faces.add(B)
  assert faces
  stat['subdivision_faces']+=len(faces)
  for B in faces:E.update(rec(B,depth+1))
  memo[S]=E;return E
 E=rec(tuple(range(len(A))),0)
 E.update((i,j) for i,j in combinations(range(len(A)),2) if A[i]==A[j])
 # Build the genuine planar straight skeleton by inserting all direction
 # locations on every segment, then verify each clique pair's short path.
 # Coincident direction labels are represented by one skeleton location.
 locations=sorted(set(A));loc=[locations.index(a) for a in A]
 H=max(sum(ori(A[i],A[j],a)==0 for a in A) for i,j in combinations(range(len(A)),2) if A[i]!=A[j])
 skeleton=set();paths={}
 for i,j in E:
  if A[i]==A[j]:continue
  d=sub(A[j],A[i]);dl=dot(d,d)
  q=sorted((dot(sub(a,A[i]),d),k) for k,a in enumerate(locations) if ori(A[i],A[j],a)==0 and 0<=dot(sub(a,A[i]),d)<=dl)
  ids=[k for z,k in q];assert len(ids)<=H and {ids[0],ids[-1]}=={loc[i],loc[j]}
  paths[i,j]=ids
  skeleton.update(tuple(sorted((a,b))) for a,b in zip(ids,ids[1:]))
 for a,b in combinations(sorted(skeleton),2):
  if set(a)&set(b):continue
  i,j=a;k,l=b
  assert not (ori(locations[i],locations[j],locations[k])*ori(locations[i],locations[j],locations[l])<0 and ori(locations[k],locations[l],locations[i])*ori(locations[k],locations[l],locations[j])<0)
 adjacency={i:set() for i in range(len(locations))}
 for a,b in skeleton:adjacency[a].add(b);adjacency[b].add(a)
 W=[]
 for u in range(len(locations)):
  weak=set()
  for m in range(u+1):
   reach={u}
   for _ in range(H-1):reach|={k for j in reach for k in adjacency[j] if k>=m}
   if m in reach:weak.add(m)
  W.append(weak)
 for u in range(len(A)):
  charges={};same=0
  for v in range(len(A)):
   if (loc[v],v)>=(loc[u],u) or tuple(sorted((v,u))) not in E:continue
   if loc[u]==loc[v]:same+=1;continue
   m=min(paths[tuple(sorted((v,u)))]);assert m in W[loc[u]] and m<loc[u]
   charges.setdefault(m,[]).append(v)
  for m,vs in charges.items():
   assert len(vs)<=H-1 and all(ori(A[u],locations[m],A[v])==0 for v in vs)
  assert same<=H-1 and same+sum(map(len,charges.values()))<=(H-1)*(len(W[loc[u]])+1)
 stat['planar_graphs']+=1;stat['allowed_oriented_edges']+=len(E);stat['skeleton_edges']+=len(skeleton);stat['short_path_records']+=len(paths);stat['maximum_collinear_cap']=max(stat['maximum_collinear_cap'],H)

 return E
def makesite(P,A,mode,R):
 VV=[];labels=[];basis=[]
 for i,p in enumerate(P):
  n=p if mode=='sphere' else (F(0),F(0),F(1))
  u=cross(n,(F(1),F(0),F(0)))
  if not any(u):u=cross(n,(F(0),F(1),F(0)))
  v=cross(n,u);basis.append((u,v,n))
  h2=[F(R.randrange(-10,11)) for a in A]
  for a,xx in enumerate(A):
   y=add(mul(xx[0],u),mul(xx[1],v));norm=dot(y,y)
   if mode=='sphere':
    target={2:-norm,4:F(a==7),5:F(a==6),6:h2[a],7:F(R.randrange(-10,11))}
    rad={}
    for k in range(2,11):
     w=(target.get(k,F(0))-sum((rad.get(l,F(0))*rad.get(k-l,F(0)) for l in range(2,k-1)),F(0)))/2
     if w:rad[k]=w
   elif mode=='plane':
    rad={4:F(a==7),5:F(a==6),6:h2[a],7:F(R.randrange(-10,11))}
    rad={k:w for k,w in rad.items() if w}
   elif mode=='planezero':
    rad={} if i<2 else {4:F(1),6:h2[a],7:F(R.randrange(-10,11))}
    rad={k:w for k,w in rad.items() if w}
   site=tuple(padd(padd(pconst(p0),{1:y0} if y0 else {}),pscale(n0,rad)) for p0,y0,n0 in zip(p,y,n))
   VV.append(site);labels.append((i,a))
 return VV,labels,basis
def check(P,A,mode,R):
 VV,labels,basis=makesite(P,A,mode,R)
 mode2='plane' if mode=='planezero' else mode
 stat=Counter(depth=0)
 allowed=[]
 for i in range(len(P)):
  E=set()
  for s in [-1,1]:E.update(graph(P,A,VV,labels,basis,i,mode2,s,stat))
  allowed.append(E)
 for exp in [6,8,12,16,20,24]:
  e=F(1,2**exp)
  rows=[]
  for p in VV:
   q=tuple(evalp(a,e) for a in p)
   row=(F(1),)+q+(dot(q,q),);den=lcm(*(a.denominator for a in row));rows.append(tuple(int(a*den) for a in row))
  got=set();cnt=Counter();ok=True
  assert any(det([rows[j] for j in I]) for I in combinations(range(len(rows)),5))
  for I in combinations(range(len(rows)),4):
   n=normal([rows[j] for j in I])
   if not any(n):continue
   vals=[dot(n,row) for row in rows]
   if any(v<0 for v in vals) and any(v>0 for v in vals):continue
   face=tuple(j for j,v in enumerate(vals) if not v)
   if face in got:continue
   got.add(face)
   cnt['actual_facets']+=1
   if len(face)>4:cnt['actual_nonsimplex_facets']+=1
   groups=set(labels[j][0] for j in face)
   if len(groups)==1:cnt['local_facets']+=1;continue
   pairs=[(i,tuple(sorted((a,b)))) for j,k in combinations(face,2) for i,a in [labels[j]] for h,b in [labels[k]] if i==h]
   if not pairs:cnt['all_singleton_facets']+=1;continue
   cnt['cross_repeated_facets']+=1
   if len(face)==4:
    cnt['cross_repeated_pairs']+=len(pairs)
    if any(z not in allowed[i] for i,z in pairs):ok=False;break
   else:
    cnt['cross_nonsimplex_facets']+=1
    if not any(z in allowed[i] for i,z in pairs):ok=False;break
  if ok:
   cnt.update(stat);cnt['actual_sites']=len(rows);cnt['max_micro_exponent']=exp
   print(mode,json.dumps(dict(cnt),sort_keys=True),flush=True);return cnt
 raise AssertionError(mode)
R=random.Random(20261229)
A=[(F(i),F(j)) for i in [-1,0,1] for j in [-1,0,1]]
assert any(not ori(A[i],A[j],A[k]) for i,j,k in combinations(range(len(A)),3))
total=Counter();exps=[];depths=[];caps=[]
for mode,P in [('sphere',[(1,0,0),(0,1,0),(0,0,1)]),('plane',[(0,0,0),(3,0,0),(0,4,0)]),('planezero',[(0,0,0),(3,0,0),(0,4,0)])]:
 P=[tuple(map(F,p)) for p in P]
 cnt=check(P,A,mode,R);exps.append(cnt.pop('max_micro_exponent'));depths.append(cnt.pop('depth'));caps.append(cnt.pop('maximum_collinear_cap'));total.update(cnt)
P=[tuple(map(F,p)) for p in [(1,0,0),(0,1,0),(0,0,1)]]
cnt=check(P,A+[(F(0),F(0))],'sphere',R);exps.append(cnt.pop('max_micro_exponent'));depths.append(cnt.pop('depth'));caps.append(cnt.pop('maximum_collinear_cap'));total.update(cnt)
total['max_micro_exponent']=max(exps);total['depth']=max(depths);total['maximum_collinear_cap']=max(caps)
print(json.dumps(dict(total),sort_keys=True))
