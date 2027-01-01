
import itertools as it, math, json
from fractions import Fraction as Q
from functools import lru_cache
from collections import Counter

def partitions(S):
 if not S:yield ();return
 a=S[0]
 for P in partitions(S[1:]):
  yield ((a,),)+P
  for j in range(len(P)):yield P[:j]+((a,)+P[j],)+P[j+1:]

def pmul(a,b):
 out=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):out[i+j]+=x*y
 return tuple(out)

@lru_cache(None)
def h_mult(m):
 n=sum(m);v=[]
 for l in range(n+1):
  v.append(sum((-1)**j*math.comb(n+1,j)*math.prod(math.comb(a+l-j,l-j) for a in m) for j in range(l+1)))
 while len(v)>1 and not v[-1]:v.pop()
 return tuple(v)

def color_counts(B,k,C):return tuple(sum(C[i]==c for i in B) for c in range(k))
@lru_cache(None)
def cumulant(m):
 C=sum(([c]*a for c,a in enumerate(m)),[]);n=len(C);out=[0]*(n+1)
 for P in partitions(tuple(range(n))):
  w=(-1)**(len(P)-1)*math.factorial(len(P)-1);p=(1,)
  for B in P:p=pmul(p,h_mult(color_counts(B,len(m),C)))
  for j,x in enumerate(p):out[j]+=w*x
 while len(out)>1 and not out[-1]:out.pop()
 return tuple(out)

def kappa(r):
 a=[Q(0),Q(1)]
 for j in range(2,r+1):a.append(-sum(a[i]*a[j-i] for i in range(1,j))/j)
 x=a[r]*math.factorial(r)**2/r
 assert x.denominator==1 and x*((-1)**(r-1))>0
 return int(x)

def numerator(d,m):
 C=sum(([c]*a for c,a in enumerate(m)),[]);n=len(C);out=[0]*(n+1)
 for P in partitions(tuple(range(n))):
  if n-len(P)>d:continue
  p=(1,)
  for B in P:p=pmul(p,cumulant(color_counts(B,len(m),C)))
  for j,x in enumerate(p):out[j]+=x
 while len(out)>1 and not out[-1]:out.pop()
 return tuple(out)

def data(r):
 d=2*r-2;v=(2,3,5,7) if r==3 else tuple(range(2,d+2));S=sum(v)
 P=[(0,)*d]+[tuple(int(i==j) for i in range(d)) for j in range(d)]+[v]
 lam=(S-1,)+tuple(-x for x in v)+(1,)
 C=(0,)*r+(1,)*r
 # first color label0 and r-1 axes, second remaining axes and last label.
 kap=sum(a*sum(x*x for x in p) for a,p in zip(lam,P))
 assert sum(lam)==0 and all(sum(a*p[j] for a,p in zip(lam,P))==0 for j in range(d)) and kap>0
 assert all(sum(lam[j] for j in range(2*r) if mask>>j&1)!=0 for mask in range(1,(1<<(2*r))-1))
 return P,lam,C,kap

