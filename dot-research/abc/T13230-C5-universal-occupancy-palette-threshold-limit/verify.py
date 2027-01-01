
import sys,json,itertools as it,math,random,collections as co
from fractions import Fraction as Q
d=json.loads(sys.stdin.read());X=[tuple(map(Q,x)) for x in d['X']];rng=random.Random(2829)
def det(A):
 A=[list(map(int,r)) for r in A];D=1;sg=1
 for i in range(len(A)-1):
  k=next((j for j in range(i,len(A)) if A[j][i]),None)
  if k is None:return 0
  if k!=i:A[k],A[i]=A[i],A[k];sg=-sg
  a=A[i][i]
  for j in range(i+1,len(A)):
   for k in range(i+1,len(A)):
    b=A[j][k]*a-A[j][i]*A[i][k];assert b%D==0;A[j][k]=b//D
   A[j][i]=0
  D=a
 return sg*A[-1][-1]
def ih(x):
 y=x+(sum(a*a for a in x),Q(1));D=math.lcm(*(a.denominator for a in y));return tuple(int(a*D) for a in y)
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def normal(A):
 w=[(-1)**j*det([a[:j]+a[j+1:] for a in A]) for j in range(5)]
 g=math.gcd(*w);assert g;return tuple(a//g for a in w)
def chambers(P,mixed=False):
 n=len(P);H=[ih(x) for x in P]+[(0,0,0,1,0)];N=len(H);out=set();anchors=0;checks=0
 for I in it.combinations(range(N),4):
  W=normal([H[i] for i in I]);z=[dot(W,h) for h in H];assert all((a==0)==(j in I) for j,a in enumerate(z));anchors+=1
  J=[j for j in I if j<n]
  for sg in (1,-1):
   s=[(1 if a*sg>0 else -1) if a else 0 for a in z]
   if s[-1]>0:continue
   S={j for j in range(n) if s[j]>0}
   # boundary set must be among finite anchors; choose signs on remaining anchors
   if mixed:
    for state in it.product((0,1,2),repeat=len(J)):
     F=tuple(j for j,x in zip(J,state) if x==2)
     U=tuple(sorted(S|{j for j,x in zip(J,state) if x==1}))
     out.add((F,U));checks+=1
   else:
    for k in range(len(J)+1):
     for A in it.combinations(J,k):out.add(tuple(sorted(S|set(A))));checks+=1
 return out,anchors,checks
def choose(sizes):
 P=[];C=[];rows=[]
 for i,m in enumerate(sizes):
  J=[]
  for j in range(m):
   if m==1:q=X[i]
   else:q=tuple(a+Q(rng.randint(-90,90),2**32) for a in X[i])
   assert q not in P;J.append(len(P));P.append(q);C.append(i)
  rows.append(J)
 return P,C,rows
cases=[]
for sizes in ([2,2,3,1],[2,3,2,2,1],[2,3,1,2,2,1],[2,2,2,2,2,2],[2,2,1,2,1,1,2,1]):
 n=len(sizes);N=sum(sizes);parent=X[:n];M,pa,pc=chambers(parent,True);byf=co.Counter(len(F) for F,S in M)
 assert byf=={f:math.comb(n,f)*sum(math.comb(n-f,j) for j in range(min(n-f,4-f)+1)) for f in range(5) if f<=n}
 predicted=set()
 for F,S in M:
  for k in it.product(*(range(1,sizes[i]) for i in F)):
   w=[0]*n
   for i in S:w[i]=sizes[i]
   for i,a in zip(F,k):w[i]=a
   predicted.add(tuple(w))
 assert len(predicted)==sum(math.prod(sizes[i] for i in J) for k in range(min(n,4)+1) for J in it.combinations(range(n),k))
 # Generate actual finite clusters; if some GP degeneracy regenerate (det exact at every anchor).
 for trial in range(20):
  P,C,rows=choose(sizes)
  try:T,aa,checks=chambers(P,False);break
  except AssertionError:pass
 else:raise ValueError("GP failure")
 assert len(T)==sum(math.comb(N,k) for k in range(min(4,N)+1))
 got=co.Counter(tuple(sum(C[i]==j for i in U) for j in range(n)) for U in T)
 assert set(got)==predicted
 hist=co.Counter(sum(w) for w in got);assert hist==co.Counter(sum(w) for w in predicted);surplus=len(T)-len(got)
 top=max(map(lambda x:len(x[0]),M));spectrum=co.Counter(len(S) for F,S in M if len(F)==top)
 assert sum(spectrum.values())==math.comb(n,top)
 cases.append({"sizes":sizes,"N":N,"parent_faces_by_codim":dict(byf),"parent_mixed_patterns":len(M),"actual_total_label_traces":len(T),"actual_occupancy_vectors":len(got),"cluster_collapsed_surplus":surplus,"max_occupancy_multiplicity":max(got.values()),"occupancy_by_cardinality":dict(hist),"top_boundary_size":top,"top_parent_inside_spectrum":dict(spectrum),"coordinates":[list(map(str,q)) for q in P],"rows":rows,"parent_anchor_count":pa,"cluster_anchor_count":aa,"assignment_checks":checks})
# Also exhaust all occupancy vectors for equal m from n=4 parents: every vector realized.
assert cases[0]['actual_occupancy_vectors']==3*3*4*2
print(json.dumps({"dimension":3,"parent_coordinates":[list(map(str,q)) for q in X],"fixed_micro_delta":"1/4294967296","cases":cases},sort_keys=True))
