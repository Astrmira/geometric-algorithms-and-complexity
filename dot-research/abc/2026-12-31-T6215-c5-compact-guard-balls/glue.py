# Complete scale-separated ordinary ball trace catalogue, all cardinalities.
import itertools,json,random,sys
from fractions import Fraction as F
from pathlib import Path
from core import dot,mask,det,kernel
from circuits import circuits
from limit import polynomial_sign_bound
C=itertools.combinations
D=Path(__file__).resolve().parent

def strict_bank(Y,plus):
 n=len(Y)-1;L=(1<<n)-1;e=1<<n;W=L|e;B={}
 for I in C(range(n+1),4):
  w=kernel([Y[i]for i in I]);
  if not any(w):continue
  v=[dot(w,y)for y in Y];a=mask(i for i,x in enumerate(v)if x>0);b=mask(i for i,x in enumerate(v)if x<0)
  for a,b in ((a,b),(b,a)):
   if (plus and b&e)or(not plus and a&e):continue
   u=a&L;Z=L&~(a|b);z=Z
   while True:
    t=u|z;B[t]=B.get(t,0)|a|b
    if not z:break
    z=(z-1)&Z
 return {t for t,x in B.items()if x==W}

def independent_bank(Y,plus):
 n=len(Y)-1;e=1<<n;A=circuits(Y);B=set()
 for t in range(e):
  w=t|(e if plus else 0)
  if not any(((a&w)==a and not(b&w))or((b&w)==b and not(a&w))for a,b in A):B.add(t)
 return B,len(A)

def ordinary(P,check=False):
 Y=[[*p,1,dot(p,p)]for p in P]+[[0,0,0,0,1]]
 A=strict_bank(Y,False)
 if check:
  B,N=independent_bank(Y,False);assert A==B
  return A,N
 return A

def generic(P,V):
 n=len(P);m=len(V);Y=[[*p,1,0]for p in P]+[[*v,0,-dot(v,v)]for v in V];Z=[r[:-1]for r in Y];H=[[0,0,0,1,0]]+[[*v,1,dot(v,v)]for v in V]+[[0,0,0,0,1]]
 # Controls n,m>=4 and core+origin+halo ordinary GP.
 if not all(det([Z[i]for i in I])for I in C(range(n+m),4)if I[0]<n):return False
 if not all(det([V[i]for i in I])for I in C(range(m),3)):return False
 if not all(det([[*V[i],-dot(V[i],V[i])]for i in I])for I in C(range(m),4)):return False
 if not all(det([Y[i]for i in I])for I in C(range(n+m),5)if I[0]<n<=I[-1]):return False
 if not all(det([H[i]for i in I])for I in C(range(m+2),5)):return False
 if not all(det([[*P[i],1,dot(P[i],P[i])]for i in I])for I in C(range(n),5)):return False
 return True

def glue(P,V,check=False):
 n=len(P);m=len(V);L=(1<<n)-1
 A=ordinary(P);B=ordinary([[0,0,0]]+V)
 Y=[[*p,1,0]for p in P]+[[*v,0,-dot(v,v)]for v in V]+[[0,0,0,0,1]]
 X=strict_bank(Y,True)
 if check:
  I,ct=independent_bank(Y,True);assert I==X
 else:ct=None
 pure={t for t in A if t and t!=L}
 entire={((t>>1)<<n)|(L if t&1 else 0)for t in B}
 mixed={t for t in X if 0<t&L<L and t>>n}
 assert not(pure&entire or pure&mixed or entire&mixed)
 return pure|entire|mixed,(len(pure),len(entire),len(mixed)),ct

def main():
 rng=random.Random(58716);out=[]
 for n,m in [(4,4),(4,5),(5,4),(5,6),(6,5),(7,5)]:
  it=0
  while True:
   it+=1;P=[[rng.randint(-13,13)for j in range(3)]for i in range(n)];V=[[rng.randint(1,13)if j==0 else rng.randint(-13,13)for j in range(3)]for i in range(m)] # all halo in same open halfspace, no enclosing tetra needed
   if generic(P,V):break
  T,parts,ct=glue(P,V,True);b,N,hist,sgns=polynomial_sign_bound(P,V);R=max(b,1000000)
  checks=[]
  for RR in (R,2*R):
   Y=P+[[RR*x for x in v]for v in V];S,Nc=ordinary(Y,True);assert S==T,(n,m,RR,sorted(T-S),sorted(S-T))
   # Explicit all determinant sign check (including parameter coefficient row).
   X=[[*p,1,dot(p,p)]for p in Y]+[[0,0,0,0,1]];assert [((a>0)-(a<0))for I in C(range(len(X)),5)for a in [det([X[i]for i in I])]]==sgns
   checks.append({'R':RR,'full_trace_count':len(S),'minimal_circuits':Nc})
  h=[0]*(n+m+1)
  for t in T:h[t.bit_count()]+=1
  q={'n':n,'m':m,'P':P,'V':V,'draws':it,'parts':parts,'mixed_system_circuits':ct,'polynomial_minors':N,'poly_bound':b,'degree_hist':hist,'trace_cardinality_hist':h,'all_trace_masks':sorted(T),'checks':checks};out.append(q);print('MATCH',n,m,parts,len(T),ct,N,h,flush=True,file=sys.stderr)
 print(json.dumps({'controls':out},indent=2,sort_keys=True))
if __name__=='__main__':main()
