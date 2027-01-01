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


import sympy as sy
from fractions import Fraction as F

def gale(P):
 n=len(P);d=len(P[0]);A=sy.Matrix([[1]+list(p) for p in P]);assert A.rank()==d+1
 B=[]
 for x in A.T.nullspace():
  den=math.lcm(*(int(y.q) for y in x));B.append(tuple(int(y*den) for y in x))
 K=tuple(dot(row,[dot(p,p) for p in P]) for row in B);assert any(K)
 R={m:tuple(-sum(row[i] for i in range(n) if m>>i&1) for row in B) for m in range(1,(1<<n)-1)}
 return B,K,R

def solve_positive(cols,K):
 r=len(K);s=len(cols)
 for I in it.combinations(range(r),s):
  M=[[c[i] for c in cols] for i in I];D=det(M)
  if not D:continue
  a=[]
  for j in range(s):
   H=[row[:] for row in M]
   for z,i in enumerate(I):H[z][j]=K[i]
   a.append(F(det(H),D))
  if min(a)>0 and all(sum(c[i]*x for c,x in zip(cols,a))==K[i] for i in range(r)):return a
  return None
 return None

def witnesses(P):
 B,K,R=gale(P);n=len(P);r=len(B);W={};checks=0
 def go(J):
  nonlocal checks
  if J:
   checks+=1
   a=solve_positive([R[m] for m in J],K)
   if a is not None:
    W[J]=tuple(map(str,a));return
  if len(J)==r:return
  m=J[-1] if J else 0
  for a in R:
   if a!=m and a&m==m:go(J+(a,))
 go(())
 return B,K,W,checks

def face_chain(P,c):
 h=[dot(p,p)-2*dot(p,c) for p in P];V=[];tot=0
 for v in sorted(set(h))[:-1]:
  tot|=sum(1<<i for i,x in enumerate(h) if x==v);V.append(tot)
 return tuple(V)

def arrangement_with_faces(P):
 n=len(P);R=rows(P);Z=set()
 for a,b in it.combinations(R.values(),2):
  w=normal([a,b]);assert w[-1];Z.add(tuple(F(x,w[-1]) for x in w[:-1]))
 assert len(Z)==math.comb(n,3)+3*math.comb(n,4)
 V=[local_orders(P,c) for c in Z];assert all(len(v) in (4,6) for v in V)
 Faces={face_chain(P,c) for c in Z};E=[];B=[];dirs=[];C=set(sum(V,[]))
 for a in R.values():
  u=(a[1],-a[0]);W=sorted((c for c in Z if dot(a[:-1],c)+a[-1]==0),key=lambda c:dot(c,u))
  seg=[tuple((x+y)/2 for x,y in zip(p,q)) for p,q in zip(W,W[1:])]
  tails=[tuple(x-y for x,y in zip(W[0],u)),tuple(x+y for x,y in zip(W[-1],u))];dirs.extend([u,tuple(-x for x in u)])
  for c in seg+tails:
   Faces.add(face_chain(P,c));o=local_orders(P,c);assert len(o)==2;E.append(o);C.update(o)
  B.extend([local_orders(P,c) for c in tails])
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
  arc.append(tuple(sorted(range(n),key=lambda j:a[j])));assert arc[-1] in C
 assert len(C)==braid(n,2)
 chain=lambda o:tuple(sum(1<<i for i in o[:j]) for j in range(1,n))
 Faces.update(chain(o) for o in C)
 return Faces,sorted(C),E,V,B,arc

def homology(Fs,p=2):
 # all cliques by increasing vertex, explicit boundary ranks over a prime
 rank=[0]*(len(Fs)+1)
 for d in range(1,len(Fs)):
  idx={f:i for i,f in enumerate(Fs[d-1])}
  if p==2:
   B={}
   for f in Fs[d]:
    row=sum(1<<idx[f[:j]+f[j+1:]] for j in range(len(f)))
    while row:
     k=row.bit_length()-1
     if k in B:row^=B[k]
     else:B[k]=row;break
   rank[d]=len(B)
  else:
   B={}
   for f in Fs[d]:
    row={idx[f[:j]+f[j+1:]]:(1 if j%2==0 else p-1) for j in range(len(f))}
    while row:
     k=max(row);a=row[k]
     if k not in B:
      a=pow(a,-1,p);B[k]={i:a*v%p for i,v in row.items()};break
     for i,v in B[k].items():
      z=(row.get(i,0)-a*v)%p
      if z:row[i]=z
      elif i in row:del row[i]
   rank[d]=len(B)
 out=[len(Fs[d])-rank[d]-rank[d+1] for d in range(len(Fs))]
 while len(out)>1 and not out[-1]:out.pop()
 return out

