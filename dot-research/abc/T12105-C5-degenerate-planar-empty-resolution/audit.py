import itertools as it, json, sys
from fractions import Fraction as F
def modrank(rows,p=1000000007):
 A=[[int(x.numerator)%p*pow(int(x.denominator),-1,p)%p for x in row] for row in rows]
 r=0;n=len(A[0])
 for c in range(n):
  j=next((j for j in range(r,len(A)) if A[j][c]),None)
  if j is None:continue
  A[r],A[j]=A[j],A[r];s=pow(A[r][c],-1,p);A[r]=[x*s%p for x in A[r]]
  for j in range(r+1,len(A)):
   if A[j][c]:
    s=A[j][c];A[j]=[(x-s*y)%p for x,y in zip(A[j],A[r])]
  r+=1
  if r==len(A):break
 return r
def det(M):
 n=len(M);v=F(0)
 for p in it.permutations(range(n)):
  z=F(1)
  for i,j in enumerate(p):z*=M[i][j]
  z*=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
  v+=z
 return v
def sg(x):return (x>0)-(x<0)
def norm2(p):return sum(x*x for x in p)
def rows(P,I):return [[1,*P[i],norm2(P[i])] for i in I]
def orient(P,I):return det([[1,*P[i]] for i in I])
def lift(P,I):return det(rows(P,I))
def diffrow(P,I):
 M=rows(P,I);r=[F(0)]*(2*len(P))
 for k,i in enumerate(I):
  for a in range(2):
   Q=[x[:] for x in M];Q[k]=[0,int(a==0),int(a==1),2*P[i][a]]
   r[2*i+a]=det(Q)
 return r
def sub(a,b):return [x-y for x,y in zip(a,b)]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def cross(a,b):return a[0]*b[1]-a[1]*b[0]
def angle_deriv(P,k,i,j): # opposite edge ij, vertex k
 r=sub(P[i],P[k]);s=sub(P[j],P[k]);cr=cross(r,s);dp=dot(r,s)
 # cotangent = dp/|cr|, α' = −sin² α cot'
 R=[F(0)]*(2*len(P))
 for l in (i,j,k):
  for a in range(2):
   unit=[int(a==0),int(a==1)];zero=[0,0]
   dr=unit if l==i else [-x for x in unit] if l==k else zero
   ds=unit if l==j else [-x for x in unit] if l==k else zero
   dp1=dot(dr,s)+dot(r,ds); cr1=cross(dr,s)+cross(r,ds)
   R[2*l+a]=-(dp1*abs(cr)-dp*sg(cr)*cr1)/(norm2(r)*norm2(s))
 return R
def audit(r):
 P=[tuple(map(F,p)) for p in r["P"]];U=[tuple(map(F,p)) for p in r["U"]];t=F(r["t"])
 n=len(P);P1=[tuple(x+t*y for x,y in zip(p,u)) for p,u in zip(P,U)]
 C3=list(it.combinations(range(n),3));C4=list(it.combinations(range(n),4))
 assert all(sg(orient(P,I))==sg(orient(P1,I)) for I in C3 if orient(P,I))
 empty=set()
 for I in C3:
  q=orient(P,I)
  if not q:continue
  vals=[q*lift(P,(*I,j)) if j not in I else 0 for j in range(n)]
  if min(vals)>=0:empty.add(tuple(j for j,x in enumerate(vals) if x==0))
 nontri={tuple(sorted(b["cell"])) for b in r["cells"]}
 assert nontri=={F for F in empty if len(F)>=4}
 C={};G=set();rows1=[]
 for b in r["cells"]:
  Z=b["cell"];H=dict(zip(Z,b["h"]))
  for I in it.combinations(sorted(Z),4):
   M=[[1,*P[i],H[i]] for i in I];D=det(M);rr=diffrow(P,I)
   assert sum(rr[2*i+a]*U[i][a] for i in range(n) for a in range(2))==D
   assert sg(lift(P1,I))==sg(D)!=0
   C[I]=sg(D);rows1.append(rr)
  G.update(tuple(sorted((Z[i],Z[(i+1)%len(Z)]))) for i in range(len(Z)))
 for Z in empty:
  if len(Z)==3:G.update(it.combinations(Z,2))
 E={};counts={}
 for T in r["triangles"]:
  assert any(set(T)<=set(F) for F in empty)
  for k in T:
   i,j=sorted(set(T)-{k});a=angle_deriv(P,k,i,j);e=(i,j)
   E[e]=[x+y for x,y in zip(E.get(e,[F(0)]*(2*n)),a)]
   counts[e]=counts.get(e,0)+1
 J=set(E)-G
 # Verify full lower ranks by nonzero minors over the prime field; exact upper bounds are the proved dimensions.
 assert modrank(list(E.values()))==2*n-4
 assert modrank([E[e] for e in J])==len(J)
 assert modrank(rows1)==len(J)
 # Edge bending derivative and exact incircle derivative comparison in actual geometry.
 for e in J:
  a,b=e;opp=[next(iter(set(T)-set(e))) for T in r["triangles"] if set(e)<=set(T)]
  assert len(opp)==2
  c,d=opp;cc=orient(P,(a,b,c));dd=orient(P,(a,b,d));assert cc*dd<0
  v=diffrow(P,(a,b,c,d));q=[x/cc for x in v]
  rr=angle_deriv(P,c,a,b)
  s=norm2(sub(P[a],P[c]))*norm2(sub(P[b],P[c]))/(cc*cc)
  assert all(x==-abs(dd)*s*y for x,y in zip(q,E[e]))
 nonzero=0
 for I in C4:
  z=sg(lift(P,I))
  if z:
   assert z==sg(lift(P1,I));nonzero+=1
 PG=[tuple(map(F,p)) for p in r["generic_P"]];W=[tuple(map(F,p)) for p in r["generic_W"]];t2=F(r["generic_step"])
 assert all(tuple(x+t2*y for x,y in zip(p,w))==z for p,w,z in zip(P1,W,PG))
 assert all(orient(PG,I) for I in C3) and all(sg(orient(PG,I))==sg(orient(P,I)) for I in C3 if orient(P,I))
 assert all(lift(PG,I) for I in C4) and all(sg(lift(PG,I))==sg(lift(P,I)) for I in C4 if lift(P,I))
 assert all(sg(lift(PG,I))==z for I,z in C.items())
 H=set(i for e,x in counts.items() if x==1 for i in e)
 c=r["counts"];assert c["delaunay_cells"]==len(empty) and c["diagonals"]==len(J) and c["nonsimplicial"]==len(nontri) and c["h"]==len(H) and c["local_signs"]==len(C) and c["original_nonzero_lifts"]==nonzero
 return {"n":n,"h":len(H),"empty_faces":len(empty),"nontri":len(nontri),"artificial":len(J),"angle_rank":2*n-4,"local_rank":len(J),"circuit_derivatives":len(C),"nonzero_lifts":nonzero,"affine":len(C3),"collinear":sum(not orient(P,I) for I in C3)}
if __name__=="__main__":print(json.dumps(audit(json.loads(sys.stdin.read())),sort_keys=True))
