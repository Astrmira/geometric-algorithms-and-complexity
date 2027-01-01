import math,itertools as it,json,hashlib,sys
from fractions import Fraction as Q
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def sub(a,b):return tuple(x-y for x,y in zip(a,b))
def add(a,b):return tuple(x+y for x,y in zip(a,b))
def mul(a,t):return tuple(t*x for x in a)
def avg(A):return tuple(sum(a[j] for a in A)/len(A) for j in range(len(A[0])))
def solve(A,b):
 n=len(b);M=[list(map(Q,a))+[Q(x)] for a,x in zip(A,b)]
 for j in range(n):
  i=next(i for i in range(j,n) if M[i][j]);M[i],M[j]=M[j],M[i];a=M[j][j];M[j]=[x/a for x in M[j]]
  for i in range(n):
   if i!=j:
    a=M[i][j];M[i]=[x-a*y for x,y in zip(M[i],M[j])]
 return [a[-1] for a in M]
def poly_mul(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]+=x*y
 return c
def support(S,d):
 f=[1]
 for i in S:
  a=i+1;f=poly_mul(f,[a*a,-2*a,1])
 return tuple([-x for x in f[1:]]+[0]*(d-len(f)+1))
def gram(U):return [[dot(u,v) for v in U] for u in U]
def lin(U,a,d):return tuple(sum(u[j]*x for u,x in zip(U,a)) for j in range(d))
def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    b=A[j][k]*a-A[j][i]*A[i][k];assert b%D==0;A[j][k]=b//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def bank(n,d,facets,name):
 F={tuple(sorted(s)) for s in facets};L={S for T in F for j in range(len(T)+1) for S in it.combinations(T,j)}
 assert all((i,) in L for i in range(n))
 assert d>=2*max(map(len,F))
 missing=[]
 for k in range(2,min(n,max(map(len,F))+1)+1):
  for T in it.combinations(range(n),k):
   if T not in L and all(T[:j]+T[j+1:] in L for j in range(k)):missing.append(T)
 assert all(T in L or any(set(U)<=set(T) for U in missing) for k in range(n+1) for T in it.combinations(range(n),k))
 P=[tuple(Q((i+1)**j) for j in range(1,d+1)) for i in range(n)]
 U={S:support(S,d) for S in L if S}
 maxnorm=max(sum(abs(x) for x in u) for u in U.values());delta=Q(1,2*n*d*(maxnorm+1))
 cages=[]
 for T in missing:
  b=avg([P[i] for i in T]);C=[]
  for j in range(d):C.append(tuple(x+(delta if i==j else 0) for i,x in enumerate(b)))
  C.append(tuple(x-delta for x in b));I=list(range(len(P),len(P)+d+1));P+=C;cages.append((T,I))
 if not cages:P.append(tuple(Q(10**8) for _ in range(d)))
 # All desired faces separated from every base cage.
 if cages:
  for S,u in U.items():
   h=dot(u,P[S[0]]);assert all(dot(u,p)==h if i in S else dot(u,p)<h for i,p in enumerate(P))
 # integer normalization, then a uniformly GP parameter perturbation
 scale=math.lcm(*(x.denominator for p in P for x in p))
 B=[tuple(int(x*scale) for x in p) for p in P];V=[tuple((i+1)**j for j in range(1,d+1)) for i in range(len(P))]
 H=max(1,max(abs(x) for p in B+V for x in p));B0=max(1,2*H,4*d*H*H);coef=math.factorial(d+2)*B0**(d+2)
 M=1<<(2*coef+2).bit_length();assert M>2*coef+2
 attempts=0
 while True:
  QP=[tuple(Q(b)+Q(v,M) for b,v in zip(p,z)) for p,z in zip(B,V)];bad=False;balls=[];min_power=None;mi=0;checks=0
  for S,u0 in sorted(U.items()):
   s0=QP[S[0]];u0=tuple(map(Q,u0));D=[sub(QP[i],s0) for i in S[1:]];G=gram(D)
   u=sub(u0,lin(D,solve(G,[dot(v,u0) for v in D]),d))
   assert all(dot(v,u)==0 for v in D)
   c0=add(s0,lin(D,solve(G,[dot(v,v)/2 for v in D]),d))
   # support direction and real circumsphere for this exact perturbed face
   assert all(dot(sub(QP[i],s0),u)==0 for i in S)
   al=[(i,2*dot(u,sub(s0,p))) for i,p in enumerate(QP) if i not in S]
   if any(a<=0 for i,a in al):
    bad=True;break
   old=[(i,dot(sub(QP[i],c0),sub(QP[i],c0))-dot(sub(s0,c0),sub(s0,c0)),a) for i,a in al]
   lam=max(1,1+max((math.ceil(-b/a) for _,b,a in old),default=0));c=add(c0,mul(u,lam));R2=dot(sub(c,s0),sub(c,s0));assert R2>0
   powers=[dot(sub(c,p),sub(c,p))-R2 for p in QP]
   assert all(v==0 if i in S else v>0 for i,v in enumerate(powers))
   val=min(v for i,v in enumerate(powers) if i not in S);min_power=val if min_power is None else min(min_power,val);checks+=len(QP);balls.append({"labels":S,"center":[str(x) for x in c],"R2":str(R2),"min_exterior_power":str(val)})
  if bad:
   M*=2;attempts+=1;continue
  margins=[];minw=None;minvar=None
  for T,I in cages:
   b=avg([QP[i] for i in T]);A=[sub(QP[i],QP[I[0]]) for i in I[1:]]
   w=solve([[a[j] for a in A] for j in range(d)],sub(b,QP[I[0]]));w=[1-sum(w)]+w
   if not all(x>0 for x in w):bad=True;break
   assert all(sum(x*QP[i][j] for x,i in zip(w,I))==b[j] for j in range(d))
   var=sum(dot(sub(QP[i],b),sub(QP[i],b)) for i in T)/len(T)
   cagevar=sum(x*dot(sub(QP[i],b),sub(QP[i],b)) for x,i in zip(w,I));gap=var-cagevar
   if gap<=0:bad=True;break
   minw=min(w) if minw is None else min(minw,min(w));minvar=gap if minvar is None else min(minvar,gap);margins.append({"T":T,"blue":I,"weights":[str(x) for x in w],"gap":str(gap)})
  if bad:
   M*=2;attempts+=1;continue
  break
 # Exact integer stock after multiplying QP by M; metadata permits independent replay.
 X=[tuple(M*b+v for b,v in zip(p,z)) for p,z in zip(B,V)]
 payload=json.dumps(X,separators=(",",":"))
 # Independent small-dimensional GP checks when feasible, and all red determinants.
 gp=0
 for k in (min(d+1,n),min(d+2,n)):
  for I in it.combinations(range(n),k):
   if k<=d+1:A=[[1]+list(X[i][:k-1]) for i in I]
   else:A=[[1]+list(X[i])+[dot(X[i],X[i])] for i in I]
   assert det(A)!=0;gp+=1
 topo={}
 if name=="RP2":
  edges=sorted(S for S in L if len(S)==2);triangles=sorted(S for S in L if len(S)==3);E=[e for e in edges if 0 not in e]
  assert len(E)==len(triangles)==10
  # star at 0 spans tree; eliminate it to obtain the integral cycle basis
  R=[]
  for e in E:
   row=[]
   for a,b,c in triangles:row.append((1 if e in [(b,c),(a,b)] else -1 if e==(a,c) else 0))
   R.append(row)
  determinant=det(R);assert abs(determinant)==2
  for e in edges:assert sum(set(e)<=set(f) for f in triangles)==2
  for i in range(n):
   ee=[tuple(x for x in f if x!=i) for f in triangles if i in f];vv=set(sum((list(e) for e in ee),[]));assert len(vv)==5 and all(sum(x in e for e in ee)==2 for x in vv)
  topo={"vertices":n,"edges":len(edges),"triangles":len(triangles),"cycle_basis_boundary":R,"determinant":determinant,"H1":"Z/2","H2":"0"}
 # To keep packet compact, return hashes of complete exact ordinary sphere/cage checks.
 native={"balls":balls,"cages":margins}
 s=json.dumps(native,sort_keys=True,separators=(",",":"))
 if '--coordinates' in sys.argv:print(name+' coordinates '+payload,file=sys.stderr)
 if '--witnesses' in sys.argv:print(name+' witnesses '+s,file=sys.stderr)
 return {"name":name,"d":d,"red":n,"blue":len(P)-n,"facets":sorted(F),"minimum_nonfaces":missing,"total_nonempty_faces":len(U),"site_sha256":hashlib.sha256(payload.encode()).hexdigest(),"native_sha256":hashlib.sha256(s.encode()).hexdigest(),"scale":str(scale),"delta":str(delta),"H":str(H),"M":str(M),"M_bits":M.bit_length(),"coefficient_bound_digits":len(str(coef)),"extra_doublings":attempts,"actual_sphere_checks":checks,"positive_cage_weights":sum(len(c["weights"]) for c in margins),"positive_cage_gaps":len(margins),"red_determinants":gp,"min_power_positive":min_power>0,"min_cage_weight_positive":minw is None or minw>0,"min_cage_gap_positive":minvar is None or minvar>0,"topology":topo}
res=[]
res.append(bank(5,4,[(i,(i+1)%5) for i in range(5)],"cycle"))
F=[[int(c)-1 for c in x] for x in ["123","124","135","146","156","236","245","256","345","346"]]
res.append(bank(6,6,F,"RP2"))
print(json.dumps({"banks":res},sort_keys=True))