from pathlib import Path
from fractions import Fraction
from itertools import combinations,product
from random import Random
from geometry import cross,verify,orient
import json,hashlib,sys
P=Path(__file__).resolve().parent
NEG=-10**6
MASKS=[(0,3),(0,4),(1,3),(1,4),(1,5),(2,4),(2,5)]
def orders():
 for a,b in product((0,1),repeat=2):
  A=MASKS.copy()
  if a:A[1],A[2]=A[2],A[1]
  if b:A[4],A[5]=A[5],A[4]
  yield A
def data(S):
 H=S[:6];d=(H[0][0]-H[3][0],H[0][1]-H[3][1])
 X=lambda p:cross(p,d);Y=lambda p:p[0]*d[0]+p[1]*d[1]
 Q=sorted(S[6:],key=X);S=H+Q;n=len(Q);mask={};slope={};sign={};V=verify(S,False)
 if V['convexity']>6:return None
 for i,j in combinations(range(n),2):
  x,y=Q[i],Q[j];A=[h for h in range(6)if orient(x,y,H[h])<0];assert A and 3 in A and 0 not in A and A==list(range(A[0],A[-1]+1))
  a,b=A[0]-1,A[-1];assert (a,b)in MASKS
  mask[i,j]=(a,b);assert X(y)>X(x);slope[i,j]=Fraction(Y(y)-Y(x),X(y)-X(x))
 for i,j,k in combinations(range(n),3):sign[i,j,k]=orient(Q[i],Q[j],Q[k])
 ev=sorted(mask,key=lambda e:(slope[e],e))
 return n,mask,slope,sign,ev,V
def commutes(A,B,n):
 # Every incident-label chronology is unchanged; exactly disjoint inversions swapped.
 posA={e:i for i,e in enumerate(A)};posB={e:i for i,e in enumerate(B)}
 assert len(posA)==len(posB)==len(A)==len(B)
 C=0
 for v in range(n):assert [e for e in A if v in e]==[e for e in B if v in e]
 for i,e in enumerate(A):
  for f in A[i+1:]:
   if posB[e]>posB[f]:assert not set(e)&set(f);C+=1
 return C
def swaps(ev,n,start=None):
 A=list(range(n))if start is None else start.copy();pos={v:i for i,v in enumerate(A)}
 for u,v in ev:
  a,b=pos[u],pos[v];assert abs(a-b)==1 and a<b
  A[a],A[b]=A[b],A[a];pos[u],pos[v]=b,a
 return A
def canonical(start,end,cap):
 A=start.copy();D=[];R=range(len(A))if cap else range(len(A)-1,-1,-1)
 for j in R:
  u=end[j];k=A.index(u)
  if cap:
   assert k>=j
   while k>j:
    v=A[k-1];D.append(tuple(sorted((u,v))));A[k-1],A[k]=u,v;k-=1
  else:
   assert k<=j
   while k<j:
    v=A[k+1];D.append(tuple(sorted((u,v))));A[k],A[k+1]=v,u;k+=1
 assert A==end
 return D
def matrices(n,B,mask,sign,ev,ax):
 # Independent chronological temporal path algorithm.
 C=[[NEG]*n for _ in range(n)]
 for i in range(n):C[i][i]=0
 for u,v in ev:
  if ax:u,v=v,u
  for a in range(n):
   if C[u][a]!=NEG:C[v][a]=max(C[v][a],C[u][a]+1)
 # structural enumerate same-mask short chains of ordered actual vertices.
 K=[[NEG]*n for _ in range(n)]
 for i in range(n):K[i][i]=0
 bound=(2 if B[1]-B[0]==3 else (3 if (B[1]-B[0]==2)==bool(ax) else 1))
 checks=0
 def walk(path):
  nonlocal checks
  i=path[-1];k=len(path)-1;assert k<=bound
  K[i][path[0]]=max(K[i][path[0]],k)
  for j in (range(i-1,-1,-1)if ax else range(i+1,n)):
   if mask[tuple(sorted((i,j)))]!=B:continue
   if len(path)>=2:
    u=path[-2];z=tuple(sorted((u,i,j)));s=sign[z]
    if s!=( -1 if ax else 1):continue
   checks+=1;walk(path+[j])
 for i in range(n):walk([i])
 assert K==C
 return K,checks
