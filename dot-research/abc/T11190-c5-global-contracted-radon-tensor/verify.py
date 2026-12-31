
from fractions import Fraction as F
from itertools import combinations as C
from math import lcm
from collections import Counter
from functools import cmp_to_key
import json,sys
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'input.json'))
def mask(J):return sum(1<<i for i in J)
def det(M):
 M=[list(r)for r in M];n=len(M);s=1;d=1
 for i in range(n-1):
  j=next((j for j in range(i,n)if M[j][i]),None)
  if j is None:return 0
  if i!=j:M[i],M[j]=M[j],M[i];s=-s
  a=M[i][i]
  for j in range(i+1,n):
   for k in range(i+1,n):
    v=M[j][k]*a-M[j][i]*M[i][k];assert v%d==0;M[j][k]=v//d
  d=a
 return s*M[-1][-1]
def sgn(v):return 1 if v>0 else -1
def run(stock):
 P=[tuple(map(F,p))for p in stock['P']];den=lcm(*(x.denominator for p in P for x in p));P=[tuple(int(x*den)for x in p)for p in P]
 n=len(P);ALL=(1<<n)-1;m=n-3;H=[sum(x*x for x in p)for p in P]
 J4=list(C(range(n),4));J5=list(C(range(n),5));J3=list(C(range(n),3));J2=list(C(range(n),2))
 M4=[mask(J)for J in J4];M3=[mask(J)for J in J3]
 d4={J:det([(1,*P[i])for i in J])for J in J4}
 d5={J:sum((-1)**k*d4[J[:k]+J[k+1:]]*H[i]for k,i in enumerate(J))for J in J5}
 assert all(d4.values())and all(d5.values())
 # Unique actual Radon partition of every six-set.
 R2=set();R3=set()
 for J in C(range(n),6):
  c=[(-1)**k*d5[J[:k]+J[k+1:]]for k in range(6)]
  a=mask(i for i,c in zip(J,c)if c>0);b=mask(J)^a
  assert min(a.bit_count(),b.bit_count())>=2
  if a.bit_count()==3:
   R3.add((min(a,b),max(a,b)))
  else:
   if a.bit_count()==4:a,b=b,a
   R2.add((a,b))
 def r(e,q):return (e,q)in R2
 def ell(a,b):return (min(a,b),max(a,b))in R3
 def labels(m):return tuple(i for i in range(n)if m>>i&1)
 def orient(A,i,j):
  J=A+(i,j);d=d5[tuple(sorted(J))];par=sum(J[x]>J[y]for x in range(5)for y in range(x+1,5))
  return sgn(d)*(-1 if par%2 else 1)
 # Independent complete triangular face and deletion-face inventory.
 facets={}
 for J in J4:
  off={}
  for i in range(n):
   if i in J:continue
   K=tuple(sorted(J+(i,)));off[i]=sgn(d5[K])*(-1 if sum(j>i for j in J)%2 else 1)
  facets[J]=off
 def faces(excluded=-1):
  F=set()
  for J,sg in facets.items():
   if excluded in J:continue
   S={s for i,s in sg.items()if i!=excluded}
   if len(S)==1:F.update(mask(B)for B in C(J,3))
  return F
 Face=faces();deleted=[faces(i)for i in range(n)]
 # Exact pair exposure depths from the rank-three quotient. A central
 # hemisphere chamber has a vertex where two independent projected
 # vectors are zero; the two zero labels can both be excluded by a
 # sufficiently small perturbation.
 pairdepth={};pairhist=Counter();pairrows=[];deep_pairs=set()
 def osign(J):
  return sgn(d5[tuple(sorted(J))])*(-1 if sum(J[x]>J[y]for x in range(5)for y in range(x+1,5))%2 else 1)
 for E0 in J2:
  em=mask(E0);O0=[i for i in range(n)if i not in E0];kk=n
  for i,j in C(O0,2):
   p0=sum(osign(E0+(i,j,x))>0 for x in O0 if x!=i and x!=j)
   kk=min(kk,p0,len(O0)-2-p0)
  R=[q for e,q in R2 if e==em];w0=len(R);inter=ALL
  for q in R:inter&=q
  assert (kk==0)==(not R)
  if R:assert (kk==1)==bool(inter)
  pairdepth[em]=kk;pairhist[kk]+=1
  if kk>=2:deep_pairs.add(em)
  pairrows.append([em,kk,w0,inter if R else None])
 def ball_min(m,k):return k*(k+1)*(3*m-4*k-2)//6
 counters=Counter();rowcounts=Counter();depthhist=Counter();depthweight=Counter();minsum=0;residualsum=0;pairbound=0
 weight_by_core={0:Counter(),1:Counter(),2:Counter()}
 grand=0;rows=[];coeff_control=[]
 for A in J3:
  a=mask(A);O=[i for i in range(n)if i not in A]
  E=[(1<<x,a^(1<<x))for x in A]
  # Quotient determinant signs directly from ordered original five minors.
  sig={(i,j):orient(A,i,j)for i,j in C(O,2)}
  def sij(i,j):return sig[i,j]if i<j else -sig[j,i]
  T={}
  for B in C(O,3):
   b=mask(B);i,j,k=B
   v=int(sij(i,j)==sij(j,k)==sij(k,i))
   val=int(ell(a,b))+sum(r(e,b|x)for x,e in E)
   assert val in (0,1)and v==val
   T[b]=v;counters['row_triples']+=1
  Pset={b for b,v in T.items()if v};w=len(Pset);grand+=w
  # Choose a minimum-depth bounding line and recover its exact angular
  # word without floating angles from rank-two ordered determinant signs.
  h={v:sum(sij(v,j)>0 for j in O if j!=v)for v in O}
  k,v,side=min((min(h[v],m-1-h[v]),v,1 if h[v]<=m-1-h[v]else -1)for v in O)
  eps={i:side*sij(v,i)for i in O if i!=v}
  order=sorted(eps,key=cmp_to_key(lambda i,j: -eps[i]*eps[j]*sij(i,j)))
  assert all(eps[i]*eps[j]*sij(i,j)>0 for i,j in C(order,2))
  word=''.join('A'if eps[i]>0 else 'B'for i in order)
  word=word+'B'if side==1 else 'B'+word
  l=m-k;d=l-k-1;assert word.count('A')==k and word.count('B')==l and d>=0
  ac=bc=0;ss=[]
  for t in word:
   if t=='A':ac+=1;ss.append(bc-ac)
   else:bc+=1
   assert 0<=bc-ac<=l-k
  assert all(0<=s<=d for s in ss)
  lower=ball_min(m,k);resid=sum(s*(d-s)for s in ss);assert w==lower+resid
  depthhist[k]+=1;depthweight[k]+=w;minsum+=lower;residualsum+=resid
  pk=max(pairdepth[mask(E1)]for E1 in C(A,2));assert k>=pk;pairbound+=ball_min(m,pk)
  assert (k==0)==(not Pset)
  assert (a in Face)==(not Pset)
  if not Pset:rowcounts['face']+=1;core=None
  else:
   inter=ALL
   for b in Pset:inter&=b
   rk=inter.bit_count();assert rk<=2 and (rk!=0)==(k==1)
   assert all((a in deleted[x])==bool(inter>>x&1)for x in O)
   if rk==2:assert w==m-2
   elif rk==1:assert w>=2*(m-3)
   else:assert w>=3*m-10
   rowcounts['nonface_core_'+str(rk)]+=1;weight_by_core[rk][w]+=1;core=inter
   if rk==0 and w==3*m-10:counters['sharp_empty_core_rows']+=1
  for Q in C(O,4):
   q=mask(Q);Bs=[q^(1<<x)for x in Q]
   vv=sum(ell(a,b)for b in Bs);us=[int(r(e,q))for x,e in E];u=sum(us)
   ws=[sum(r(e,b|x)for b in Bs)for x,e in E];w0=sum(ws)
   assert u+vv in (0,2)
   assert all(x+y in (0,2)for x,y in zip(us,ws))
   assert vv+w0 in (0,2)
   assert sum(T[b]for b in Bs)==vv+w0
   if u+vv==2:assert ws==us
   else:assert w0 in (0,2)and sum(v!=0 for v in ws)<=1
   counters['seven_boundary_cases']+=1;counters['u_v_w_%d_%d_%d'%(u,vv,w0)]+=1
  # Every basepoint representative is a chain graph.
  for v in O:
   K=[i for i in O if i!=v];adj={i:{j for j in K if j!=i and T[(1<<v)|(1<<i)|(1<<j)]}for i in K}
   color={}
   for i in K:
    if i in color:continue
    color[i]=0;stack=[i]
    while stack:
     x=stack.pop()
     for y in adj[x]:
      if y in color:assert color[y]!=color[x]
      else:color[y]=color[x]^1;stack.append(y)
   for col in (0,1):
    side=[i for i in K if color[i]==col]
    assert all(adj[x]<=adj[y]or adj[y]<=adj[x]for x,y in C(side,2))
   counters['chain_rows']+=1
  rows.append(dict(A=a,w=w,repair=core,depth=k,word=word,residual=resid))
 assert grand==2*(len(R2)+len(R3))+2*len(R2)==minsum+residualsum
 deep_fives=[mask(S)for S in J5 if all(any(mask(E0)in deep_pairs for E0 in C(A,2))for A in C(S,3))]
 result=dict(id=stock['id'],n=n,GP4=len(d4),GP5=len(d5),R2=len(R2),R3=len(R3),sum_rows=grand,face_rows=rowcounts,weight_by_core=weight_by_core,counts=counters,rows=rows,pair_depth_hist=pairhist,triangle_depth_hist=depthhist,triangle_depth_weights=depthweight,min_sum=minsum,residual_sum=residualsum,pair_depth_lower_sum=pairbound,deep_pair_safe5=deep_fives,pair_rows=pairrows)
 print('STOCK',stock['id'],n,'R2R3',len(R2),len(R3),'sum',grand,'face_rows',dict(rowcounts),'checks',dict(counters),flush=True)
 return result
results=[run(x)for x in D['stocks']]
import hashlib
for r in results:
 rows=r.pop('rows');r['row_sha256']=hashlib.sha256(json.dumps(rows,separators=(',',':')).encode()).hexdigest();r['pair_rows_sha256']=hashlib.sha256(json.dumps(r.pop('pair_rows'),separators=(',',':')).encode()).hexdigest();r['sharp_empty_masks']=[x['A']for x in rows if x['repair']==0 and x['w']==3*(r['n']-3)-10]
print('RAW',json.dumps(results,separators=(',',':')))
