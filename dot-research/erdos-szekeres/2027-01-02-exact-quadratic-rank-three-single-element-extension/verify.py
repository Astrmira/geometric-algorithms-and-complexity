from itertools import combinations,product
from functools import cmp_to_key
from collections import Counter
import random,json
def sign(x):return(x>0)-(x<0)
def parity(V):return(-1)**sum(a>b for i,a in enumerate(V)for b in V[i+1:])
def get_ch(C,n):
 D=dict(zip(combinations(range(n),3),C));assert len(D)==len(C)and set(C)<={-1,1}
 def ch(*t):return D[tuple(sorted(t))]*parity(t)
 return ch
def rank2duality():
 K=list(range(5));T=list(combinations(K,3));P=list(combinations(K,2));ct=Counter()
 for A in product((-1,1),repeat=len(T)):
  ch=get_ch(A,5)
  def psi(a,b):
   t=tuple(i for i in K if i not in(a,b));return parity((a,b,*t))*ch(*t)
  def gp(p):
   a,b,c,d=[i for i in K if i!=p];X=(ch(p,a,b)*ch(p,c,d),-ch(p,a,c)*ch(p,b,d),ch(p,a,d)*ch(p,b,c));Y=(psi(a,b)*psi(c,d),-psi(a,c)*psi(b,d),psi(a,d)*psi(b,c));assert X==Y;ct['dual_term_matches']+=3;return len(set(X))==2
  G=[gp(p)for p in K];ct['all_assignments']+=1
  for x in K:
   if all(G[p]for p in K if p!=x):
    ct['old_pivots_match']+=1;assert G[x]
  if all(G[:4]):
   ct['fixed_new_old_pivots_match']+=1
   old=tuple(range(4));a=len({(-1)**j*ch(*(old[:j]+old[j+1:]))for j in range(4)})==2
   if a:ct['old_acyclic_matches']+=1
   if a and all(len({(-1)**j*ch(*(W[:j]+W[j+1:]))for j in range(4)})==2 for W in combinations(K,4)):ct['full_acyclic_matches']+=1
 assert ct['all_assignments']==1024 and ct['fixed_new_old_pivots_match']==384 and ct['old_acyclic_matches']==336 and ct['full_acyclic_matches']==264
 print('MATCH exact five-label dual GP redundancy',dict(ct),flush=True)
def det(a,b,c):return(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def check_stock(X):
 n=len(X);C=[sign(det(X[a],X[b],X[c]))for a,b,c in combinations(range(n),3)];ch=get_ch(C,n);P=list(combinations(range(n),2));I={t:i for i,t in enumerate(P)}
 def lit(a,b):return (1<<I[tuple(sorted((a,b)))],1 if a<b else-1)
 def mul(A,B):return(A[0]^B[0],A[1]*B[1])
 def val(a,b,c):
  t=tuple(sorted((a,b,c)));z=parity((a,b,c));return (1<<I[t[:2]],z)if t[-1]==n else(0,z*ch(*t))
 row=[]
 for p in range(n):
  u=next(i for i in range(n)if i!=p);L=lit(p,u);Q=[i for i in range(n)if i not in(p,u)];s={i:ch(p,u,i)for i in Q};Q.sort(key=cmp_to_key(lambda a,b:0 if a==b else-s[a]*s[b]*ch(p,a,b)));assert all(s[a]*s[b]*ch(p,a,b)==1 for a,b in combinations(Q,2))
  for a,b in zip(Q,Q[1:]):row.append((mul(mul(lit(p,a),(0,s[a])),L),mul(mul(lit(p,b),(0,s[b])),L)))
 E=[];AC=[]
 for W0 in combinations(range(n),4):
  W=W0+(n,)
  for p in W:
   a,b,c,d=[i for i in W if i!=p];E.append((mul(val(p,a,b),val(p,c,d)),mul(mul(val(p,a,c),val(p,b,d)),(0,-1)),mul(val(p,a,d),val(p,b,c))))
 for W0 in combinations(range(n),3):
  W=W0+(n,);AC.append(tuple(mul(val(*(W[:j]+W[j+1:])),(0,(-1)**j))for j in range(4)))
 def ev(A,m):return A[1]*(-1)**((A[0]&m).bit_count())
 nr=ng=na=0
 for m in range(1<<len(P)):
  r=all(ev(a,m)>=ev(b,m)for a,b in row)
  g=all(len({ev(t,m)for t in W})==2 for W in E)
  a=all(len({ev(t,m)for t in W})==2 for W in AC)
  assert r==g;nr+=r;ng+=g;na+=(g and a)
 return {'n':n,'assignments':1<<len(P),'row_compatible':nr,'full_GP':ng,'acyclic_extension':na,'rows_adjacent':len(row)}
if __name__=='__main__':
 rank2duality();R=[];rng=random.Random(417);B=[]
 for n,reps in ((4,2),(5,2),(6,3)):
  for k in range(reps):
   X=[]
   while len(X)<n:
    a=(rng.randrange(-50,51),rng.randrange(-50,51))
    if a in X or any(det(x,y,a)==0 for x,y in combinations(X,2)):continue
    X.append(a)
   B.append(X);r=check_stock(X);R.append(r);print('MATCH exact extension row/full predicates',r,flush=True)
 print('MATCH total',sum(r['assignments']for r in R),'new-sign masks across',len(R),'actual old stocks',flush=True)
