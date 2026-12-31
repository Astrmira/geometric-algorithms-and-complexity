# Actual rational physical lifts, independently exact support and circuit proofs.
import json,itertools,math,time
from pathlib import Path
D=Path(__file__).resolve().parent
def mask(I):return sum(1<<i for i in I)
def det(A):
 A=[list(r)for r in A];n=len(A);s=1;d=1
 for k in range(n-1):
  h=next((j for j in range(k,n)if A[j][k]),None)
  if h is None:return 0
  if h!=k:A[k],A[h]=A[h],A[k];s=-s
  b=A[k][k]
  for i in range(k+1,n):
   for j in range(k+1,n):
    v=A[i][j]*b-A[i][k]*A[k][j];assert v%d==0;A[i][j]=v//d
   A[i][k]=0
  d=b
 return s*A[-1][-1]
def check(S):
 t=S['t'];e=S['exponents'];s=S['signs'];q=S['epsilon_power'];n=len(t);assert n==16 and set(e)==set(range(1,17)) and all(a in (-1,1)for a in s)and t==list(range(1,17))and q>=40
 # Exact positive-scaled raw physical lifts. Each z is s_i / 2^(q e_i).
 Y=[]
 for a,b,c in zip(t,e,s):
  d=1<<(q*b);d2=d*d
  Y.append([a*d2,a*a*d2,c*d,d2,(a*a+a**4)*d2+1])
 Y.append([0,0,0,0,1])
 # Check actual minors, not a leading term-only abstract sign bank.
 M={};minorchecks=0
 for I in itertools.combinations(range(n+1),5):
  det0=det([Y[j]for j in I]);assert det0
  J=[j for j in I if j<n];p=min(J,key=lambda j:e[j]);pred=(-1)**J.index(p)*s[p]
  assert (1 if det0>0 else -1)==pred;M[I]=det0;minorchecks+=1
 # Complete actual strict spherical triple catalogue of 17 sites (no designated pole).
 T=set();supports=0
 for I in itertools.combinations(range(n+1),4):
  pos=[];neg=[]
  for j in range(n+1):
   if j in I:continue
   k=tuple(sorted((*I,j)));v=M[k]*(-1)**sum(i>j for i in I)
   (pos if v>0 else neg).append(j)
  for J in (pos,neg):
   if len(J)>3:continue
   for K in itertools.combinations(I,3-len(J)):T.add(mask((*J,*K)))
  supports+=1
 H=[f for f in (mask(I)for I in itertools.combinations(range(n+1),5))if not any(mask(J)in T for J in itertools.combinations([i for i in range(n+1)if f>>i&1],3))]
 # Independently build the outerplanar visibility graph and literal
 # sixth-row conformal dependencies for each chosen safe five / each pole.
 rec=[];crosschecks=0;cchecks=0;certs=0
 for pole in range(n+1):
  V=[i for i in range(n)if i!=pole];anchor={}
  for a in (-1,1):
   Q=[i for i in V if s[i]==a]
   if Q:anchor[a]=min(Q,key=lambda i:e[i])
  V=[i for i in V if i not in anchor.values()]
  bad=set()
  for i,j in itertools.combinations(V,2):
   if all(e[k]<min(e[i],e[j])for k in V if i<k<j):bad.add((i,j))
  for (i,k),(j,l) in itertools.combinations(sorted(bad),2):
   assert not(i<j<k<l or j<i<l<k);crosschecks+=1
  A={i:{j for j in V if tuple(sorted((i,j)))in bad}for i in V};order=[]
  while A:
   i=min(A,key=lambda i:(len(A[i]),i));assert len(A[i])<=2
   order.append((i,tuple(sorted(A[i]))))
   for j in A[i]:A[j].remove(i)
   del A[i]
  col={}
  for i,nn in order[::-1]:col[i]=next(c for c in range(3)if all(col[j]!=c for j in nn))
  assert all(col[i]!=col[j]for i,j in bad)
  X=max(([i for i in V if col[i]==c]for c in range(3)),key=len);F=X[:5];assert len(F)==5
  assert all((i,j)not in bad for i,j in itertools.combinations(F,2))
  local=[]
  for I in itertools.combinations(F,3):
   i,j,k=I;q0=min(I,key=lambda x:e[x]);p=anchor[s[q0]]
   a=next(a for a in V if i<a<j and e[a]>min(e[i],e[j]));b=next(b for b in V if j<b<k and e[b]>min(e[j],e[k]))
   assert e[p]<e[q0]<min(e[a],e[b]) and p not in (i,a,j,b,k) and s[p]==s[q0]
   J=tuple(sorted((i,j,k,a,b,p)));v=[(-1)**h*M[J[:h]+J[h+1:]]for h in range(6)]
   sign=1 if v[J.index(i)]>0 else -1
   assert {x for x,w in zip(J,v)if sign*w>0}==set(I) and all(v)
   assert all(sum(w*Y[x][g]for x,w in zip(J,v))==0 for g in range(5));cchecks+=5;certs+=1
   assert mask(I)not in T
   local.append({'target':I,'circuit':J,'orientation':sign})
  assert mask(F)in H and pole not in F
  count=sum(not(f>>pole&1)for f in H);assert count>0
  rec.append({'pole':pole,'anchors':anchor,'safe_five':F,'available':len(V),'color_sizes':[sum(k==c for k in col.values())for c in range(3)],'safe_five_count':count,'circuits':local})
 # All independent five sets of the common global graph are spherical
 # safe (irrespective of pole). The reserved signed anchor can itself be
 # the designated excluded pole, since every circuit witness outside F is negative.
 AN={a:min((i for i in range(n)if s[i]==a),key=lambda j:e[j])for a in set(s)}
 VG=[i for i in range(n)if i not in AN.values()]
 BG={(i,j)for i,j in itertools.combinations(VG,2)if all(e[k]<min(e[i],e[j])for k in VG if i<k<j)}
 GI=[mask(F)for F in itertools.combinations(VG,5)if all(q not in BG for q in itertools.combinations(F,2))]
 assert set(GI)<=set(H)
 counts=[sum(not(f>>j&1)for f in GI)for j in range(n+1)]
 m0=21 if len(AN)==1 else 6;m1=6 if len(AN)==1 else 1
 assert all(c>=(m0 if j==n or j in AN.values()else m1)for j,c in enumerate(counts))
 return dict(name=S['name'],common_graph_independent_fives=len(GI),common_graph_all_pole_min=min(counts),common_graph_original_pole=counts[n],common_graph_pole_counts=counts,exact_minors=minorchecks,support_rows=supports,spherical_triples=len(T),spherical_safe_fives=len(H),crossing_graph_checks=crosschecks,safe_triple_circuit_certificates=certs,circuit_coordinate_checks=cchecks,min_pole_safe=min(x['safe_five_count']for x in rec),max_pole_safe=max(x['safe_five_count']for x in rec),pole_controls=rec)
if __name__=='__main__':
 print(json.dumps([check(S)for S in json.loads((D/'input.json').read_text())],indent=2,sort_keys=True))
