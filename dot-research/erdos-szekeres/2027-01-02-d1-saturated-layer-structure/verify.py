#!/usr/bin/env python3
import random,itertools,math,json,hashlib
rng=random.Random(291837)
def ori(P,i,j,k):
 a,b,c=P[i],P[j],P[k];return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def rank(P,O,sgn):
 U={}
 for h,j in enumerate(O):
  for l,i in enumerate(O[:h]):
   U[i,j]=max([1]+[U[k,i]+1 for k in O[:l] if sgn*ori(P,k,i,j)>0])
 return max(U.values(),default=0)
def ideals(P,L):
 L=sorted(L);n=len(L);I={i:set() for i in L};O={i:set() for i in L};U={};C={};V={};D={}
 for jpos,j in enumerate(L):
  for ipos,i in enumerate(L[:jpos]):
   if P[i][1]>=P[j][1]:continue
   u=U[i,j]=max([1]+[U[k,i]+1 for k in L[:ipos] if (k,i) in U and ori(P,k,i,j)>0])
   c=C[i,j]=max([1]+[C[k,i]+1 for k in L[:ipos] if (k,i) in C and ori(P,k,i,j)<0])
   I[j].update(itertools.product(range(1,u+1),range(1,c+1)))
 for ipos in range(n-2,-1,-1):
  i=L[ipos]
  for jpos in range(ipos+1,n):
   j=L[jpos]
   if P[i][1]>=P[j][1]:continue
   u=V[i,j]=max([1]+[V[j,k]+1 for k in L[jpos+1:] if (j,k) in V and ori(P,i,j,k)>0])
   c=D[i,j]=max([1]+[D[j,k]+1 for k in L[jpos+1:] if (j,k) in D and ori(P,i,j,k)<0])
   O[i].update(itertools.product(range(1,u+1),range(1,c+1)))
 return I,O,U,C,V,D
def F(a,b):
 if not a or not b:return [(0,0)]
 A=F(a-1,b);B=F(a,b-1);dx=max(x for x,y in A)+1
 X=dx+max(x for x,y in B)+1
 Y=max(max(y for x,y in A),max(y for x,y in B))+1
 dy=max(y for x,y in A)+X*Y+1
 return A+[(x+dx,y+dy) for x,y in B]
def layered(a,b,h,delete):
 L=[F(a,b-1)]+[F(a-1,b-1) for _ in range(h-2)]+[F(a-1,b)]
 if delete:
  for i,Q in enumerate(L):
   L[i]=[p for p in Q if rng.randrange(4)!=0] or [Q[0]]
 bound=max(max(x,y) for Q in L for x,y in Q)+1
 scale=10*(h+1)**2*bound**2
 return [(scale*i+x,-scale*i*i+y) for i,Q in enumerate(L,1) for x,y in Q]
def check(P,tally):
 P=sorted(P);n=len(P)
 assert len(set(x for x,y in P))==len(set(y for x,y in P))==n
 for i,j,k in itertools.combinations(range(n),3):
  z=ori(P,i,j,k)
  if not z:return False
  assert not(P[i][1]>P[j][1]>P[k][1] and z>0)
 a=rank(P,list(range(n)),1);b=rank(P,sorted(range(n),key=lambda i:P[i][1]),-1)
 if not a or not b:return False
 H=[1]*n;inn=[False]*n;out=[False]*n
 for j in range(n):
  for i in range(j):
   if P[i][1]>P[j][1]:H[j]=max(H[j],H[i]+1);inn[j]=out[i]=True
 h=max(H)
 if h<2:return False
 S=[i for i in range(n) if out[i] and not inn[i]];V=[i for i in range(n) if inn[i] and not out[i]]
 M=[i for i in range(n) if inn[i] and out[i]];W=[i for i in range(n) if not inn[i] and not out[i]]
 R=set(itertools.product(range(1,a),range(1,b)));area=len(R);G=math.comb(a+b-2,a-1)
 def rot(D):return {(a-u,b-c) for u,c in D}
 I,O,U,C,Uo,Co=ideals(P,M);_,ALL,*_=ideals(P,list(range(n)))
 full=[];fullbound=[];deficit=0
 for L,aa,bb in [(S,a,b-1),(V,a-1,b)]:
  _,J,*_=ideals(P,L);R0=set(itertools.product(range(1,aa+1),range(1,bb+1)))
  assert len({frozenset(J[i]) for i in L})==len(L)
  for i in L:assert J[i]<=ALL[i]<=R0
  if len(L)==math.comb(aa+bb,aa):
   for i in L:assert J[i]==ALL[i]
   fullbound.append(L);tally['fullBoundary']+=1
 for l in range(2,h):
  L=[i for i in M if H[i]==l];delta=G-len(L);deficit+=delta
  assert delta>=0
  I0,O0,*_=ideals(P,L)
  assert len({frozenset(I0[i]) for i in L})==len({frozenset(O0[i]) for i in L})==len(L)
  im=om=oa=gaps=0
  for i in L:
   assert I0[i]<=I[i]<=R and O0[i]<=O[i]<=ALL[i]<=R
   assert not(I[i]&rot(O[i]))
   im+=len(I[i])-len(I0[i]);om+=len(O[i])-len(O0[i]);oa+=len(ALL[i])-len(O0[i]);gaps+=area-len(I[i])-len(O[i])
  assert max(im,om,oa,gaps)<=area*delta
  tally['levels']+=1;tally['missing']+=delta;tally['gainIn']+=im;tally['gainOut']+=om;tally['gainFullOut']+=oa;tally['gap']+=gaps
  if not delta:
   full.extend(L);fullbound.append(L);tally['fullMiddle']+=1
   for i in L:assert I0[i]==I[i] and O0[i]==O[i]==ALL[i] and I[i]==R-rot(O[i])
 for i,j in itertools.combinations(full,2):
  i,j=sorted((i,j));same=I[i]==I[j]
  if same:
   assert P[i][1]>P[j][1];tally['sameInTrack']+=1
  if P[i][1]<P[j][1] and I[i]<I[j] and len(I[j]-I[i])==1:
   e=next(iter(I[j]-I[i]))
   assert (U[i,j],C[i,j])==e==next(iter(rot({(Uo[i,j],Co[i,j])})))
   assert U[i,j]+Uo[i,j]==a and C[i,j]+Co[i,j]==b
   tally['saturatedCoverEdges']+=1
 allf=sum(fullbound,[])
 for i,j in itertools.combinations(allf,2):
  i,j=sorted((i,j))
  if ALL[i]==ALL[j]:
   assert P[i][1]>P[j][1];tally['allFullOutTrack']+=1
 tally['stocks']+=1;tally['points']+=n
 return True
tally={k:0 for k in ['stocks','points','levels','missing','gainIn','gainOut','gainFullOut','gap','fullMiddle','fullBoundary','sameInTrack','allFullOutTrack','saturatedCoverEdges']}
for a,b in [(2,2),(3,2),(2,3),(3,3),(4,2),(2,4)]:
 for h in range(3,8):
  for delete in (False,True):
   assert check(layered(a,b,h,delete),tally)
for z in range(200):
 n=rng.randrange(8,24);x=sorted(rng.sample(range(1,10000),n));p=list(range(n));rng.shuffle(p);y=[-10001**(n-i) for i in p]
 check(list(zip(x,y)),tally)
print(json.dumps(tally,sort_keys=True))
