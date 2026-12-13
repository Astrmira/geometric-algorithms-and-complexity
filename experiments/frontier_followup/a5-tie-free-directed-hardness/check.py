from itertools import combinations
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[2]))
from verify_dimension import make_core, four_squares, distances, min_out
L,D,R,Q=5,4,25,15
labels=[tuple(3*((j%5+(j//5)*x)%5)+(j%3) for x in range(D)) for j in range(R)]
assert all(sum(l==r for l,r in zip(a,b))<=1 for a,b in combinations(labels,2))
qvec=[(b,)+four_squares(Q*Q-b*b) for b in range(Q)]
V=D*Q*Q; C=1+4*V; A=3*R*R
tags=[(0,)*(5*d)+qvec[b]+(0,)*(5*(D-1-d)) for d in range(D) for b in range(Q)]
aux=[]
for i,l in enumerate(labels,1):
 chain=(A*A-2*i*i,2*A*i)+tuple(2*v for v in four_squares(R**4-i**4))
 aux.append(tuple(C*v for v in chain)+tuple(x for b in l for x in qvec[b]))
U=sum(v*v for v in aux[0]); S=2*U+4*V+1
assert all(sum(v*v for v in a)==U for a in aux)
cnt=0
for j,p in enumerate(labels):
 local={i for i in range(R) if 0<abs(i-j)<=2}
 others=[i for i in range(R) if i!=j and i not in local]
 for b in range(3):
  for ex in combinations(others,b):
   d=next(d for d in range(D) if all(labels[i][d]!=p[d] for i in (*local,*ex)))
   t=tags[Q*d+p[d]]
   ds=lambda i:sum((a-b)**2 for a,b in zip(aux[i],(0,)*6+t))
   assert all(ds(j)<ds(i) for i in (*local,*ex))
   cnt+=1
assert cnt==5403
print('exact protected root/local/extra selections',cnt)
for yes in [True,False]:
 core=make_core([1,2],[] if yes else [(0,1)]); n=2
 zero=(0,)*(6+5*D)
 P=[tuple(S*c for c in p)+zero for p in core[:n]]
 for p in core[n:]:
  P.extend(tuple(S*c for c in p)+(0,)*6+t for t in tags)
 M=len(P); P.extend((0,)*len(core[0])+x for x in aux)
 N=len(P); b=[2*N*N*i+i*i for i in range(N)]; J=b[-1]+1
 P=[tuple(J*c for c in p)+(v,) for p,v in zip(P,b)]
 Z=distances(P); assert len({Z[i][j] for i in range(N) for j in range(i)})==N*(N-1)//2
 costs=[min_out(Z,s) for s in range(M,N)]
 assert all((c<=2+(1 if j in (0,R-1) else 2))==yes for j,c in enumerate(costs))
 assert (costs[0],costs[-1],sorted(set(costs[1:-1]))) == ((3,3,[4]) if yes else (5,4,[5]))
 print('YES' if yes else 'NO',M,N,'endpoints',costs[0],costs[-1],'interior',sorted(set(costs[1:-1])))
