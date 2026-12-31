import itertools,json,random,math,sys
from fractions import Fraction as F
from pathlib import Path
from core import dot,mask,det,kernel,catalogue
D=Path(__file__).resolve().parent
C=itertools.combinations
def sg(x):return (x>0)-(x<0)
def norm(x):return dot(x,x)
def generic(P,V):
 n=len(P);Y=[[*p,1,0]for p in P]+[[*v,0,-norm(v)]for v in V];Z=[r[:-1]for r in Y]
 # any3 independent and strict tetrahedron contains origin
 a=[(-1)**j*det([V[i]for i in range(4)if i!=j])for j in range(4)]
 if not all(i*sg(a[0])>0 for i in a):return False
 if not all(det([Z[i]for i in I])for I in C(range(n+4),4)if I[0]<n):return False
 if not all(det([Y[i]for i in I])for I in C(range(n+4),5)if I[0]<n<=I[-1]):return False
 if not all(det([[*P[i],1,norm(P[i])]for i in I])for I in C(range(n),5)):return False
 return True

def strict_cross(P,V):
 n=len(P);N=n+4;Y=[[*p,1,0]for p in P]+[[*v,0,-norm(v)]for v in V]+[[0,0,0,0,1]]
 E=1<<N;W=E|(E-1);L=(1<<n)-1
 # Include lambda>0 as required positive. Ray constraints permit zeros,
 # compatible weak extreme rays cover all signs iff a strict witness exists.
 A={};R=[]
 for I in C(range(N+1),4):
  w=kernel([Y[i]for i in I]);
  if not any(w):continue
  h=[dot(w,y)for y in Y];a=mask(i for i,v in enumerate(h)if v>0);b=mask(i for i,v in enumerate(h)if v<0);R.append((a,b,w))
  for a,b in ((a,b),(b,a)):
   if b&E or (a&~E).bit_count()>3:continue
   u=a&~E;z=[i for i in range(N)if not((a|b)>>i&1)]
   for J in C(z,3-u.bit_count()):
    t=u|mask(J)
    if not(t&L) or not(t&~L):continue
    A[t]=A.get(t,0)|a|b
 T={t for t,x in A.items()if x==W};wits={};Rmax=F(0)
 for t in sorted(T):
  U=[0]*5;covered=0;S=t|E
  for a,b,w in R:
   for a,b,d in ((a,b,1),(b,a,-1)):
    if a&~S or b&S or (covered|a|b)==covered:continue
    U=[u+d*v for u,v in zip(U,w)];covered|=a|b
    if covered==W:break
   if covered==W:break
  assert U[4]>0 and covered==W
  for i,y in enumerate(Y):assert dot(U,y)*(1 if S>>i&1 else -1)>0
  w=[F(u,U[4])for u in U[:3]];c=F(U[3],U[4]);B=max([F(norm(p),abs(dot(w,p)+c))for p in P]+[abs(c)/abs(dot(w,v)-norm(v))for v in V])
  Rmax=max(Rmax,B);wits[str(t)]={'w':[str(x)for x in w],'c':str(c),'R_strict_gt':str(B)}
 return T,wits,Rmax

def polydet(A):
 # Input rows as lists of (coefficient,degree) entries; sparse exact determinant by Leibniz.
 n=len(A);c=[0]*(2*n+1)
 for pi in itertools.permutations(range(n)):
  s=(-1)**sum(pi[i]>pi[j]for i in range(n)for j in range(i+1,n));d=0
  for i,j in enumerate(pi):v,e=A[i][j];s*=v;d+=e
  c[d]+=s
 while c and not c[-1]:c.pop()
 return c

def polynomial_sign_bound(P,V):
 n=len(P);Q=[[*( (a,0)for a in p),(1,0),(norm(p),0)]for p in P]+[[*((a,1)for a in v),(1,0),(norm(v),2)]for v in V]
 Q+=[[(0,0),(0,0),(0,0),(0,0),(1,0)]] # coefficient sign boundary (the plane/pole)
 bound=1;hist={};N=0;sgns=[]
 for I in C(range(len(Q)),5):
  a=polydet([Q[i]for i in I]);assert a,(P,V,I)
  b=sum(abs(x)for x in a[:-1])//abs(a[-1])+2;bound=max(bound,b);hist[len(a)-1]=hist.get(len(a)-1,0)+1;N+=1;sgns.append(sg(a[-1]))
 return bound,N,hist,sgns

def safe_fives(T,n):return [mask(I)for I in C(range(n),5)if all(mask(J)not in T for J in C(I,3))]

def main():
 rng=random.Random(83194);out=[]
 for n in (6,8,10,12):
  it=0
  while True:
   it+=1;P=[[rng.randint(-11,11)for j in range(3)]for i in range(n)];V=[[rng.randint(-9,9)for j in range(3)]for i in range(4)]
   if generic(P,V):break
  core,cc,cs=catalogue([[F(x)for x in p]for p in P]);X,W,Xbound=strict_cross(P,V);Fars={mask(I)for I in C(range(n,n+4),3)}
  T=core|X|Fars
  B,N,hist,sgns=polynomial_sign_bound(P,V)
  # Strict core witnesses exclude remote points past 2*||center||_1 + sqrt radius etc.
  coreB=0
  for wit in cs:
   c=[F(a)for a in wit['center']];r2=F(wit['radius2']);b=sum(abs(x)for x in c)+max(F(1),r2)
   coreB=max(coreB,b)
  # With each integer v nonzero, ||R v|| >= R. Confirm halo facet hyperplanes strictly outside core via actual hull minors.
  R=max(B,int(Xbound)+2,int(coreB)+2,1000)
  q=[]
  for RR in [R,2*R]:
   Y=[[*p,1,norm(p)]for p in P]+[[*(RR*x for x in v),1,RR*RR*norm(v)]for v in V]+[[0,0,0,0,1]]
   assert [sg(det([Y[i]for i in I]))for I in C(range(len(Y)),5)]==sgns
   T2,cc2,cs2=catalogue([[F(x)for x in p]for p in P]+[[F(RR*x)for x in v]for v in V]);assert T2==T,(n,RR,sorted(T-T2),sorted(T2-T))
   q.append({'R':RR,'actual_triples':len(T2),'actual_true_scores':cc2,'safe_fives':len(safe_fives(T2,n+4)),'actual_catalogue':sorted(T2)})
  record={'n_core':n,'attempts':it,'P':P,'V':V,'core_triples':sorted(core),'mixed_triples':sorted(X),'mixed_witnesses':W,'fare_triples':sorted(Fars),'strict_cross_witness_bound':str(Xbound),'core_witness_bound':str(coreB),'all_5_minor_cauchy_bound':B,'minors':N,'polynomial_degree_hist':hist,'checks':q}
  out.append(record);print('MATCH',n,it,len(core),len(X),len(T),len(safe_fives(T,n+4)),B,R,N,flush=True,file=sys.stderr)
 print(json.dumps({'controls':out},indent=2,sort_keys=True))
if __name__=='__main__':main()
