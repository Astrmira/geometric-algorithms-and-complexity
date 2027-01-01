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

def independent(A):
 if not A:return True
 return any(det([[a[j] for j in J] for a in A])!=0 for J in it.combinations(range(len(A[0])),len(A)))
def GP(P,d):
 H=[h(p) for p in P];pole=(0,)*d+(1,0)
 for k in range(1,min(len(P),d+2)+1):
  for J in it.combinations(H,k):
   assert independent(J)
   if k<=d+1:assert independent(J+(pole,))
def forest(edges,m):
 p=list(range(m))
 def root(x):
  while p[x]!=x:x=p[x]
  return x
 for a,b in edges:
  a=root(a);b=root(b)
  if a==b:return False
  p[a]=b
 return True
def data(P,V):
 d=len(P[0]);H=[h(p) for p in P];pole=(0,)*d+(1,0);D=[]
 for p,W in zip(P,V):
  D.append({(a,b):tuple(W[a][j]-W[b][j] for j in range(d))+(2*dot(p,tuple(W[a][j]-W[b][j] for j in range(d))),0) for a,b in it.combinations(range(len(W)),2)})
 return H,pole,D
def generic(P,V):
 d=len(P[0]);n=len(P);H,pole,D=data(P,V);GP(P,d)
 for W in V:GP(W,d)
 checks=0
 for k in range(1,min(n,d+2)+1):
  for J in it.combinations(range(n),k):
   for pi in (0,1):
    cap=d+2-k-pi
    if cap<0:continue
    if k==1 and not pi:cap=min(cap,d)
    L=[[(E,tuple(D[i][e] for e in E)) for j in range(min(cap,len(V[i])-1)+1) for E in it.combinations(D[i],j) if forest(E,len(V[i]))] for i in J]
    for v in it.product(*L):
     if sum(len(a[0]) for a in v)>cap:continue
     R=[H[i] for i in J]+([pole] if pi else [])+[x for a in v for x in a[1]]
     assert independent(R);checks+=1
 return checks
def ordinary(P,d):
 rows=[h(p) for p in P]+[(0,)*d+(1,0)];n=len(P)
 s,a,c=all_patterns(rows,(),n,set());return {tuple(i for i in range(n) if w[i]>0) for w in s},a,c
def macro_rays(P,V,F):
 H,pole,D=data(P,V);n=len(P);d=len(P[0]);r=d+1
 M=tuple(H[i] for i in F);rows=[H[i] for i in range(n) if i not in F]+[tuple(pole)]
 ids={("H",i):j for j,i in enumerate(i for i in range(n) if i not in F)};pol=len(rows)-1
 for i in F:
  for e,w in D[i].items():ids[(i,e)]=len(rows);rows.append(w)
 rays=set()
 for J in it.combinations(range(len(rows)),r-len(F)):
  W=ranknormal(M+tuple(rows[j] for j in J))
  if not any(W):continue
  g=math.gcd(*W);W=tuple(x//g for x in W);rays.add(W);rays.add(tuple(-x for x in W))
 Z=[[dot(w,a) for a in rows] for w in sorted(rays)];mask=(1<<len(Z))-1;plus=[0]*len(rows);minus=[0]*len(rows)
 for i,row in enumerate(Z):
  for j,x in enumerate(row):
   if x>0:plus[j]|=1<<i
   if x<0:minus[j]|=1<<i
 def feasible(A,W):
  L=[(pol,-1)]+[(ids["H",i],1 if i in A else -1) for i in range(n) if i not in F]
  for i,S in zip(F,W):
   for a,b in D[i]:
    if (a in S)!=(b in S):L.append((ids[i,(a,b)],1 if a in S else -1))
  poss=mask
  for j,s in L:poss&=mask^(minus[j] if s>0 else plus[j])
  return poss!=0 and all(poss&(plus[j] if s>0 else minus[j]) for j,s in L)
 return feasible,len(Z)
def predict(P,V):
 n=len(P);d=len(P[0]);r=d+1;starts=[0]
 for W in V:starts.append(starts[-1]+len(W))
 T=set();macroT=set();tests=0;rays=0
 for f in range(min(n,r)+1):
  for F in it.combinations(range(n),f):
   fun,q=macro_rays(P,V,F);rays+=q
   other=[i for i in range(n) if i not in F];choices=[[set(S) for k in range(1,len(V[i])) for S in it.combinations(range(len(V[i])),k)] for i in F]
   for a in range(len(other)+1):
    for A in it.combinations(other,a):
     for W in it.product(*choices):
      tests+=1
      if fun(set(A),W):
       s=tuple(sorted([j for i in A for j in range(starts[i],starts[i+1])]+[starts[i]+j for i,S in zip(F,W) for j in S]))
       macroT.add(s);T.add(s)
 micro=set()
 for i,W in enumerate(V):
  s,_,_=ordinary(W,d)
  for S in s:micro.add(tuple(starts[i]+j for j in S))
 T|=micro
 assert len(T)==sum(math.comb(starts[-1],j) for j in range(min(r,starts[-1])+1))
 return T,{"macro":len(macroT),"micro":len(micro),"micro_only":[list(S) for S in sorted(micro-macroT)],"ray_count":rays,"strict_feasibility_tests":tests}
rng=random.Random(561313)
out=[]
for d,sizes,interior in [(1,[3,2,2],False),(2,[4,2,2],True),(2,[3,2,3,1,2],False),(3,[5,2,2,2],True),(3,[3,3,2,1,3],False),(4,[3,2,2,1,2],False)]:
 n=len(sizes);N=sum(sizes)
 for q in range(100):
  P=[tuple(rng.randrange(-10,11) for _ in range(d)) for i in range(n)];V=[[tuple(rng.randrange(-12,13) for _ in range(d)) for a in range(m)] for m in sizes]
  if interior:
   # simplex containing the origin strictly, plus interior origin; perturb outer vertices by random small integers.
   W=[tuple(10*(a==j)+rng.randrange(-1,2) for j in range(d)) for a in range(d)]+[tuple(-10+rng.randrange(-1,2) for j in range(d)),(0,)*d];V[0]=W
  try:g=generic(P,V)
  except AssertionError:continue
  T,pred=predict(P,V)
  if interior:assert [d+1] in pred["micro_only"]
  for exp in (12,20,32):
   E=2**exp;C=[tuple(E*x+y for x,y in zip(p,v)) for p,W in zip(P,V) for v in W]
   try:B,a,c=ordinary(C,d)
   except AssertionError:continue
   if B==T:break
  else:continue
  C2=[tuple(2*E*x+y for x,y in zip(p,v)) for p,W in zip(P,V) for v in W]
  B2,a2,c2=ordinary(C2,d);assert B2==T
  out.append({"d":d,"parents":P,"microstocks":V,"sizes":sizes,"N":N,"E":E,"GP_mixed_rows_checks":g,"prediction":pred,"strict_label_count":len(T),"actual_anchor_count":a+a2,"actual_assignment_checks":c+c2})
  break
 else:raise ValueError("bank failed")
print(json.dumps({"banks":out},sort_keys=True))