def clique_faces(W,cap=500000):
 n=len(W);ad=[set() for _ in W]
 for i,j in it.combinations(range(n),2):
  X=W[i]+W[j]
  if all(a&b in (a,b) for a,b in it.combinations(X,2)):ad[i].add(j)
 out=[];cnt=0
 def go(J,C):
  nonlocal cnt
  if J:
   while len(out)<len(J):out.append([])
   out[len(J)-1].append(J);cnt+=1
   if cnt>cap:raise OverflowError
  for i in sorted(C):go(J+(i,),C&ad[i])
 go((),set(range(n)))
 return out

def check(P,G):
 n=len(P);B,K,W,wch=witnesses(P);F,O,E,V,Bd,A=arrangement_with_faces(P)
 assert len(F)==len(O)+len(E)+len(V)
 allchecked=0
 for part in partitions(tuple(range(n))):
  for o in it.permutations(part):
   J=tuple(sum(1<<i for B in o[:j] for i in B) for j in range(1,len(o)))
   good=any(X in W for k in range(1,min(len(K),len(J))+1) for X in it.combinations(J,k))
   assert good==(J in F),(P,J,good);allchecked+=1
 color={j:i for i,g in enumerate(G) for j in g};k=len(G)
 counts={m:tuple(sum(bool(m>>j&1) for j in g) for g in G) for m in range(1,(1<<n)-1)}
 bank=[];allhist=0;Hc=Counter()
 for L in (1,2):
  for cuts in it.combinations(range(1,n),L):
   def hh(o):return tuple(counts[sum(1<<i for i in o[:j])] for j in cuts)
   sig={o:hh(o) for o in O};chi=Counter(sig.values());parent={o:o for o in O}
   def find(o):
    while parent[o]!=o:parent[o]=parent[parent[o]];o=parent[o]
    return o
   for oo in E+V:
    first={}
    for o in oo:
     h=sig[o]
     if h in first:parent[find(o)]=find(first[h])
     else:first[h]=o
   comp=Counter(sig[o] for o in O if find(o)==o)
   for sign,collection in [(-1,E),(1,V),(1,Bd)]:
    for oo in collection:
     for h in {sig[o] for o in oo}:chi[h]+=sign
   for o in A:chi[sig[o]]-=1
   allhist+=len(chi);Hc.update(chi.values())
   for h,ch in sorted(chi.items(),key=lambda z:z[1]):
    C={m for m,cc in counts.items() if all((m.bit_count()>t or all(a<=b for a,b in zip(cc,tc))) and (m.bit_count()<t or all(a>=b for a,b in zip(cc,tc))) for t,tc in zip(cuts,h))}
    S=[J for J in W if all(m in C for m in J)]
    if not S:raise AssertionError((P,cuts,h))
    Fs=clique_faces(S)
    ev=sum((-1)**i*len(x) for i,x in enumerate(Fs));assert ev==ch,(P,cuts,h,len(S),ev,ch)
    b2=homology(Fs,2);b3=homology(Fs,3);assert b2==b3 and b2[0]==comp[h]
    bank.append({"cuts":cuts,"hist":h,"actual_Euler":ch,"actual_components":comp[h],"witness_vertices":len(S),"clique_faces":list(map(len,Fs)),"betti_F2":b2,"betti_F3":b3})
 return {"P":P,"G":G,"gale_rows":B,"kappa":K,"witness_count":len(W),"witness_lengths":dict(Counter(map(len,W))),"chain_tests":wch,"all_ordered_partition_checks":allchecked,"actual_order_cells":len(F),"hist_domains_checked":allhist,"hist_Euler_distribution":dict(Hc),"clique_controls":bank}

cases=[
 ([[-7,-4],[2,9],[13,-2],[-14,5],[4,-10]],[[0,1],[2,3],[4]]),
 ([[-8,-26],[-28,7],[15,6],[-24,-1],[14,18],[-24,-26]],[[0,1],[2,3],[4,5]]),
 ([[12,-10],[8,17],[-5,2],[15,3],[-6,-19],[-2,11]],[[0,1,2],[3,4],[5]])]
print(json.dumps({"banks":[check(P,G) for P,G in cases]},sort_keys=True))
