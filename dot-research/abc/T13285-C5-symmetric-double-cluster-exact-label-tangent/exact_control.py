import itertools as it,math,json,random,collections as co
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
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def h(a):return tuple(a)+(dot(a,a),1)
def ranknormal(A):
 return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(len(A)+1))
def all_patterns(rows,mandatory,pole,allow_zero):
 # Rows are homogeneous affine score normal vectors of common d+2 size.
 # Every r+1 row subset containing mandatory is independent.
 r=len(rows[0])-1;n=len(rows);rest=tuple(i for i in range(n) if i not in mandatory)
 out=set();anchors=0;checks=0
 if n<=r:
  # all rows independent, hence every required sign assignment is possible
  for v in it.product(*[(0,) if i in mandatory else (-1,) if i==pole else (-1,0,1) if i in allow_zero else (-1,1) for i in range(n)]):out.add(v)
  return out,anchors,checks
 for J in it.combinations(rest,r-len(mandatory)):
  I=mandatory+J;w=ranknormal([rows[i] for i in I]);assert any(w);z=[dot(w,a) for a in rows];assert all((v==0)==(i in I) for i,v in enumerate(z));anchors+=1
  for sg in (-1,1):
   if sg*z[pole]>0:continue
   y=[(sg*v>0)-(sg*v<0) for v in z]
   for b in it.product(*[(-1,) if i==pole else (-1,0,1) if i in allow_zero else (-1,1) for i in J]):
    a=y[:]
    for i,v in zip(J,b):a[i]=v
    assert a[pole]==-1;out.add(tuple(a));checks+=1
 return out,anchors,checks
def predict(P,V):
 n=len(P);d=len(P[0]);r=d+1;H=[h(a) for a in P];pole=(0,)*d+(1,0);D=[tuple(v)+(2*dot(v,p),0) for v,p in zip(V,P)]
 expected=set();hist=co.Counter();all_macro=0;counts=co.Counter();ann=0;checks=0;contactcells=0
 for f in range(min(n,r)+1):
  for F in it.combinations(range(n),f):
   free=list(range(n+1,n+1+len(F)));rows=H+[pole]+[D[i] for i in F]
   arr,a,c=all_patterns(rows,F,n,set(free));ann+=a;checks+=c
   macro=co.defaultdict(set)
   for s in arr:
    full=tuple(i for i in range(n) if s[i]>0)
    dsign=tuple(s[j] for j in free);macro[full].add(dsign)
    if 0 not in dsign:
     tr=tuple(sorted([2*i+b for i in full for b in (0,1)]+[2*i+(v>0) for i,v in zip(F,dsign)]));expected.add(tr)
   all_macro+=len(macro)
   for full,signs in macro.items():
    strict=sum(0 not in s for s in signs);J={tuple(i for i,x in enumerate(s) if x==0) for s in signs}
    assert strict==len(J),(F,full,signs)
    contactcells+=len(J);hist[(f,strict)]+=1;counts[f]+=strict
 assert all_macro==sum(math.comb(n,j)*2**j for j in range(min(n,r)+1)) # each singleton/full occupancy macro arrangement count e_r(2)
 assert len(expected)==sum(math.comb(2*n,j) for j in range(min(2*n,r)+1))
 assert counts=={f:math.comb(n,f)*sum(math.comb(n,t) for t in range(min(n,r-f)+1)) for f in range(min(n,r)+1)}
 return expected,{"parent_macros":all_macro,"multiplicity_by_partial":{str(f)+":"+str(k):v for (f,k),v in sorted(hist.items())},"label_count_by_partial":dict(counts),"tangent_anchor_count":ann,"tangent_assignment_checks":checks,"tangent_contact_patterns":contactcells}
def actual(P,V,E):
 n=len(P);d=len(P[0]);C=[tuple(E*x+sg*y for x,y in zip(p,v)) for p,v in zip(P,V) for sg in (-1,1)];rows=[h(x) for x in C]+[(0,)*d+(1,0)];s,a,c=all_patterns(rows,(),2*n,set());return {tuple(i for i in range(2*n) if z[i]>0) for z in s},a,c,C
rng=random.Random(734911)
out=[]
for d,n in [(1,5),(2,5),(2,7),(3,5),(3,7),(3,8),(4,6)]:
 for q in range(100):
  P=[tuple(rng.randrange(-10,11) for _ in range(d)) for i in range(n)];V=[tuple(rng.randrange(-15,16) for _ in range(d)) for i in range(n)]
  try:T,pred=predict(P,V)
  except AssertionError:continue
  for exp in (12,20,32):
   E=2**exp
   try:B,a,c,C=actual(P,V,E)
   except AssertionError:continue
   if B==T:break
  else:continue
  # smaller perturbation exact replay independently
  B2,a2,c2,C2=actual(P,V,2*E);assert B2==T
  # For 16 points (d=3,n=8), exact safe-five count, not claiming extremal.
  safe=None
  if d==3 and n==8:
   triples={x for x in T if len(x)==3};safe=[S for S in it.combinations(range(2*n),5) if not any(U in triples for U in it.combinations(S,3))]
   safe={"triple_traces":len(triples),"safe_fives":len(safe)}
  out.append({"d":d,"n":n,"parents":P,"directions":V,"E":E,"actual_labels":len(T),"actual_anchors":a+a2,"actual_sign_checks":c+c2,"pred":pred,"safe5":safe});break
 else:raise ValueError("no bank")
print(json.dumps({"banks":out},sort_keys=True))