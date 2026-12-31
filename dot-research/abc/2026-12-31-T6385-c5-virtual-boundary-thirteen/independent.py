# Independent certificate checker for the virtual-corner boundary count reduction.
from pathlib import Path
import itertools,json,collections
D=Path(__file__).resolve().parent;C=itertools.combinations

def canonical(cs,ms):
 # Explicit relabeling of the four corners by cyclic/reversing permutations.
 R=[]
 for b in range(4):
  for d in (-1,1):
   q=[(b+d*i)%4 for i in range(4)];R.append(tuple((cs[q[i]],ms[q[i]if d==1 else q[(i+1)%4]])for i in range(4)))
 return min(R)
def distributions(n):
 A=set()
 for cs in itertools.product((0,1),repeat=4):
  s=n-sum(cs)
  for a in range(s+1):
   for b in range(s-a+1):
    for c in range(s-a-b+1):A.add(canonical(cs,(a,b,c,s-a-b-c)))
 return A

def geometry(cs,ms):
 # Labels ordered by all sites along the cycle, omitting nonexistent corner labels.
 L=[]
 for i in range(4):
  if cs[i]:L.append((i,'corner',0))
  for j in range(ms[i]):L.append((i,'interior',j))
 X={a:i for i,a in enumerate(L)};E=[];R=[]
 for i in range(4):
  q=[]
  if cs[i]:q.append(X[(i,'corner',0)])
  q.extend(X[(i,'interior',j)]for j in range(ms[i]))
  if cs[(i+1)%4]:q.append(X[((i+1)%4,'corner',0)])
  E.append(tuple(q))
 for i in range(4):
  a=[v for v in E[(i-1)%4][::-1]if not(cs[i]and v==X[(i,'corner',0)])];b=[v for v in E[i]if not(cs[i]and v==X[(i,'corner',0)])]
  for u,v in C(a,2):
   for w,z in C(b,2):R.append((frozenset((u,z)),frozenset((v,w))))
 return E,R

def interval(T,E):
 for edge in E:
  positions=[i for i,x in enumerate(edge)if x in T]
  if positions and any(a+1!=b for a,b in zip(positions,positions[1:])):return False
 return True

def incompatible(T,U,R):
 a=set(T);b=set(U)
 return any((p<=a and not(q&a)and q<=b and not(p&b))or(q<=a and not(p&a)and p<=b and not(q&b))for p,q in R)

def direct(z,E,R):
 if z['mode']=='no_candidates':assert all(not interval(T,E)for T in C(z['five'],3));return 10,0
 A,B=[tuple(I)for I in z['fives']];X=[T for T in C(A,3)if interval(T,E)];Y=[T for T in C(B,3)if interval(T,E)];assert X and Y and [[list(t)for t in X],[list(t)for t in Y]]==z['triple_lists'];assert all(incompatible(t,u,R)for t,u in itertools.product(X,Y));return 20,len(X)*len(Y)

def build_graph(E,R,n):
 T=[I for I in C(range(n),3)if interval(I,E)];ti={t:i for i,t in enumerate(T)};A=[0]*len(T);N=0
 for i,j in C(range(len(T)),2):
  if incompatible(T[i],T[j],R):A[i]|=1<<j;A[j]|=1<<i;N+=1
 F=[(I,[ti[t]for t in C(I,3)if t in ti])for I in C(range(n),5)]
 return T,A,N,F

def audit_cover(T,A,F,w):
 idx={t:i for i,t in enumerate(T)};v=0
 for t in w:
  i=idx[tuple(t)];assert not(A[i]&v);v|=1<<i
 assert all(any(v>>i&1 for i in L)for I,L in F)