def lowup(B,ax):a,b=B;return (b,5+a)if ax else(a,b-1)
def orig(n,mask,ev,ax,L,U):
 # independent explicit per-event min DAG propagation
 X=[3 if ax else 0]*n;first={};last={}
 for t,e in enumerate(ev):
  for i in e:first.setdefault(i,t);last[i]=t
 ok=True
 for t,e in enumerate(ev):
  a,b=e;lo,hi=lowup(mask[e],ax)
  for i in e:X[i]=max(X[i],lo,L[i]if t==first[i]else NEG)
  if ax:a,b=b,a
  X[b]=max(X[b],X[a]+1)
  for i in e:
   if X[i]>min(hi,U[i]if t==last[i]else 10**6):ok=False
 return ok,X
def boundary(n,blocks,M,ax,L,U):
 X=[3 if ax else 0]*n;first={};last={};inc=[]
 for t,(B,ev)in enumerate(blocks):
  I={i for e in ev for i in e};inc.append(I)
  for i in I:first.setdefault(i,t);last[i]=t
 ok=True
 for t,(B,ev)in enumerate(blocks):
  lo,hi=lowup(B,ax);I=inc[t];Entry=X.copy()
  for i in I:Entry[i]=max(Entry[i],lo,L[i]if t==first[i]else NEG)
  D=M[B,ax];X=[max(Entry[j]+k for j,k in enumerate(D[i])if k!=NEG)for i in range(n)]
  for i in I:
   if X[i]>min(hi,U[i]if t==last[i]else 10**6):ok=False
 return ok,X
