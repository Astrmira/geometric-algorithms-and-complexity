from pathlib import Path
from itertools import combinations
from functools import lru_cache
import json,sys,collections
from build import T,MASKS,B,TM
from geometry import cr
P=Path(__file__).resolve().parent

def read(cnf):
 f=Path(cnf);D=json.loads(f.with_suffix('.vars.json').read_text());V={tuple(k):i+1 for i,k in enumerate(D['vars'])}
 M=json.loads(f.with_suffix('.model.json').read_text())['model'];m={abs(x):x>0 for x in M};n=D['n']
 mask={(i,j):next(t for t in range(7)if m[V['m',i,j,t]])for i,j in combinations(range(n),2)}
 H=list(combinations(range(6),2));W=[[cr(h[a],h[b])for a,b in H]for _,_,h in T];A=[k for k in range(15)if len({w[k]for w in W})>1];idx={tuple(w[k]>0 for k in A):i for i,w in enumerate(W)}
 typ=[idx[tuple(m[V['chord',i,k]]for k in A)]for i in range(n)]if D['typestrong']else None
 S={(i,j,k):1 if m[V['chi',i,j,k]]else-1 for i,j,k in combinations(range(n),3)}
 return n,mask,typ,S

def chiro(n,mask,typ,S):
 N=n+6;C=[0]*(N*N*N)
 for i,j,k in combinations(range(N),3):
  if k<6:s=1
  elif j<6:s=cr(T[typ[k-6]][2][i],T[typ[k-6]][2][j])
  elif i<6:s=-1 if B[mask[j-6,k-6]]>>i&1 else 1
  else:s=S[i-6,j-6,k-6]
  assert s in(-1,1)
  C[(i*N+j)*N+k]=s;C[(j*N+k)*N+i]=s;C[(k*N+i)*N+j]=s
  C[(j*N+i)*N+k]=-s;C[(k*N+j)*N+i]=-s;C[(i*N+k)*N+j]=-s
 return lambda i,j,k:C[(i*N+j)*N+k]
def audit(n,mask,typ,S):
 print('mask frequencies',collections.Counter(MASKS[t]for t in mask.values()),flush=True)
 print('H-type frequencies',collections.Counter(T[t][:2]for t in typ),flush=True)
 C=chiro(n,mask,typ,S);N=n+6
 gp=[];ac=[];rad=[];inrad=[]
 for a in range(N):
  U=[x for x in range(N)if x!=a]
  for b,c,d,e in combinations(U,4):
   x=C(a,b,c)*C(a,d,e);y=-C(a,b,d)*C(a,c,e);z=C(a,b,e)*C(a,c,d)
   if x==y==z:gp.append((a,b,c,d,e))
  if a<6:
   for b,c,d in combinations(U,3):
    if C(a,b,c)==C(a,c,d)==C(a,d,b):rad.append((a,b,c,d))
  else:
   # Actual canonical signed rays from each inner pivot, using h type to define sign of H rays,
   # and projection order signs on the forward interior ray lines.
   # Every signed direction should fit canonical halfcircle just after H3 ray.
   h=T[typ[a-6]][2]
   def e(b):return (-1 if h[b]%2 else 1)if b<6 else(-1 if b<a else 1)
   def s(b,c):return e(b)*e(c)*C(a,b,c)
   for b,c,d in combinations(U,3):
    if s(b,c)==s(c,d)==s(d,b):inrad.append((a,b,c,d))
 for Q in combinations(range(N),4):
  z=[(-1)**i*C(*(Q[:i]+Q[i+1:]))for i in range(4)]
  if abs(sum(z))==4:ac.append(Q)
 print('GP sign relation violations',len(gp),'acyclic circuit violations',len(ac),'outer radial cycles',len(rad),'inner canonical radial cycles',len(inrad),flush=True)
 # true-anchor module test on abstract signs, no real geometry claim
 def mod(l,r):
  return all(len({C(i,j,p)for p in range(l,r)})==1 for i,j in combinations([i for i in range(N)if not l<=i<r],2))
 good={(l,r):mod(l,r)for l in range(6,N)for r in range(l+1,N+1)}
 @lru_cache(None)
 def binary(l,r,relaxed=False):
  if r-l==1:return True
  if not(relaxed and(l,r)==(6,N))and not good[l,r]:return False
  return any(binary(l,a)and binary(a,r)for a in range(l+1,r))
 pbin=binary(6,N,True);tri=[]
 for i,j in combinations(range(7,N),2):
  if binary(6,i)and binary(i,j)and binary(j,N):
   g=[mask[a-6,b-6]for a,b in combinations((6,i,j),2)]
   if all(MASKS[x][1]-MASKS[x][0]==3 for x in g):tri.append(((i,j),g))
 print('proper-binary abstract tree?',pbin,'balanced macro ternary partitions',tri[:10],flush=True)
 return {'gp_violations':gp,'acyc_violations':ac,'outer_radial_cycles':rad,'inner_radial_cycles':inrad,'proper_binary':pbin,'balanced_ternary':tri}
if __name__=='__main__':
 n,mask,typ,S=read(sys.argv[1]);print('actual realization NOT established; analyzing abstract SAT relaxation')
 R=audit(n,mask,typ,S)
 Path(sys.argv[1]).with_suffix('.analysis.json').write_text(json.dumps(R)+'\n')