def independent_unsat(T,A,F):
 # Unit propagation + memoized ban/covered states, different than primary bare branching.
 N=len(T);B=[0]*N;L=[];full=(1<<len(F))-1
 for k,(I,M) in enumerate(F):
  L.append(sum(1<<i for i in M))
  for i in M:B[i]|=1<<k
 seen=set();nodes=0
 def rec(ban,cov):
  nonlocal nodes
  nodes+=1
  while True:
   if cov==full:return True
   U=full&~cov;k=N+1;p=0
   while U:
    b=U&-U;v=b.bit_length()-1;U^=b;q=L[v]&~ban;c=q.bit_count()
    if not c:return False
    if c<k:k=c;p=q
    if c==1:break
   if k!=1:break
   i=p.bit_length()-1;ban|=A[i];cov|=B[i]
  key=(ban,cov)
  if key in seen:return False
  while p:
   b=p&-p;i=b.bit_length()-1;p^=b
   if rec(ban|A[i],cov|B[i]):return True
  seen.add(key);return False
 assert not rec(0,0);return nodes,len(seen)

def main():
 S=json.loads((D/'catalogue11.json').read_text());P={tuple(zip(r['cs'],r['ms'])):r for r in S['controls']};assert set(P)==distributions(11)and len(P)==487
 directn=0;checks=0;cross=0;branch=0;nodes=0;seen=0;abstract=0
 for r in S['controls']:
  E,R=geometry(r['cs'],r['ms']);assert [list(a)for a in E]==r['edge_lists'];assert r['abstract_cover_possible']is not None
  if r['simple']:
   a,b=direct(r['simple'],E,R);checks+=a;cross+=b;directn+=1;assert not r['abstract_cover_possible']
  else:
   T,A,N,F=build_graph(E,R,11);assert len(T)==r['candidate_triples']and N==r['conflicts']and len(F)==r['five_sets'];
   if r['abstract_cover_possible']:audit_cover(T,A,F,r['witness']);abstract+=1
   else:
    a,b=independent_unsat(T,A,F);branch+=1;nodes+=a;seen+=b
 assert directn==452 and branch==27 and abstract==8
 D12=sorted(distributions(12));assert len(D12)==630;out=[];bad=[]
 for z in D12:
  cs,ms=map(list,zip(*z));good=[]
  for i in range(4):
   if cs[i]:
    q=cs.copy();q[i]=0;k=canonical(q,ms)
    if not P[k]['abstract_cover_possible']:good.append(('corner',i,k))
   if ms[i]:
    q=ms.copy();q[i]-=1;k=canonical(cs,q)
    if not P[k]['abstract_cover_possible']:good.append(('interior',i,k))
  if not good:bad.append(z)
  out.append({'cs':cs,'ms':ms,'excluded_deletions':len(good),'one_certificate':good[:1]})
 assert bad==[tuple((0,a)for a in (2,4,2,4)),tuple((0,a)for a in (3,3,3,3))]
 if (D/'abstract12.json').exists():
  A=json.loads((D/'abstract12.json').read_text());assert {tuple(x['ms'])for x in A}=={(2,4,2,4),(3,3,3,3)}
  for z in A:
   E,R=geometry([0]*4,z['ms']);T,Q,N,F=build_graph(E,R,12);audit_cover(T,Q,F,z['triples'])
 D13=sorted(distributions(13));B12=set(bad);O13=[]
 for z in D13:
  cs,ms=map(list,zip(*z));good=[]
  for i in range(4):
   if cs[i]:
    q=cs.copy();q[i]=0;k=canonical(q,ms)
    if k not in B12:good.append(('corner',i,k))
   if ms[i]:
    q=ms.copy();q[i]-=1;k=canonical(cs,q)
    if k not in B12:good.append(('interior',i,k))
  assert good;O13.append({'cs':cs,'ms':ms,'one_certificate':good[0]})
 assert len(D13)==790
 R0={'n11_classes':len(P),'direct_certificates':directn,'direct_interval_checks':checks,'direct_crossing_checks':cross,'nontrivial_exclusions':branch,'independent_unit_branch_nodes':nodes,'memoized_no_states':seen,'abstract_possible':abstract,'n12_classes':len(D12),'n12_excluded_by_one_deletion':len(D12)-len(bad),'n12_unresolved':bad,'n12_deletion_certificate':out,'n13_classes':len(D13),'n13_excluded':len(O13),'n13_deletion_certificate':O13};print(json.dumps(R0,indent=2,sort_keys=True))
if __name__=='__main__':main()
