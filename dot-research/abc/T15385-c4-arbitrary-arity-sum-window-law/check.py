from fractions import Fraction as F
from itertools import product
from itertools import accumulate
import json,random,hashlib
def alpha(d):return F(2,11*3**(d-2))
def windows(g):
 A=[list(accumulate([F(0)]+[x+y for x,y in zip(v,v[1:])]))for v in g]
 return [(sum(A[j][i]for j,i in enumerate(I)),sum(A[j][i+1]for j,i in enumerate(I)),I)for I in product(*(range(len(a)-1)for a in A))]
def greedy(W):
 P=[];e=None
 for l,u,I in sorted(W,key=lambda w:(w[1],w[0],w[2])):
  if e is None or l>=e:P.append((l,u,I));e=u
 return P
def base_check(raw):
 assert hashlib.sha256(raw.encode()).hexdigest()=='9fa40ebc978113e6d1710f136474e9f43821c84960c2b1f751c2d4110bd2398c'
 V={tuple(map(int,k.split(','))):F(v)for k,v in json.loads(raw).items()};states=[k for k in V if min(k[:2])>=2 and k!=(2,2,15)]
 assert max(V[k]for k in states)==0
 assert V[2,2,15]==5
 return {'pair_potential_states':len(V),'pair_nonexception_large_states':len(states),'max_pair_nonexception':str(max(V[k]for k in states)),'pair_exception':'2x2 matching'}
def random_control(d,rep):
 R=random.Random(8940+d);stats={'dimension':d,'stocks':rep,'requests':0,'rectangles':0,'depth_nodes':0,'matching_nodes':0,'oneaxis_terminals':0,'empty_terminals':0,'unary_cuts':0,'twoaxis_cuts':0}
 for z in range(rep):
  m=[R.randint(2,5 if d<=4 else 4)for _ in range(d)]
  if z%2:
   g=[[F(R.randint(1,15))*F(10)**R.randint(-3,3)for _ in range(a+1)]for a in m]
  else:g=[[F(R.randint(1,10))for _ in range(a+1)]for a in m]
  w=[[a+b for a,b in zip(v,v[1:])]for v in g];W=windows(g);P=greedy(W);S={I for _,__,I in P}
  stats['requests']+=len(S);A=1
  for a in m:A*=a+2
  assert len(S)<=alpha(d)*A-1
  def rect(box):
   stats['rectangles']+=1;dirs=[list(range(l,r))for l,r in box]
   Q=[I for I in S if all(l<=i<r for i,(l,r)in zip(I,box))]
   debt=F(0);expanded=F(0);coeff=[]
   for j,(l,r)in enumerate(box):
    a=[sum(I[j]==i for I in Q)for i in range(l,r)]
    debt+=sum((n-1)*w[j][i]for i,n in zip(range(l,r),a))
    c=[a[0]-1]+[x+y-2 for x,y in zip(a,a[1:])]+[a[-1]-1]
    expanded+=sum(x*y for x,y in zip(c,g[j][l:r+1]));coeff+=c
   assert debt==expanded<=0
   if min(coeff)>=0:assert all(x==0 for x in coeff)
  for _ in range(30):
   box=[sorted(R.sample(range(a+1),2))for a in m];rect(box)
  def rec(Q,M):
   stats['depth_nodes']+=1
   a=1
   for n in M:a*=n+2
   assert len(Q)<=alpha(d)*a-1 or min(M)==1
   if min(M)==0:stats['empty_terminals']+=1;assert not Q;return 0
   if min(M)==1:
    stats['oneaxis_terminals']+=1
    # d=3 exceptional projection has two 2-cell axes: expanded touching prevents both.
    if d==3 and sorted(M)==[1,2,2]:assert len(Q)<=1
    assert len(Q)<=alpha(d)*a-1
    return len(Q)
   row=[[sum(I[j]==i for I in Q)for i in range(n)]for j,n in enumerate(M)]
   if all(x==1 for v in row for x in v):stats['matching_nodes']+=1;assert len(Q)==M[0];return len(Q)
   for j,v in enumerate(row):
    if v[0]==0 or v[-1]==0:
     stats['unary_cuts']+=1;N=M[:];N[j]-=1
     R={tuple(x-int(i==j and v[0]==0)for i,x in enumerate(I))for I in Q}
     assert rec(R,N)==len(Q);return len(Q)
   for j,v in enumerate(row):
    for t in range(len(v)-1):
     b=v[t]+v[t+1]
     if b<=1:
      stats['twoaxis_cuts']+=1;L=M[:];H=M[:];L[j]=t;H[j]=M[j]-t-2
      X={I for I in Q if I[j]<t};Y={tuple(x-(t+2 if i==j else 0)for i,x in enumerate(I))for I in Q if I[j]>=t+2}
      assert rec(X,L)+rec(Y,H)+b==len(Q);return len(Q)
   raise AssertionError('missing width debt separator')
  assert rec(S,m)==len(S)
 return stats
