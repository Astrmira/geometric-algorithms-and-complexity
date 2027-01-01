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


def parent_vectors(m,seed):
 rng=random.Random(seed);k=len(m);ts=[Q(-2),Q(-1,3),Q(1,5),Q(4,3),Q(5,2),Q(17,4)][:k]
 B=[((1-t*t)/(1+t*t),2*t/(1+t*t)) for t in ts]
 de=Q(1,10**55);ee=Q(1,10**150);amp=1000
 p=[tuple(x+de*rng.randint(-999,999) for x in b) for b in B]
 V=[tuple(amp**i*x+amp**(2*k+k-1-i)*y for x,y in zip(b,(-b[1],b[0]))) for i,b in enumerate(B)]
 v=[[tuple((2*a-m[i]+1)*x+de*rng.randint(-999,999) for x in V[i]) for a in range(m[i])] for i in range(k)]
 return p,v,de,ee

def gap_roots(p,v):
 k=len(p);ans=[];R=rows(p)
 for i,j in it.combinations(range(k),2):
  if min(len(v[i]),len(v[j]))<2:continue
  a=R[i,j];u=(a[1],-a[0]);x0=tuple(-a[-1]*z/dot(a[:-1],a[:-1]) for z in a[:-1])
  lin=lambda h:[(-2*dot(w,u),2*dot(w,tuple(x-y for x,y in zip(p[h],x0)))) for w in v[h]]
  A,B=lin(i),lin(j);t1=[]
  for Z in (A,B):
   for a,b in it.combinations(Z,2):
    assert a[0]!=b[0];t1.append((b[1]-a[1])/(a[0]-b[0]))
  assert len(set(t1))==len(t1);t1.sort()
  C=[]
  for h in range(k):
   if h in (i,j):continue
   a=R[i,j];b=R[tuple(sorted((i,h)))];w=(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]);assert w[-1]
   c=tuple(x/w[-1] for x in w[:-1]);C.append(dot(tuple(x-y for x,y in zip(c,x0)),u)/dot(u,u))
  assert C
  def gap_all(Z,t):
   z=sorted(a*t+b for a,b in Z);return [z[y]-z[x] for x,y in it.combinations(range(len(z)),2)]
  for t in C:assert max(gap_all(A,t))<min(gap_all(B,t))
  assert min(abs(a[0]-b[0]) for a,b in it.combinations(A,2))>max(abs(a[0]-b[0]) for a,b in it.combinations(B,2))
  counts=Counter();IP=list(it.combinations(range(len(A)),2));JP=list(it.combinations(range(len(B)),2))
  cuts=[None]+t1+[None]
  for lo,hi in zip(cuts,cuts[1:]):
   x=hi-1 if lo is None else (lo+1 if hi is None else (lo+hi)/2)
   AA=sorted(A,key=lambda z:z[0]*x+z[1]);BB=sorted(B,key=lambda z:z[0]*x+z[1])
   for (a,b),(c,d) in it.product(IP,JP):
    slope=AA[b][0]-AA[a][0]-BB[d][0]+BB[c][0];const=AA[b][1]-AA[a][1]-BB[d][1]+BB[c][1]
    assert slope
    rt=-const/slope
    assert rt!=lo and rt!=hi
    if (lo is None or lo<rt) and (hi is None or rt<hi):
     assert rt<min(C) or rt>max(C)
     counts[a,b,c,d,0 if rt<min(C) else 1]+=1
  assert len(counts)==2*len(IP)*len(JP) and set(counts.values())=={1}
  ans.append({"pair":[i,j],"micro_ties":len(t1),"triple_checks":len(C),"gap_pair_comparisons":len(IP)*len(JP),"two_roots_checked":2*len(IP)*len(JP)})
 return ans

