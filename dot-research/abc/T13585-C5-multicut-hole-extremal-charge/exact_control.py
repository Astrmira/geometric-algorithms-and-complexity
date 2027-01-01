import math,itertools as it,random,json
def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 if not n:return 1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=A[j][k]*a-A[j][i]*A[i][k];assert v%D==0;A[j][k]=v//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def partitions(S):
 if not S:yield ();return
 a=S[0]
 for Q in partitions(S[1:]):
  yield ((a,),)+Q
  for j in range(len(Q)):
   B=tuple(sorted((a,)+Q[j]));yield Q[:j]+(B,)+Q[j+1:]
def rows(P):
 n=len(P);d=len(P[0]);return {(i,j):tuple(2*(P[i][k]-P[j][k]) for k in range(d))+(dot(P[j],P[j])-dot(P[i],P[i]),) for i,j in it.combinations(range(n),2)}
def fullrank(A,k):
 if k==0:return True
 return any(det([[A[i][j] for j in J] for i in I]) for I in it.combinations(range(len(A)),k) for J in it.combinations(range(len(A[0])),k))
def generic(P):
 d=len(P[0]);n=len(P);R=rows(P);r=0
 for B in partitions(tuple(range(n))):
  A=[R[tuple(sorted((J[0],x)))] for J in B for x in J[1:]]
  f=len(A)
  if f<=d:assert fullrank([a[:-1] for a in A],f)
  else:assert fullrank(A,d+1)
  r+=1
 return r