def word_witnesses(r):
 P,lam,C,kap=data(r);n=len(P);d=n-2;counts=0;margin=None;maxden=0;examples=[]
 for A in it.combinations(range(n),r):
  A=set(A);word=tuple(0 if j in A else 1 for j in range(n))
  groups=[[i for i,c in enumerate(C) if c==b] for b in (0,1)]
  first=word[0];q=next(i for i in groups[first] if lam[i]<0);groups[first].remove(q);groups[first].insert(0,q)
  qidx=[0,0];O=[]
  for c in word:O.append(groups[c][qidx[c]]);qidx[c]+=1
  pre=[sum(lam[i] for i in O[:j]) for j in range(1,n)]
  Aco=[-x for x in pre];assert Aco[0]>0
  other=sum(Aco[1:]);g1=1+max(0,-other//Aco[0]+1)
  gap=[Q(g1)]+[Q(1)]*(n-2);scale=Q(kap,sum(a*b for a,b in zip(Aco,gap)));assert scale>0
  gap=[x*scale for x in gap];X=[None]*n;X[O[0]]=Q(0)
  for j,i in enumerate(O[1:]):X[i]=X[O[j]]+gap[j]
  assert sum(a*b for a,b in zip(lam,X))==kap
  c=tuple((1+X[0]-X[i])/2 for i in range(1,d+1))
  h=[sum((x-y)**2 for x,y in zip(p,c)) for p in P]
  dif=[h[b]-h[a] for a,b in zip(O,O[1:])]
  assert min(dif)>0 and dif==gap
  counts+=1;margin=min(dif) if margin is None else min(margin,min(dif));maxden=max(maxden,*(x.denominator for x in c))
  if counts<=2:examples.append({"word":word,"labels":O,"center":list(map(str,c)),"score_gap":list(map(str,gap))})
 return {"r":r,"d":d,"P":P,"colors":C,"lambda":lam,"kappa_affine":kap,"all_color_words":counts,"expected":math.comb(n,r),"min_gap":str(margin),"max_center_den":maxden,"examples":examples,"proper_subset_checks":(1<<n)-2}

@lru_cache(None)
def local_internal(m):
 # actual full color words on a tie block, count histogram restrictions to every set of internal cuts
 n=sum(m)
 if n<=1:return (1,)
 C=sum(([i]*a for i,a in enumerate(m)),[]);base=max(m)+1
 rows=set()
 for w in set(it.permutations(C)):
  h=[];v=0
  for c in w[:-1]:v+=base**c;h.append(v)
  rows.add(tuple(h))
 out=[0]*n
 for mask in range(1<<(n-1)):
  A=[i for i in range(n-1) if mask>>i&1];out[len(A)]+=len({tuple(row[i] for i in A) for row in rows})
 return tuple(out)

def clipped_euler_cell(r):
 P,lam,C,kap=data(r);n=len(P);d=n-2;acc=[0]*n;counts=Counter();attest=Counter();blockcache={}
 # fixed spread R>κ/min|nonzero prefix|, here κ+1 suffices for integer λ.
 R=kap+1
 for part in partitions(tuple(range(n))):
  m=len(part)
  if m<2:continue
  shape=tuple(sorted(color_counts(B,2,C) for B in part))
  if shape not in blockcache:
   p=tuple(math.comb(m-1,j) for j in range(m))
   for B in shape:p=pmul(p,local_internal(B))
   assert len(p)<=n
   blockcache[shape]=p
  p=blockcache[shape]
  # local multiplicity independent order of tied blocks, exact histogram ranks computed above.
  for order in it.permutations(part):
   A=[];s=0
   for B in order[:-1]:s-=sum(lam[i] for i in B);A.append(s)
   assert all(A)
   f=max(A)>0
   inf=min(A)<0<max(A)
   if f:
    counts["finite_open_cells"]+=1;attest["finite_dim_"+str(m-2)]+=1
    assert max(A)*R>kap
    for a,b in enumerate(p):acc[a]+=(-1)**(m-2)*b
   if inf:
    counts["outer_boundary_open_cells"]+=1;attest["boundary_dim_"+str(m-3)]+=1
    assert min(A)*R<kap<max(A)*R
    for a,b in enumerate(p):acc[a]+=(-1)**(m-3)*b
 num=numerator(d,(r,r))
 h=h_mult((r,r))
 summ=[]
 for L in range(n+4):
  Cb=lambda a,b: math.comb(a,b) if 0<=b<=a else 0
  v=sum(b*Cb(L+1,a+1) for a,b in enumerate(acc))
  pred=sum(b*Cb(n+L-a,L-a) for a,b in enumerate(num))
  allhist=math.comb(r+L,L)**2
  assert v==pred==allhist-kappa(r)*Cb(n+L-r,L-r)
  summ.append({"L":L,"actual_all_hist":allhist,"independent_cell_Euler":v,"formula_Euler":pred,"difference":allhist-v})
 return {"r":r,"clip_spread":R,"cell_counts":counts,"cell_dimension_counts":attest,"graded_Euler":acc,"numerator":num,"full_hist_numerator":h,"shell_results":summ,"local_tie_shapes":len(blockcache)}

def check_cumulant():
 rows=[]
 for a in range(5):
  for b in range(5):
   if not a+b or a+b>8:continue
   w=cumulant((a,b));h=h_mult((a,b))
   expect=tuple(math.comb(a,j)*math.comb(b,j) for j in range(min(a,b)+1));assert h==expect
   if a+b==1:expected=(1,)
   elif a==b:expected=(0,)*a+(kappa(a),)
   else:expected=(0,)
   assert w==expected,(a,b,w,expected)
   rows.append({"m":[a,b],"h":h,"w":w})
 return rows

if __name__=="__main__":
 out={"two_color_cumulants":check_cumulant(),"kappa":[kappa(r) for r in range(1,13)],"all_word_witnesses":[word_witnesses(r) for r in range(2,8)],"independent_clipped_cell_Euler":[clipped_euler_cell(r) for r in (3,4)]}
 print(json.dumps(out,sort_keys=True))