def constructed(m,seed):
 p,v,de,ee=parent_vectors(m,seed);gap=gap_roots(p,v)
 P=[tuple(x+ee*y for x,y in zip(a,b)) for a,w in zip(p,v) for b in w]
 den=math.lcm(*(x.denominator for z in P for x in z));G=[];n=0
 for u in m:G.append(tuple(range(n,n+u)));n+=u
 return [tuple(int(x*den) for x in z) for z in P],G,{"seed":seed,"parent_delta":str(de),"epsilon":str(ee),"denominator":str(den),"parent_sites":[list(map(str,z)) for z in p],"micro_vectors":[[list(map(str,z)) for z in w] for w in v],"gap_root_checks":gap}
def arrangement(P):
 n=len(P);R=rows(P)
 vertices=set()
 for a,b in it.combinations(R.values(),2):
  w=normal([a,b]);assert w[-1]
  vertices.add(tuple(Q(x,w[-1]) for x in w[:-1]))
 V=[local_orders(P,c) for c in vertices];assert all(len(v) in (4,6) for v in V)
 assert len(V)==math.comb(n,3)+3*math.comb(n,4)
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
 C=sorted(C);idx={o:i for i,o in enumerate(C)};remap=lambda X:[tuple(idx[o] for o in L) for L in X]
 return C,remap(E),remap(V),remap(boundary),[idx[o] for o in arc]

def check(m):
 k=len(m);P,G,construct=constructed(m,84251+sum(i*x for i,x in enumerate(m)));n=len(P);O,E,V,B,A=arrangement(P);color={i:a for a,C in enumerate(G) for i in C};base=max(m)+1
 pre=[]
 for o in O:
  x=0;row=[]
  for i in o[:-1]:x+=base**color[i];row.append(x)
  pre.append(row)
 graded_hist=[0]*n;graded_C=[0]*n;bad=[];totalcomp=totalhist=totalchi=0
 for mask in range(1<<(n-1)):
  cut=[i for i in range(n-1) if mask>>i&1];nr=len(cut)
  h=[tuple(row[i] for i in cut) for row in pre];chi=Counter(h);par=list(range(len(O)))
  def find(i):
   while par[i]!=i:par[i]=par[par[i]];i=par[i]
   return i
  def union(i,j):
   a,b=find(i),find(j)
   if a!=b:par[a]=b
  for sign,X in [(-1,E),(1,V),(1,B)]:
   for J in X:
    S={}
    for j in J:
     u=h[j]
     if u in S:
      if X is not B:union(j,S[u])
     else:S[u]=j
    for s in S:chi[s]+=sign
  for j in A:chi[h[j]]-=1
  comp=Counter(h[i] for i in range(len(O)) if find(i)==i)
  assert set(comp)==set(chi)
  for s,v in chi.items():
   if v!=1 or comp[s]!=1:bad.append([mask,s,v,comp[s]])
  graded_hist[nr]+=len(chi);graded_C[nr]+=1;totalhist+=len(chi);totalchi+=sum(chi.values());totalcomp+=sum(comp.values())
 E0=sum(a*b for a,b in it.combinations(m,2));T0=sum(a*b*c for a,b,c in it.combinations(m,3));D0=math.comb(E0,2)-sum(a*math.comb(n-a,2) for a in m)
 C=lambda n,k:math.comb(n,k) if 0<=k<=n else 0
 qtot={}
 for L in range(1,n+4):
  h=sum(C(L+1,r+1)*v for r,v in enumerate(graded_hist))
  expected=C(n+L,L)+(E0+T0)*C(n+L-1,L-1)+(T0+D0)*C(n+L-2,L-2)
  qtot[str(L+1)]=[h,expected];assert h==expected,(k,L,h,expected,len(bad))
 assert not bad,(k,len(bad),bad[:3])
 return {"multiplicities":m,"integer_P":[list(map(str,z)) for z in P],"G":G,"construction":construct,"true_orders":len(O),"vertices":len(V),"edges":len(E),"boundary":len(B),"cut_subsets":sum(graded_C),"graded_hists":graded_hist,"totalhist":totalhist,"totalchi":totalchi,"totalcomponents":totalcomp,"all_fibers_chi1_connected":True,"qtot":qtot}


if __name__=="__main__":
 import sys
 for m in (tuple(map(int,s.split(","))) for s in sys.argv[1:]):
  print(json.dumps(check(m),sort_keys=True),flush=True)