def lower(d,m):
 k=3*m;groups=[]
 for j in range(1,d+1):
  R=F(100*d*k)**j;delta=F(100*d)**(-j)
  x=[t*R+z*delta for t in range(m)for z in range(3)]
  groups.append(x)
 choices=[list(range(1,k-1,2))]+[list(range(1,k-1,3))for _ in range(d-1)]
 W=[]
 for I in product(*choices):
  l=sum(x[i-1]+x[i]for x,i in zip(groups,I));u=sum(x[i]+x[i+1]for x,i in zip(groups,I))
  W.append((l,u,I))
 assert len(greedy(W))==len(W)
 assert len(W)==((k-1)//2)*m**(d-1)
 return {'arity':d,'motif_sites':k,'selected':len(W),'density':str(F(len(W),k**d)),'limit_lower':str(F(1,2*3**(d-1)))}
def exceptional_projection():
 # Two pair-diagonal windows touch; the third positive-width axis makes them overlap.
 P=windows([[F(1),F(1)],[F(1),F(2),F(1)],[F(2),F(1),F(2)]])
 assert len(P)==4 and len(greedy(P))==1
 S=windows([[F(1),F(2),F(1)],[F(2),F(1),F(2)]])
 W=[w for w in S if w[2]in[(0,0),(1,1)]]
 assert W[0][1]==W[1][0] and len(greedy(W))==2
 return {'pair_touching_diagonal':2,'positive_extra_axis_max':1}
def heterogeneous():
 N=350;g=[1,1,1,9,1,1];b=[25,1,3,1,1];p=[1,18,0,21,0]
 a=list(accumulate([F(0)]+[F(x)for x in g]));B=list(accumulate([F(0)]+[F(b[j%5])for j in range(N-1)]))
 A=[x+1000*N*t for t in range(N//7)for x in a];assert len(A)==len(B)==N
 r=(N-2)//5;W=[]
 for t in range(N//7):
  for j in range(5*r):
   for i in range(5):
    if p[j%5]>>i&1:
     u=7*t+i+1;v=j+1
     W.append((A[u-1]+A[u]+B[v-1]+B[v],A[u]+A[u+1]+B[v]+B[v+1],(u,v)))
 assert len(W)==N//7*6*r and len(greedy(W))==len(W)
 assert F(len(W),N*N)>F(1,6)
 return {'equal_sites_per_array':N,'selected':len(W),'finite_density':str(F(len(W),N*N)),'asymptotic_heterogeneous_lower':'6/35'}
def single_axis():
 g=[[F(x)for x in (1,7,2,4,8,3,1,5)]]
 W=windows(g);assert len(W)==len(g[0])-1==7 and len(greedy(W))==7
 assert all(a[1]==b[0] for a,b in zip(W,W[1:]))
 return {'physical_guard_intervals':7,'selected_all':7,'Gamma_1':'1'}
def check(raw):
 return {'pair_basis':base_check(raw),'arity_one':single_axis(),'positive_axis_exception':exceptional_projection(),'heterogeneous_equal_size':heterogeneous(),'random_controls':[random_control(d,60 if d<5 else 30)for d in (3,4,5)],'hierarchy_lower':[lower(d,5 if d<5 else 4)for d in (3,4,5,6)],'general_alpha':'2/(11*3^(d-2))','general_lower':'1/(2*3^(d-1))'}
if __name__=='__main__':
 from pathlib import Path
 print(json.dumps(check(Path(__file__).with_name('pair_potential.json').read_text()),sort_keys=True))
