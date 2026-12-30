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
def rank_mod(A,p):
 R=[[x.numerator*pow(x.denominator,-1,p)%p for x in row] for row in A];m=len(R);n=len(R[0]);k=0
 for j in range(n):
  w=next((r for r in range(k,m) if R[r][j]),None)
  if w is None:continue
  R[k],R[w]=R[w],R[k];v=pow(R[k][j],-1,p);R[k]=[x*v%p for x in R[k]]
  for i in range(m):
   if i==k:continue
   z=R[i][j]
   if z:R[i]=[(a-z*b)%p for a,b in zip(R[i],R[k])]
  k+=1
 return k
def product(a,b):
 z=[x*y for x in a for y in b];return min(z),max(z)
def det_interval(R):
 n=len(R);lo=hi=Q(0)
 for p,s in PERM[n]:
  v=Q(1),Q(1)
  for i,j in enumerate(p):v=product(v,R[i][j])
  if s>0:lo+=v[0];hi+=v[1]
  else:lo-=v[1];hi-=v[0]
 return lo,hi
def radial_row_interval(r,D,B=100):
 u=[r[j]*D[j] for j in range(4)];h=sum(x*x for x in u);assert h>0
 d=1<<B;k=math.isqrt(h*d*d);L=Q(k,d);U=L if k*k==h*d*d else Q(k+1,d);assert L>0 and L*L<=h<=U*U
 out=[]
 for a in u:out.append((Q(a)/U,Q(a)/L) if a>=0 else (Q(a)/L,Q(a)/U))
 return out+[(Q(1),Q(1))]
if __name__=='__main__':
 a=json.load(open(os.path.join(DIR,'input.json')));P=a['P'];K=a['physicalScale'];D=a['anisotropy'];M=a['M']
 assert len(P)==16 and K>0 and all(d>0 for d in D) and M>0
 R=[[2*K*x for x in p]+[sum(x*x for x in p)-K*K,sum(x*x for x in p)+K*K] for p in P]+[[0,0,0,1,1]]
 X=[[Q(r[j],r[4]) for j in range(4)] for r in R]
 assert len(set(map(tuple,X)))==17 and all(sum(z*z for z in x)==1 for x in X)
 rho=[Q(M+i*i+1,M) for i in range(17)]
 E=[[D[j]*x[j] for j in range(4)] for x in X]
 Y=[[rho[i]*z for z in e] for i,e in enumerate(E)]
 assert len(set(map(tuple,E)))==17
 # Rays distinct because applying the inverse anisotropy and normalizing gives original distinct unit vectors.
 quad=[[p[j]*p[k] for j in range(4) for k in range(j,4)]+p+[Q(1)] for p in Y]
 rank=rank_mod(quad,a['rankPrime']);assert rank==15
 allT,sup=strict_bank(R);W={t:v for t,v in a['witnesses']};assert len(W)==208 and sorted(W)==allT
 L=[Q(0)]*17;U=[None]*17;scoreChecks=0;ballChecks=0;projectionChecks=0
 for t,v in W.items():
  assert t.bit_count()==3 and t>>16==0
  w=[Q(v[j],D[j]) for j in range(4)];b=Q(v[4])
  ga=-Q(v[3]+v[4]);assert ga>0
  center=[Q(z,ga) for z in v[:3]];radius=sum(z*z for z in center)+Q(v[4]-v[3],ga);assert radius>0
  for i in range(17):
   s=1 if t>>i&1 else -1
   u=s*sum(x*y for x,y in zip(w,Y[i]));c=s*b
   assert u+c>0;scoreChecks+=1
   assert u/rho[i]+c>0;projectionChecks+=1
   if u>0:L[i]=max(L[i],-c/u)
   elif u<0:
    z=-c/u;U[i]=z if U[i] is None else min(z,U[i])
   else:assert c>0
   if i<16:
    p=[Q(x,K) for x in P[i]];dist=sum((x-y)**2 for x,y in zip(p,center))
    assert s*(radius-dist)>0;ballChecks+=1
 for i in range(17):
  t=1/rho[i];q=sum(Q(z*z,d*d) for z,d in zip(Y[i],D));assert q==rho[i]**2
  assert L[i]<t and (U[i] is None or t<U[i])
  if U[i] is not None:assert q>1/U[i]**2
  if L[i]>0:assert q<1/L[i]**2
  assert [t*z for z in Y[i]]==E[i]
 # Exact interval sign certificate for one impossible triple after naive Euclidean radial projection.
 z=a['missing'];J=z['K'];T=z['T'];assert T in W and len(J)==6 and len(set(J))==6
 rows=[radial_row_interval(r,D) for r in R]
 signs=[];side=0
 for i,k in enumerate(J):
  l,u=det_interval([rows[j] for j in J if j!=k])
  assert l>0 or u<0
  w=(1 if l>0 else -1)*(-1 if i%2 else 1);signs.append(w)
  if w>0:side|=1<<k
 assert side==z['A'] and (T&mask(J)) in (side,mask(J)^side)
 # Positive and negative coefficients are genuine for the radial projected affine circuit;
 # the matching side forbids strict cap exactly by the weighted affine dependence.
 out={'MATCH':True,'fullOrdinaryTraces':len(allT),'fullBankSupports':sup,'rawRankQuadraticDesign':rank,'rawStrictScoreChecks':scoreChecks,'ellipsoidProjectionChecks':projectionChecks,'physicalBallPowerChecks':ballChecks,'linearMetricIntervals':17,'directSphereForbiddenTriple':T,'sixLabels':J,'sixCofactorSigns':signs,'radialScaleDenominator':M,'maxRadialChange':str(Q(16*16+1,M))}
 print(json.dumps(out))
