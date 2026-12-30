import itertools,math,json,os
from fractions import Fraction as Q
assert __debug__
DIR=os.path.dirname(os.path.abspath(__file__))
def mask(K):return sum(1<<i for i in K)
PERM={}
for n in range(1,6):
    PERM[n]=[(p,(-1 if sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))%2 else 1)) for p in itertools.permutations(range(n))]
def det(A):
    s=0
    for p,sign in PERM[len(A)]:
        z=sign
        for i,j in enumerate(p):z*=A[i][j]
        s+=z
    return s
def cofactor(R):
    n=len(R[0])
    return [(-1 if k%2 else 1)*det([[r[j] for j in range(n) if j!=k] for r in R]) for k in range(n)]
def strict_bank(R,ins=16):
    # Every admissible weak kernel ray is listed; OR of strictly signed
    # labels on these rays verifies every required strict inequality.
    n=len(R);N=(1<<n)-1;G={};sup=0
    assert any(det([R[i] for i in K]) for K in itertools.combinations(range(n),5))
    for K in itertools.combinations(range(n),4):
        u=cofactor([R[i] for i in K])
        if not any(u):continue
        sup+=1
        h=[sum(x*y for x,y in zip(r,u)) for r in R]
        I=mask(i for i,v in enumerate(h) if v>0);J=mask(i for i,v in enumerate(h) if v<0)
        for A,B in ((I,J),(J,I)):
            if A.bit_count()>3 or A>>ins:continue
            Z=(N^(A|B))&((1<<ins)-1)
            for L in itertools.combinations([i for i in range(ins) if Z>>i&1],3-A.bit_count()):
                t=A|mask(L);G[t]=G.get(t,0)|A|B
    return sorted(t for t,z in G.items() if z==N),sup
def solve(A,b):
 n=len(A);R=[[Q(x) for x in r]+[Q(y)] for r,y in zip(A,b)]
 assert all(len(r)==n+1 for r in R)
 for j in range(n):
  k=next((i for i in range(j,n) if R[i][j]),None);assert k is not None
  R[j],R[k]=R[k],R[j];x=R[j][j];R[j]=[a/x for a in R[j]]
  for i in range(n):
   if i!=j and R[i][j]:
    x=R[i][j];R[i]=[a-x*b for a,b in zip(R[i],R[j])]
 return [r[-1] for r in R]
def nullspace(A):
 R=[[Q(x) for x in r] for r in A];d=len(R[0]);piv=[];k=0
 for j in range(d):
  i=next((i for i in range(k,len(R)) if R[i][j]),None)
  if i is None:continue
  R[k],R[i]=R[i],R[k];x=R[k][j];R[k]=[a/x for a in R[k]]
  for i in range(len(R)):
   if i!=k and R[i][j]:
    x=R[i][j];R[i]=[a-x*b for a,b in zip(R[i],R[k])]
  piv.append(j);k+=1
 out=[]
 for j in range(d):
  if j in piv:continue
  x=[Q(0)]*d;x[j]=Q(1)
  for k,i in enumerate(piv):x[i]=-R[k][j]
  assert all(sum(x*y for x,y in zip(x,r))==0 for r in A)
  out.append(x)
 return out
