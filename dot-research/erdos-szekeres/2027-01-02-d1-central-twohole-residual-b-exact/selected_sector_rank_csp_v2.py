#!/usr/bin/env python3
"""Necessary local rank/geometry model on explicitly selected actual labels.
No cardinality/full-stock/witness-completeness clauses. Used only for local
obstruction proofs. SAT is a relaxation, not realizability."""
import itertools,json,pathlib,hashlib,collections,sys
class Model:
 def __init__(self,D):
  self.D=D;self.C=[];self.names={};self.gates={};self.ids={};self.groups=collections.Counter()
 def var(self,k):
  if k not in self.ids:
   i=len(self.ids)+1;self.ids[k]=i;self.names[i]=k
  return self.ids[k]
 @staticmethod
 def neg(x):return not x if isinstance(x,bool) else -x
 def add(self,g,L):
  L=list(L)
  if any(x is True for x in L):return
  q=set(x for x in L if x is not False)
  if any(-x in q for x in q):return
  self.C.append(tuple(sorted(q)));self.groups[g]+=1
 def AND(self,L):
  L=list(L)
  if any(x is False for x in L):return False
  q=tuple(sorted(set(x for x in L if x is not True)))
  if not q:return True
  if any(-x in q for x in q):return False
  if len(q)==1:return q[0]
  if q in self.gates:return self.gates[q]
  w=self.var(('and',q));self.gates[q]=w
  for x in q:self.add('gate',[-w,x])
  self.add('gate',[w]+[-x for x in q]);return w
 def OR(self,L):return self.neg(self.AND(self.neg(x) for x in L))
 def generate(self):
  D=self.D;A=D['a'];B=D['b'];K=D.get('K',A+B);L=D['labels'];self.L=L;n=len(L);V=range(n);idx={z['id']:i for i,z in enumerate(L)};assert len(idx)==n;T=[{(u,c) for c,h in enumerate(z['shape'],1) for u in range(1,h+1)} for z in L]
  assert all(len(z['shape'])==B and all(0<=h<=A for h in z['shape']) and all(x>=y for x,y in zip(z['shape'],z['shape'][1:])) for z in L)
  X={};Y={};BO={};CO={};R={}
  for i,j in itertools.combinations(V,2):
   X[i,j]=self.var(('x',i,j));X[j,i]=-X[i,j];Y[i,j]=self.var(('y',i,j));Y[j,i]=-Y[i,j]
  def ori(i,j,k):
   z=tuple(sorted((i,j,k)));v=self.var(('ori',*z));return -v if (int(i>j)+int(i>k)+int(j>k))%2 else v
  for i,j,k in itertools.permutations(V,3):
   for Z in (X,Y):self.add('order_trans',[-Z[i,j],-Z[j,k],Z[i,k]])
   # For actual x order, signotope transitivity optional omitted: necessary
   # pair/turn/path clauses below suffice for our selected obstruction tasks.
  for i,j in itertools.permutations(V,2):
   BO[i,j]=self.AND((X[i,j],Y[i,j]));CO[i,j]=self.AND((X[i,j],-Y[i,j]));d=sorted(T[i]-T[j]);R[i,j]=[(u,c,self.var(('rank',i,j,u,c))) for u,c in d]
   self.add('rank_domain',[-BO[i,j]]+[z for u,c,z in R[i,j]])
   for u,c,z in R[i,j]:self.add('rank_domain',[-z,BO[i,j]])
   for (u,c,z),(v,e,t) in itertools.combinations(R[i,j],2):self.add('rank_unique',[-z,-t])
   if L[i].get('role') in ('V','W') or L[j].get('role') in ('S','W'):self.add('role',[-CO[i,j]])
  for i,j,k in itertools.permutations(V,3):
   o=ori(i,j,k)
   self.add('mixed_turn',[-BO[i,j],-CO[j,k],-o]);self.add('mixed_turn',[-CO[i,j],-BO[j,k],o]);self.add('d1',[-CO[i,j],-CO[j,k],-o])
   for u,c,s in R[i,j]:
    for v,e,t in R[j,k]:
     if u<=v:self.add('rank_turn',[-s,-t,-o])
     if c<=e:self.add('rank_turn',[-s,-t,o])
   # Genuine rank transfer on a negative pair with shared B successor.
   for u,c,s in R[i,k]:
    for v,e,t in R[j,k]:
     if u<v or c>e:self.add('cross_rank',[-CO[i,j],-s,-t])
  if D.get('full_stock'):
   # These witness-existence clauses are valid ONLY when every actual stock
   # label is selected. Do not enable on a proper subset.
   for i in V:
    for u,c in sorted(T[i]):
     if any((v,e)!=(u,c) and v>=u and e>=c for v,e in T[i]):continue
     self.add('full_maximal_witness',[z for j in V if j!=i for v,e,z in R[i,j] if (v,e)==(u,c)])
   for i,j in itertools.permutations(V,2):
    for u,c,z in R[i,j]:
     if u>1:self.add('full_cup_witness',[-z]+[self.AND((r,ori(i,j,k))) for k in V if k!=i and k!=j for v,e,r in R[j,k] if v==u-1])
     if c>1:self.add('full_cap_witness',[-z]+[self.AND((r,-ori(i,j,k))) for k in V if k!=i and k!=j for v,e,r in R[j,k] if e==c-1])
  for p,q,k in D.get('relations',[]):self.add('known_pair',[{'B':BO,'C':CO,'X':X,'Y':Y}[k][idx[p],idx[q]]])
  for p,q,r,s in D.get('signs',[]):self.add('known_turn',[ori(idx[p],idx[q],idx[r])*s])
  for group in D.get('no_c2_groups',[]):
   for p,q,r in itertools.permutations([idx[x] for x in group],3):self.add('known_no_c2',[-CO[p,q],-CO[q,r]])
  for options in D.get('some_relation',[]):self.add('known_some_relation',[{'B':BO,'C':CO,'X':X,'Y':Y}[k][idx[p],idx[q]] for p,q,k in options])
  for p,q,u,c in D.get('ranks',[]):self.add('known_rank',[next(z for v,e,z in R[idx[p],idx[q]] if (v,e)==(u,c))])
  for p,q,allowed in D.get('rank_domains',[]):
   S={tuple(z) for z in allowed};self.add('known_rank_domain',[z for u,c,z in R[idx[p],idx[q]] if (u,c) in S])
  for sign,path in D.get('paths',[]):
   z=[idx[p] for p in path]
   for i,j in zip(z,z[1:]):self.add('known_path',[BO[i,j]])
   for i,j,k in zip(z,z[1:],z[2:]):self.add('known_path',[ori(i,j,k)*sign])
  # Dynamic exact selected-chain existence flags for each start/end. No
  # repeated vertices can occur in a strict transitive X or Y order.
  def paths(Z,sg,maxlen,starts):
   P={};E={}
   for s in starts:
    for j in V:
     if s!=j:P[s,s,j]=Z[s,j];E[s,j,1]=Z[s,j]
   for h in range(2,maxlen+1):
    Q={}
    for s,u,v in itertools.permutations(V,3):
     if s not in starts:continue
     f=self.AND((Z[u,v],self.OR(self.AND((P.get((s,t,u),False),sg*ori(t,u,v))) for t in V if t!=u and t!=v)))
     if f is not False:Q[s,u,v]=f
    for s,v in itertools.permutations(V,2):
     if s not in starts:continue
     E[s,v,h]=self.OR(Q.get((s,u,v),False) for u in V if u!=s and u!=v)
    P=Q
   return E
  Xstarts=set(idx[z] for z in D.get('x_starts',idx));Ystarts=set(idx[z] for z in D.get('y_starts',idx));U=paths(X,1,A+1,Xstarts);H=paths(X,-1,min(K,D.get('extra_cap',K)+1),Xstarts);J=paths(Y,-1,B+1,Ystarts)
  for s,t in itertools.permutations(V,2):
   self.add('x_cup_bound',[self.neg(U.get((s,t,A+1),False))]);self.add('y_cap_bound',[self.neg(J.get((s,t,B+1),False))])
   if 'extra_cap' in D:self.add('x_cap_bound',[self.neg(H.get((s,t,D['extra_cap']+1),False))])
   for l in range(1,A+1):
    m=K+1-l;self.add('convex_bound',[self.neg(U.get((s,t,l),False)),self.neg(H.get((s,t,m),False))])
  self.T=T;self.X=X;self.Y=Y;self.R=R;self.idx=idx
  return self
 def write(self,p):
  p.write_text(f'p cnf {len(self.ids)} {len(self.C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in self.C))
 def coords_check(self):
  P=[tuple(z['point']) for z in self.L];n=len(P);V=range(n)
  assert len(set(P))==len({x for x,y in P})==len({y for x,y in P})==n
  def det(i,j,k):
   a,b,c=(P[v] for v in (i,j,k));return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
  U={};H={};O=[set() for _ in V];X=sorted(V,key=lambda i:P[i][0]);pos={i:j for j,i in enumerate(X)}
  for j in reversed(X):
   for i in X[:pos[j]]:
    if P[i][1]>P[j][1]:continue
    U[i,j]=max([1]+[U[j,k]+1 for k in X[pos[j]+1:] if (j,k) in U and det(i,j,k)>0]);H[i,j]=max([1]+[H[j,k]+1 for k in X[pos[j]+1:] if (j,k) in H and det(i,j,k)<0]);O[i]|={(u,c) for u in range(1,U[i,j]+1) for c in range(1,H[i,j]+1)}
  assert O==self.T
  A={}
  def val(x):return A[abs(x)] if x>0 else not A[abs(x)]
  for v,k in self.names.items():
   if k[0]=='x':a,b=k[1:];z=P[a][0]<P[b][0]
   elif k[0]=='y':a,b=k[1:];z=P[a][1]<P[b][1]
   elif k[0]=='ori':a,b,c=k[1:];s=det(a,b,c);assert s;z=s>0
   elif k[0]=='rank':a,b,u,c=k[1:];z=(a,b) in U and U[a,b]==u and H[a,b]==c
   else:assert k[0]=='and';z=all(val(x) for x in k[1])
   A[v]=z
  assert all(any(val(x) for x in c) for c in self.C);return len(A)
if __name__=='__main__':
 p=pathlib.Path(sys.argv[1]);D=json.loads(p.read_text());m=Model(D).generate();name=p.stem+'-selected';q=pathlib.Path(name+'.cnf');m.write(q);print('CNF',len(m.ids),len(m.C),hashlib.sha256(q.read_bytes()).hexdigest(),dict(m.groups),flush=True)
 if all('point' in z for z in D['labels']):print('TRUE COORD ASSIGNMENT PASS',m.coords_check(),flush=True)
 if 'solve' in sys.argv:
  from pysat.solvers import Solver
  with Solver(name='glucose4',bootstrap_with=m.C,with_proof=True) as s:
   s.conf_budget(100000);ans=s.solve_limited();print('DISCOVERY',ans,s.accum_stats(),flush=True)
   if ans is False:
    raw='\n'.join(s.get_proof())+'\n';pathlib.Path(name+'.drat').write_text(raw);pathlib.Path(name+'.rup').write_text(''.join(l+'\n' for l in raw.splitlines() if not l.startswith('d')))
