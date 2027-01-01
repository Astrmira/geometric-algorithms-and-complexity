import math,itertools as it,random,json
def det(A):
 A=[list(a) for a in A];n=len(A);sg=1;D=1
 if not n:return 1
 for i in range(n-1):
  j=next((j for j in range(i,n) if A[j][i]),None)
  if j is None:return 0
  if i!=j:A[i],A[j]=A[j],A[i];sg=-sg
  a=A[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=A[j][k]*a-A[j][i]*A[i][k];assert v%D==0;A[j][k]=v//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def partitions(S):
 if not S:yield ();return
 a=S[0]
 for Q in partitions(S[1:]):
  yield ((a,),)+Q
  for j in range(len(Q)):
   B=tuple(sorted((a,)+Q[j]));yield Q[:j]+(B,)+Q[j+1:]
def rows(P):
 n=len(P);d=len(P[0]);return {(i,j):tuple(2*(P[i][k]-P[j][k]) for k in range(d))+(dot(P[j],P[j])-dot(P[i],P[i]),) for i,j in it.combinations(range(n),2)}
def fullrank(A,k):
 if k==0:return True
 return any(det([[A[i][j] for j in J] for i in I]) for I in it.combinations(range(len(A)),k) for J in it.combinations(range(len(A[0])),k))
def generic(P):
 d=len(P[0]);n=len(P);R=rows(P);r=0
 for B in partitions(tuple(range(n))):
  A=[R[tuple(sorted((J[0],x)))] for J in B for x in J[1:]]
  f=len(A)
  if f<=d:assert fullrank([a[:-1] for a in A],f)
  else:assert fullrank(A,d+1)
  r+=1
 return r
def normal(A):return tuple((-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(len(A)+1))
def orders(P):
 n=len(P);d=len(P[0]);D=rows(P);keys=list(D);R=list(D.values())+[(0,)*d+(1,)];ids={k:j for j,k in enumerate(keys)}
 rays=set();anchors=0
 # full-dimensional cone strict test via all oriented extremal rays in homogeneous space;
 # all R span dimension d+1 in chosen n>=d+1 banks
 assert fullrank(R,d+1)
 for I in it.combinations(R,d):
  z=normal(I)
  if any(z):
   g=math.gcd(*z);z=tuple(x//g for x in z);rays.add(z);rays.add(tuple(-x for x in z));anchors+=1
 Z=[[dot(z,r) for r in R] for z in sorted(rays)];plus=[0]*len(R);minus=[0]*len(R);mask=(1<<len(Z))-1
 for i,z in enumerate(Z):
  for j,v in enumerate(z):
   if v>0:plus[j]|=1<<i
   elif v<0:minus[j]|=1<<i
 out=[]
 for O in it.permutations(range(n)):
  # R_ij equals h_j(c)-h_i(c) with c normalized by last coord=1.
  L=[(len(R)-1,1)]+[(ids[tuple(sorted((i,j)))],1 if i<j else -1) for i,j in zip(O,O[1:])]
  possible=mask
  for j,s in L:possible&=mask^(minus[j] if s>0 else plus[j])
  if possible and all(possible&(plus[j] if s>0 else minus[j]) for j,s in L):out.append(O)
 return out,anchors,len(rays)
def stirling(n):
 A=[[0]*(n+1) for _ in range(n+1)];B=[[0]*(n+1) for _ in range(n+1)];A[0][0]=B[0][0]=1
 for i in range(1,n+1):
  for k in range(1,i+1):
   A[i][k]=A[i-1][k-1]+(i-1)*A[i-1][k];B[i][k]=B[i-1][k-1]+k*B[i-1][k]
 return A,B
def braid(b,d):
 if d<0:return 0
 A,B=stirling(b)
 return sum(A[b][max(0,b-d):])
def formula(d,n,L):
 A,B=stirling(max(n,L));return sum(math.comb(n,s)*math.comb(L,m)*B[s][m]*sum(A[m][max(0,s-d):m+1]) for s in range(min(n,d+L)+1) for m in range(min(L,s)+1))
def hist(x,G,L):return tuple(tuple(sum(x[j]==s for j in g) for s in range(L+1)) for g in G)
def colored_bound(G,d,L):
 n=sum(map(len,G));C=[None]*n
 for i,g in enumerate(G):
  for j in g:C[j]=i
 ans=0;by=0
 for s in range(min(n,d+L)+1):
  for S in it.combinations(range(n),s):
   for P in partitions(S):
    b=len(P)
    if b>L or s-b>d or any(len({C[i] for i in B})!=len(B) for B in P):continue
    ans+=math.comb(L,b)*braid(b,d-s+b);by+=1
 return ans,by
def direct_shatter(W,G,L):
 n=sum(map(len,G));copies=[(i,l) for l in range(1,L+1) for i in range(n)]
 C=[[j+n*(l-1) for j in g] for l in range(1,L+1) for g in G]
 W=[sum((1<<a) for a,(i,l) in enumerate(copies) if x[i]<l) for x in W]
 sh=0;checks=0
 for J in it.product(*[[-1]+g for g in C]):
  S=tuple(x for x in J if x>=0)
  if len({copies[i][0] for i in S})!=len(S):continue
  M=sum(1<<i for i in S);sh+=len({x&M for x in W})==2**len(S);checks+=1
 return sh,checks

def predicted(P,V):
 n=len(P);d=len(P[0]);# actual symmetric microstock p±epsilon v
 # build generic strict cone checker from exact anchor arrangement and mandatory equations
 def cone_checker(rows,mandatory,inequalities_dimension=None):
  total=len(rows[0]);d=total-1;M=tuple(rows[j] for j in mandatory);rest=[j for j in range(len(rows)) if j not in mandatory]
  rays=set()
  for J in it.combinations(rest,d-len(M)):
   w=normal(M+tuple(rows[j] for j in J))
   if any(w):
    g=math.gcd(*w);w=tuple(x//g for x in w);rays.add(w);rays.add(tuple(-x for x in w))
  Z=[[dot(w,a) for a in rows] for w in sorted(rays)];plus=[0]*len(rows);minus=[0]*len(rows);mask=(1<<len(Z))-1
  for i,row in enumerate(Z):
   for j,v in enumerate(row):
    if v>0:plus[j]|=1<<i
    elif v<0:minus[j]|=1<<i
  def test(L):
   v=mask
   for j,s in L:v&=mask^(minus[j] if s>0 else plus[j])
   return v!=0 and all(v&(plus[j] if s>0 else minus[j]) for j,s in L)
  return test,len(rays)
 # coefficients u_x...,s,t1,t2
 rows1=[tuple(p)+(dot(p,p),1 if l==0 else 0,1 if l==1 else 0) for i,p in enumerate(P) for l in (0,1)]+[(0,)*d+(1,0,0),(0,)*d+(0,-1,1)]
 # coefficients u_x...,s,t,lambda
 H=[tuple(p)+(dot(p,p),1,0) for p in P];D=[tuple(v)+(2*dot(p,v),0,0) for p,v in zip(P,V)]
 rows2=H+[(0,)*d+(1,0,0),(0,)*d+(0,0,1)]
 # rows indices n+2+3i: D_i, D_i-lambda, -D_i-lambda
 for w in D:rows2.extend([w,w[:-1]+(-1,),tuple(-x for x in w[:-1])+(-1,)])
 bank1={};bank2={};out=set();raycount=0;tests=0
 types=[(0,0),(0,1),(0,2),(1,1),(1,2),(2,2)]
 for S in it.product(types,repeat=n):
  if (0,2) not in S:
   M=tuple(2*i+(1 if s==(1,2) else 0) for i,s in enumerate(S) if s in [(0,1),(1,2)])
   if M not in bank1:
    bank1[M],z=cone_checker(rows1,M);raycount+=z
   L=[(2*n,-1),(2*n+1,1)]
   for i,s in enumerate(S):
    if s==(0,0):L+=[(2*i,1),(2*i+1,1)]
    elif s==(0,1):L.append((2*i+1,1))
    elif s==(1,1):L+=[(2*i,-1),(2*i+1,1)]
    elif s==(1,2):L.append((2*i,-1))
    elif s==(2,2):L+=[(2*i,-1),(2*i+1,-1)]
   assert fullrank([rows1[j] for j in M+tuple(j for j,s in L)],d+3)
   tests+=1
   if bank1[M](L):out.add(S)
  else:
   F=tuple(i for i,s in enumerate(S) if s not in [(0,0),(2,2)])
   if F not in bank2:
    bank2[F],z=cone_checker(rows2,F);raycount+=z
   A=[i for i in F if S[i]==(1,1)];B=[i for i in F if S[i]==(0,2)];C=[i for i in F if S[i] in [(0,1),(1,2)]]
   L=[(n,-1),(n+1,1)]+[(i,1 if s==(0,0) else -1) for i,s in enumerate(S) if i not in F]
   for i in A:L+=[(n+2+3*i+1,-1),(n+2+3*i+2,-1)]
   assert fullrank([rows2[j] for j in F+tuple(j for j,s in L)],d+3)
   for sign in it.product((-1,1),repeat=len(B)+len(C)):
    LL=L+[(n+2+3*i+(1 if z>0 else 2),1) for i,z in zip(B,sign)]+[(n+2+3*i,z) for i,z in zip(C,sign[len(B):])]
    tests+=1
    if bank2[F](LL):out.add(S);break
 return out,raycount,tests
def actual(P,V,E):
 G=[[2*i,2*i+1] for i in range(len(P))];X=[tuple(E*x+z*y for x,y in zip(p,v)) for p,v in zip(P,V) for z in (-1,1)]
 O,a,b=orders(X);H=set();W=set();cuts=list(it.combinations_with_replacement(range(len(X)+1),2))
 for o in O:
  for S in cuts:
   x=[0]*len(X)
   for k,j in enumerate(o):x[j]=sum(k>=i for i in S)
   W.add(tuple(x));H.add(tuple(tuple(sorted((x[i],x[j]))) for i,j in G))
 assert len(W)==formula(len(P[0]),len(X),2),(P,V,E,len(W),formula(len(P[0]),len(X),2))
 return H,len(W),len(O),a
def summarize(S):
 return {"histograms":len(S),"no02":sum((0,2) not in s for s in S),"allcontact02":sum((0,2) in s and all(x not in [(0,0),(2,2)] for x in s) for s in S),"midmacro_profiles":dict(__import__('collections').Counter(sum(t not in [(0,0),(2,2)] for t in s) for s in S if (0,2) in s))}
P=[[5,0],[0,5],[-3,-4]];V=[[1000*(r*x-T*y)+a,1000*(r*y+T*x)+b] for (x,y),r,T,(a,b) in zip(P,[1,2,3],[300,200,100],[(13,29),(-37,11),(19,-23)])]
out=[]
for P,V in [(P,V),([[12,-7],[1,2],[15,11],[-10,-10]],[[61,13],[-59,-71],[-63,-68],[-19,52]]),([[9,9,4],[-2,-12,-1],[-2,7,0],[-7,-15,-7]],[[7,2,-1],[8,7,0],[8,2,-4],[-7,5,4]])]:
 S,r,t=predicted(P,V)
 for E in (2**48,2**49):
  H,m,o,a=actual(P,V,E);assert S==H,(len(S),len(H),S-H,H-S)
  p=summarize(H);p.update({"d":len(P[0]),"P":P,"V":V,"E":E,"labels":m,"orders":o,"macro_rays":r,"feas_tests":t,"actual_ray_anchors":a});out.append(p)
print(json.dumps({"banks":out},sort_keys=True))