def partition(P,B):
 n=len(P);assert n==16 and sorted(i for K in B for i in K)==list(range(n)) and len(B)==4
 sizes=sorted(map(len,B));F=[mask(K) for K in B]
 A=[[Q(0)]*16 for _ in range(16)];b=[Q(1)]*4+[Q(0)]*12
 for j,K in enumerate(B):
  for i in K:A[j][i]=Q(1)
 for j in range(1,4):
  for k in range(4):
   for i in B[0]:A[4+4*(j-1)+k][i]=P[i][k]
   for i in B[j]:A[4+4*(j-1)+k][i]=-P[i][k]
 w=solve(A,b);assert all(x>0 for x in w)
 c=[sum(w[i]*P[i][j] for i in B[0]) for j in range(4)]
 for K in B:
  assert sum(w[i] for i in K)==1 and all(sum(w[i]*P[i][j] for i in K)==c[j] for j in range(4))
 V=[[x-y for x,y in zip(p,c)] for p in P]
 L=[];ann=[]
 for j,K in enumerate(B):
  Q0=nullspace([V[i] for i in K]);assert len(Q0)==5-len(K)
  H=list(range(len(L),len(L)+len(Q0)));L.extend(Q0);ann.append(H)
  assert all(sum(w[i]*V[i][j] for i in K)==0 for j in range(4))
 assert len(L)==4 and det(L)!=0
 Z=[[w[i]*sum(x*y for x,y in zip(row,V[i])) for row in L] for i in range(16)]
 for K,J in zip(B,ann):
  assert all(Z[i][j]==0 for i in K for j in J)
  assert all(sum(Z[i][j] for i in K)==0 for j in range(4))
 # Every eligible four-subset has nonzero exact rank; original *actual* directions.
 scale=[math.lcm(*(x.denominator for x in v)) for v in V];U=[[int(x*d) for x in v] for d,v in zip(scale,V)]
 M={};nonzero=zero=0
 for K in itertools.combinations(range(16),4):
  f=mask(K);d=det([U[i] for i in K])
  excluded=any(f&g==g for g in F if g.bit_count()<=4)
  assert bool(d)!=excluded,('extra direction dependency',K,sizes)
  M[K]=d
  if d:nonzero+=1
  else:zero+=1
 # All minimal circuits: smaller exact block relations, and all rank4 five-subsets
 # avoiding any smaller whole block. Their affine wall signs at the actual stock.
 A0=[]
 for K in B:
  if len(K)<5:A0.append((mask(K),mask(K),1))
 for K in itertools.combinations(range(16),5):
  f=mask(K)
  if any(f&g==g for g in F if g.bit_count()<5):continue
  lam=[(-1 if j%2 else 1)*M[tuple(v for v in K if v!=i)]*scale[i] for j,i in enumerate(K)]
  assert all(lam) and sum(lam)
  assert all(sum(lam[j]*V[i][k] for j,i in enumerate(K))==0 for k in range(4))
  A0.append((f,mask(i for j,i in enumerate(K) if lam[j]>0),1 if sum(lam)>0 else -1))
 formula=sum(1 for K in itertools.combinations(range(16),5) if not any(mask(K)&g==g for g in F if g.bit_count()<5))+sum(len(K)<5 for K in B)
 assert len(A0)==formula and formula=={(4,4,4,4):4324,(3,4,4,5):4269,(3,3,5,5):4214,(2,4,5,5):3994}[tuple(sizes)]
 # All true 3-caps have negative constant at the common Tverberg origin;
 # check exact matching-direction-circuit criterion at reciprocal vector all ones.
 T=[]
 for K in itertools.combinations(range(16),3):
  t=mask(K);ok=True
  for g,a,z in A0:
   if t&g==a and z>0:ok=False;break
   if t&g==g^a and z<0:ok=False;break
  if ok:T.append(t)
 return {'sizes':sizes,'blocks':B,'positiveBarycentricMinNumerator':min(w).numerator,'positiveBarycentricMinDenominator':min(w).denominator,'annihilatorDimensions':[len(x) for x in ann],'eligibleRank4':nonzero,'structuralRank4Zero':zero,'minimalCircuits':len(A0),'actualUnsigned':len(T),'safe5':sum(not any(t&mask(K)==t for t in T) for K in itertools.combinations(range(16),5))},T,c
if __name__=='__main__':
 a=json.load(open(os.path.join(DIR,'input.json')));K=a['physicalScale'];R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in a['P']]
 P=[[Q(r[j],r[4]) for j in range(4)] for r in R]
 assert all(sum(x*x for x in p)==1 for p in P) and len(set(map(tuple,P)))==16
 T,sup=strict_bank(R);orig=sorted(T);assert len(orig)==208
 O=[];centers=set()
 for B in a['partitions']:
  q,t,c=partition(P,B);assert sorted(t)==orig and q['safe5']==7
  O.append(q);centers.add(tuple(c));print(json.dumps(q),flush=True)
 assert len(centers)==4
 print(json.dumps({'MATCH':True,'partitions':len(O),'actualStock':16,'independentStrictBank':len(orig),'rank4Checks':4*math.comb(16,4),'minimalDirectionCircuits':sum(q['minimalCircuits'] for q in O),'fullTripleCatalogChecks':4*math.comb(16,3)}),flush=True)