def normal(A):return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(len(A)+1))
def orders(P):
 n=len(P);d=len(P[0]);D=rows(P);keys=list(D);R=list(D.values())+[(0,)*d+(1,)];ids={k:j for j,k in enumerate(keys)}
 rays=set();anchors=0
 # full-dimensional cone strict test via all oriented extremal rays in homogeneous space;
 # all R span dimension d+1 in chosen n>=d+1 banks
 assert fullrank(R,d+1)
 for I in it.combinations(R,d):
  z=normal(I)
  if any(z):
   g=math.gcd(*z);z=tuple(x//g for x in z);rays.add(z);rays.add(tuple(-x for x in z));anchors+=1
 Z=[[dot(z,r) for r in R] for z in sorted(rays)];plus=[0]*len(R);minus=[0]*len(R);mask=(1<<len(Z))-1
 for i,z in enumerate(Z):
  for j,v in enumerate(z):
   if v>0:plus[j]|=1<<i
   elif v<0:minus[j]|=1<<i
 out=[]
 for O in it.permutations(range(n)):
  # R_ij equals h_j(c)-h_i(c) with c normalized by last coord=1.
  L=[(len(R)-1,1)]+[(ids[tuple(sorted((i,j)))],1 if i<j else -1) for i,j in zip(O,O[1:])]
  possible=mask
  for j,s in L:possible&=mask^(minus[j] if s>0 else plus[j])
  if possible and all(possible&(plus[j] if s>0 else minus[j]) for j,s in L):out.append(O)
 return out,anchors,len(rays)
def stirling(n):
 A=[[0]*(n+1) for _ in range(n+1)];B=[[0]*(n+1) for _ in range(n+1)];A[0][0]=B[0][0]=1
 for i in range(1,n+1):
  for k in range(1,i+1):
   A[i][k]=A[i-1][k-1]+(i-1)*A[i-1][k];B[i][k]=B[i-1][k-1]+k*B[i-1][k]
 return A,B
def braid(b,d):
 if d<0:return 0
 A,B=stirling(b)
 return sum(A[b][max(0,b-d):])
def formula(d,n,L):
 A,B=stirling(max(n,L));return sum(math.comb(n,s)*math.comb(L,m)*B[s][m]*sum(A[m][max(0,s-d):m+1]) for s in range(min(n,d+L)+1) for m in range(min(L,s)+1))
def hist(x,G,L):return tuple(tuple(sum(x[j]==s for j in g) for s in range(L+1)) for g in G)
def colored_bound(G,d,L):
 n=sum(map(len,G));C=[None]*n
 for i,g in enumerate(G):
  for j in g:C[j]=i
 ans=0;by=0
 for s in range(min(n,d+L)+1):
  for S in it.combinations(range(n),s):
   for P in partitions(S):
    b=len(P)
    if b>L or s-b>d or any(len({C[i] for i in B})!=len(B) for B in P):continue
    ans+=math.comb(L,b)*braid(b,d-s+b);by+=1
 return ans,by
def direct_shatter(W,G,L):
 n=sum(map(len,G));copies=[(i,l) for l in range(1,L+1) for i in range(n)]
 C=[[j+n*(l-1) for j in g] for l in range(1,L+1) for g in G]
 W=[sum((1<<a) for a,(i,l) in enumerate(copies) if x[i]<l) for x in W]
 sh=0;checks=0
 for J in it.product(*[[-1]+g for g in C]):
  S=tuple(x for x in J if x>=0)
  if len({copies[i][0] for i in S})!=len(S):continue
  M=sum(1<<i for i in S);sh+=len({x&M for x in W})==2**len(S);checks+=1
 return sh,checks

from functools import cmp_to_key
from fractions import Fraction as Q
from collections import Counter
def local_orders(P,c):
 h=[dot(p,p)-2*dot(p,c) for p in P];blocks=[]
 for i in sorted(range(len(P)),key=lambda i:h[i]):
  if blocks and h[blocks[-1][0]]==h[i]:blocks[-1].append(i)
  else:blocks.append([i])
 return [sum(v,()) for v in it.product(*(list(it.permutations(B)) for B in blocks))]
def hist_of_order(o,A,G):
 x=[0]*len(o)
 for k,j in enumerate(o):x[j]=sum(k>=a for a in A)
 return tuple(tuple(sum(x[j]==s for j in g) for s in range(len(A)+1)) for g in G)
def actual_Euler(P,G,L):
 n=len(P);assert len(P[0])==2;gp=generic(P);R=rows(P)
 vertices=set()
 for a,b in it.combinations(R.values(),2):
  w=normal([a,b]);assert w[-1]
  vertices.add(tuple(Q(x,w[-1]) for x in w[:-1]))
 # At each vertex, neighboring strict orders from independently ordering tie blocks.
 V=[local_orders(P,c) for c in vertices];assert all(len(v) in (4,6) for v in V)
 E=[];boundary=[];dirs=[];C=set()
 for v in V:C.update(v)
 for (i,j),a in R.items():
  u=(a[1],-a[0]);Z=sorted((c for c in vertices if dot(a[:-1],c)+a[-1]==0),key=lambda c:dot(c,u));assert Z
  seg=[tuple((x+y)/2 for x,y in zip(p,q)) for p,q in zip(Z,Z[1:])]
  tails=[tuple(x-y for x,y in zip(Z[0],u)),tuple(x+y for x,y in zip(Z[-1],u))];dirs.extend([u,tuple(-x for x in u)])
  for c in seg+tails:
   O=local_orders(P,c);assert len(O)==2;E.append(O);C.update(O)
  boundary.extend([local_orders(P,c) for c in tails])
 def half(u):return 0 if u[1]>0 or u[1]==0 and u[0]>0 else 1
 def cmp(u,v):
  a,b=half(u),half(v)
  if a!=b:return -1 if a<b else 1
  k=u[0]*v[1]-u[1]*v[0];assert k!=0
  return -1 if k>0 else 1
 dirs.sort(key=cmp_to_key(cmp));arc=[]
 for u,v in zip(dirs,dirs[1:]+dirs[:1]):
  assert u[0]*v[1]-u[1]*v[0]>0
  w=tuple(a+b for a,b in zip(u,v));a=[-dot(p,w) for p in P];assert len(set(a))==n
  arc.append(tuple(sorted(range(n),key=lambda j:a[j])))
  assert arc[-1] in C
 assert len(C)==braid(n,2)
 totals=Counter();H=0;negative=0;zero=0;badcuts=[];allchi=[]
 for A in it.combinations_with_replacement(range(n+1),L):
  Csig=Counter(hist_of_order(o,A,G) for o in C);chi=Counter(Csig)
  for sign,collection in [(-1,E),(1,V),(1,boundary)]:
   for O in collection:
    for s in {hist_of_order(o,A,G) for o in O}:chi[s]+=sign
  for o in arc:chi[hist_of_order(o,A,G)]-=1
  assert set(chi)==set(Csig)
  total=sum(chi.values());H+=len(chi)
  if total<len(chi):badcuts.append({"cuts":A,"hist":len(chi),"Euler":total})
  totals.update(chi.values());allchi.append(total)
 m=list(map(len,G));e=sum(a*b for a,b in it.combinations(m,2));t=sum(a*b*c for a,b,c in it.combinations(m,3));D=math.comb(e,2)-sum(a*math.comb(n-a,2) for a in m)
 C0=math.comb(n+L,L);C1=math.comb(n+L-1,L-1);C2=math.comb(n+L-2,L-2) if L>=2 else 0
 pred=C0+(e+t)*C1+(t+D)*C2
 assert sum(allchi)==pred
 return {"d":2,"q":L+1,"P":P,"G":G,"true_orders":len(C),"vertices":len(V),"edges":len(E),"boundary_vertices":len(boundary),"cut_vectors":len(allchi),"total_hist":H,"Euler_sum":pred,"fiber_chi_hist":dict(sorted(totals.items())),"bad_cuts":badcuts,"GP_partitions":gp}

def charge(P,G,L):
 n=len(P);R=rows(P);V=set()
 for a,b in it.combinations(R.values(),2):
  w=normal([a,b]);assert w[-1];V.add(tuple(Q(x,w[-1]) for x in w[:-1]))
 V={c:local_orders(P,c) for c in V};O=set(o for W in V.values() for o in W);edges=[];out=set()
 for a in R.values():
  u=(a[1],-a[0]);Z=sorted((c for c in V if dot(a[:-1],c)+a[-1]==0),key=lambda c:dot(c,u));assert Z
  reps=[tuple((a+b)/2 for a,b in zip(c,d)) for c,d in zip(Z,Z[1:])]
  T=[tuple(x-y for x,y in zip(Z[0],u)),tuple(x+y for x,y in zip(Z[-1],u))]
  for c in T:out.update(local_orders(P,c))
  edges.extend(local_orders(P,c) for c in reps+T)
 for t in range(1,10000):
  ell=(1,t)
  if len(set(dot(c,ell) for c in V))==len(V) and all(dot((a[1],-a[0]),ell)!=0 for a in R.values()):break
 else:raise ValueError("no generic ell")
 def holes(A):
  sig={o:hist_of_order(o,A,G) for o in O};S=set(sig.values());res={}
  for s in S:
   U={o:o for o in O if sig[o]!=s}
   def root(x):
    while U[x]!=x:x=U[x]
    return x
   for a,b in edges:
    if a in U and b in U:U[root(a)]=root(b)
   C={}
   for o in U:C.setdefault(root(o),set()).add(o)
   for B in C.values():
    if B&out:continue
    Z=[c for c,W in V.items() if B.intersection(W)];assert Z;x=max(Z,key=lambda c:dot(c,ell))
    res[s,len(res)]={"sig":s,"orders":B,"max":x}
  return list(res.values())
 singles={}
 for r in range(n+1):singles[r]=holes((r,))
 H1=sum(map(len,singles.values()));charges={};HL=0
 for A in it.combinations_with_replacement(range(n+1),L):
  for h in holes(A):
   # single-cut endpoint histogram = cumulative counts at selected rank
   single_sig={}
   for j,r in enumerate(A):
    s=tuple((sum(v[:j+1]),sum(v[j+1:])) for v in h["sig"])
    if r in single_sig:assert single_sig[r]==s
    single_sig[r]=s
   candidates=[]
   for r,s in single_sig.items():
    for i,g in enumerate(singles[r]):
     if g["sig"]==s and g["orders"]&h["orders"]:
      assert g["orders"]<=h["orders"]
      if g["max"]==h["max"]:candidates.append((r,i))
   assert candidates
   z=min(candidates);charges.setdefault(z,[]).append((A,h["sig"]));HL+=1
 actual_witnesses=[];cap=math.comb(n+L-1,L-1)
 for (r,i),targets in charges.items():
  h=singles[r][i];x=h["max"]
  assert len({A for A,s in targets})==len(targets)<=cap
  # exact generic upward common vector search, then preserve all strict score differences.
  for k in range(1,200):
   found=False
   for v in it.product(range(-k,k+1),repeat=2):
    if max(map(abs,v))!=k or dot(v,ell)<=0:continue
    if any(dot(a[:-1],x)+a[-1]==0 and dot(a[:-1],v)==0 for a in R.values()):continue
    eps=min([Q(1)]+[abs(dot(a[:-1],x)+a[-1])/(2*abs(dot(a[:-1],v))) for a in R.values() if dot(a[:-1],x)+a[-1]!=0 and dot(a[:-1],v)!=0])
    p=tuple(a+eps*b for a,b in zip(x,v));W=local_orders(P,p);assert len(W)==1;o=W[0]
    if all(hist_of_order(o,A,G)==s for A,s in targets):
     found=True;actual_witnesses.append({"rank":r,"endpoint_hole":i,"max":list(map(str,x)),"direction":v,"strict_center":list(map(str,p)),"charges":len(targets)});break
   if found:break
  else:raise ValueError("no witness")
 Tmixed=sum(1 for J in it.combinations(range(n),3) if len({next(i for i,g in enumerate(G) if j in g) for j in J})==2)
 assert H1<=Tmixed and HL<=cap*H1
 return {"P":P,"G":G,"L":L,"single_holes":H1,"multi_holes":HL,"capacity":cap,"mixed_triples":Tmixed,"charged_endpoint_holes":len(charges),"max_charge":max(map(len,charges.values()),default=0),"witnesses":actual_witnesses}
cases=[([[-8,-26],[-28,7],[15,6],[-24,-1],[14,18],[-24,-26]],[[0,1],[2,3],[4,5]],2),([[-8,-26],[-28,7],[15,6],[-24,-1],[14,18],[-24,-26]],[[0,1],[2,3],[4,5]],3),([[-10,11],[6,-5],[3,-12],[15,4],[-9,-8],[4,6]],[[0,1,2],[3,4],[5]],3),([[770231960,272492720],[982197334,-471136259],[-128456385,797116777],[370608913,193809524],[950809051,497043222],[567167671,-317900661]],[[0,1],[2,3],[4,5]],3)]
print(json.dumps({"banks":[charge(*a) for a in cases]},sort_keys=True))