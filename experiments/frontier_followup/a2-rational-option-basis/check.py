from exterior_base import *
def insert(space,V):
 W=list(V)
 for j,u in space:
  c=W[j]%P
  if c:W=[(a-c*b)%P for a,b in zip(W,u)]
 j=next((i for i,a in enumerate(W) if a%P),None)
 if j is None:return False
 q=pow(W[j]%P,-1,P)
 space.append((j,[(a*q)%P for a in W]))
 return True
tests=0
for turn in range(16):
 N=8;p=5;width=(3,2);D=3*(N-p);sizes=D+1
 G=[[([(R.randrange(4),R.randrange(1,P))] if R.randrange(6) else []) for v in range(N)] for u in range(N-p)]
 menus=[[(tuple(sorted(R.sample(range(N),r))),F(R.randrange(1,10**120),R.randrange(1,1000))) for j in range(5)] for r in width]
 vals=[];alpha=[]
 for j in range(sizes):
  A=[[sum(s*pow(j,w,P) for w,s in row)%P for row in W] for W in G]
  C,J,_=elim(A);T=[i for i in range(N) if i not in J]
  if len(T)!=p:alpha.append(0);vals.append([{} for i in range(N)]);continue
  alpha.append(det(A+[[int(x==t) for x in range(N)] for t in T]))
  cols=[{} for x in range(N)]
  for k,t in enumerate(T):cols[t]={1<<k:1}
  for a,t in enumerate(J):cols[t]={1<<k:-C[a][j] for k,j in enumerate(T)}
  vals.append(cols)
 reps=[(F(0),[{0:1} for j in range(sizes)])]
 for menu in menus:
  W=[]
  for F0,c in menu:
   K=[]
   for cols in vals:
    q={0:1}
    for u in F0:q=wedge(q,cols[u])
    K.append(q)
   W.extend((a+c,[wedge(u,v) for u,v in zip(A,K)]) for a,A in reps)
  space=[];reps=[]
  for a,V in sorted(W,key=lambda w:w[0]):
   if insert(space,[G0.get(i,0)%P for G0 in V for i in range(1<<p)]):reps.append((a,V))
 out=None
 for a,V in reps:
  seq=[x*vv.get((1<<p)-1,0)%P for x,vv in zip(alpha,V)]
  for c in range(sizes):
   if sum(v*w[c] for v,w in zip(seq,basis(sizes)))%P:
    t=a+c;out=t if out is None else min(out,t);break
 ref=None
 for U in product(*menus):
  D0=[v for F0,w in U for v in F0]
  if len(D0)!=len(set(D0)):continue
  for V in permutations(sorted(set(range(N))-set(D0))):
   if all(G[i][v] for i,v in enumerate(V)):
    z=sum(w for _,w in U)+sum(G[i][v][0][0] for i,v in enumerate(V))
    ref=z if ref is None else min(ref,z)
 assert out==ref;tests+=1
print(tests,'exact arbitrary 120-digit rational menu minima versus full joint-option and matching enumeration')