def check_stock(S,name):
 D=data(S)
 if D is None:return None
 n,mask,slope,sign,ev,V=D
 assert swaps(ev,n)==list(reversed(range(n)))
 for i,j,k in combinations(range(n),3):
  z=[mask[i,j],mask[i,k],mask[j,k]]
  assert all((a<=c and b<=d)or(a>=c and b>=d)for(a,b),(c,d)in combinations(z,2))
  if z[0]==z[2]:
   assert z[1]==z[0]
   if z[0][1]-z[0][0]!=3:assert sign[i,j,k]==(-1 if z[0][1]-z[0][0]==2 else 1)
  else:assert sign[i,j,k]==(1 if z[0]<z[2]else-1)
 B0={B:[e for e in ev if mask[e]==B]for B in MASKS}
 supports={B:{i for e in V0 for i in e}for B,V0 in B0.items()}
 assert supports[0,4].isdisjoint(supports[1,3])and supports[1,5].isdisjoint(supports[2,4])
 M={};paths=0
 for B,V0 in B0.items():
  for ax in(0,1):
   M[B,ax],k=matrices(n,B,mask,sign,V0,ax);paths+=k
 rng=Random(71833+n)
 tests=[([NEG]*n,[10**6]*n,[NEG]*n,[10**6]*n)]
 # central path first/last bit alternatives, plus arbitrary axis-specific constraints
 for _ in range(25):
  f=[rng.randrange(2)for i in range(n)];z=[rng.randrange(2)for i in range(n)]
  tests.append(([1 if v else NEG for v in f],[3 if v else 10**6 for v in z],[4 if not v else NEG for v in f],[6 if not v else 10**6 for v in z]))
 for _ in range(15):
  tests.append(([rng.choice([NEG,0,1,2,3])for i in range(n)],[rng.choice([10**6,2,3,4])for i in range(n)],[rng.choice([NEG,3,4,5,6])for i in range(n)],[rng.choice([10**6,5,6,7])for i in range(n)]))
 feasible=sum(orig(n,mask,ev,0,L,U)[0]and orig(n,mask,ev,1,J,K)[0]for L,U,J,K in tests)
 assert orig(n,mask,ev,0,*tests[0][:2])[0]and orig(n,mask,ev,1,*tests[0][2:])[0]
 C=0;sw=0;bound=0;canonical_events=0;bet=0;triples=0
 for O in orders():
  rank={B:i for i,B in enumerate(O)}
  Z=sorted(ev,key=lambda e:rank[mask[e]]);C+=commutes(ev,Z,n);assert swaps(Z,n)==list(reversed(range(n)));sw+=len(Z)
  for i,j,k in combinations(range(n),3):
   a,b,c=rank[mask[i,j]],rank[mask[i,k]],rank[mask[j,k]];assert min(a,c)<=b<=max(a,c);bet+=1
  blocks=[(B,B0[B])for B in O];start=list(range(n));inv=set();concat=[]
  for B,W in blocks:
   end=swaps(W,n,start);I={tuple(sorted((u,v)))for u,v in combinations(end,2)if u>v}
   assert inv<=I and I-inv==set(W);inv=I
   pos={x:j for j,x in enumerate(end)};Y=[pos[x]for x in start]
   a=[]
   for i,x in enumerate(Y):a.append(1+max((a[j]for j in range(i)if Y[j]>x),default=0))
   width=max(a);assert width<=(6 if B[1]-B[0]==3 else 4);bound=max(bound,width)
   if B[1]-B[0]!=3:
    T=canonical(start,end,B[1]-B[0]==2)
    assert set(T)==set(W)
    commutes(W,T,n);canonical_events+=len(T);concat+=T
   else:concat+=W
   start=end
  assert start==list(reversed(range(n)))
  C+=commutes(ev,concat,n);assert swaps(concat,n)==start
  pos={e:i for i,e in enumerate(concat)}
  for i,j,k in combinations(range(n),3):
   x,y,z=pos[i,j],pos[i,k],pos[j,k]
   assert (x<y<z if sign[i,j,k]>0 else x>y>z)
   triples+=1
  for L,U,J,K in tests:
   for ax,lo,hi in[(0,L,U),(1,J,K)]:
    assert orig(n,mask,ev,ax,lo,hi)==boundary(n,blocks,M,ax,lo,hi)
 return {'name':name,'n':n,'events':len(ev),'ties':len(ev)-len(set(slope.values())),'blocks':sum(bool(x)for x in B0.values()),'all4_sweep_swaps':sw,'commuted_disjoint_inversions':C,'triangle_betweenness':bet,'triangle_trace_checks':triples,'canonical_mixed_events':canonical_events,'transfer_chain_checks':paths,'block_matrix_entries':len(M)*n*n,'schedule_axis_comparison':len(tests)*8,'full_endpoint_assignments_feasible':feasible,'max_relative_decreasing_width':bound,'mask_counts':[[list(B),len(W)]for B,W in B0.items()]}
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P/'manifest.json').read_text())['files'].items():
   z=(P/f).read_bytes();assert len(z)==v['bytes']and hashlib.sha256(z).hexdigest()==v['sha256']
 S=json.loads((P/'raw-stocks.json').read_text());R=[]
 for d in S:
  X=[tuple(int(v,16)for v in a)for a in d['coordinates_hex']]
  Z=check_stock(X,d['name'])
  if Z:R.append(Z)
  if len(R)%10==0 and Z:print('checked actual avoiding stocks',len(R),flush=True)
 totals={k:sum(x[k]for x in R)for k in R[0]if isinstance(R[0][k],int)}
 A={'actual_avoiding_stocks':len(R),'source_stocks':len(S),'totals':totals,'stock_checks':R}
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(A,indent=2)+'\n')
 else:assert json.loads(json.dumps(A))==json.loads((P/'result.json').read_text())
 print('MATCH global mask-block and exact rank-boundary schedules',len(R),totals,flush=True)
