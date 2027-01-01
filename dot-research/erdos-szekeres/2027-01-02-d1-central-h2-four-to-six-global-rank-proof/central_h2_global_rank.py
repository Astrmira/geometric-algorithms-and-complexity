#!/usr/bin/env python3
import itertools,json,hashlib,collections,time,sys
from pathlib import Path
from pysat.solvers import Solver
from pysat.card import CardEnc,EncType
T=[]
for m in range(512):
 if all(not(m>>(u*3+c)&1) or all(m>>(i*3+j)&1 for i in range(u+1) for j in range(c+1)) for u in range(3) for c in range(3)):T.append(m)
rect=lambda a,b:sum(1<<(u*3+c) for u in range(a) for c in range(b))
S=[i for i,t in enumerate(T) if not(t&~rect(3,2))];V=[i for i,t in enumerate(T) if not(t&~rect(2,3))];D=sorted(set(S)&set(V));E=sorted(set(range(20))-set(S)-set(V))
SS=[('S',i) for i in S];VV=[('V',i) for i in V];W=[('W',i) for i in range(20)];OW=[('W',i) for i in E];pts=SS+VV+W
def generate(heavy=False,mmin=3,mmax=6):
 nv=0;C=[];R={};O={};Q={};X={};Y={};B={};NG={};G=collections.Counter();defs={};names={}
 def var(k):
  nonlocal nv
  nv+=1;names[nv]=k;return nv
 def neg(x):return not x if x is True or x is False else -x
 def add(g,L):
  L=list(L)
  if any(x is True for x in L):return
  L=set(x for x in L if x is not False)
  if any(-x in L for x in L):return
  C.append(tuple(sorted(L)));G[g]+=1
 def AND(L):
  L=list(L)
  if any(x is False for x in L):return False
  L=tuple(sorted(set(x for x in L if x is not True)))
  if not L:return True
  if any(-l in L for l in L):return False
  if len(L)==1:return L[0]
  if L in defs:return defs[L]
  z=var(('and',L));defs[L]=z
  for l in L:add('and',[-z,l])
  add('and',[z]+[-l for l in L]);return z
 def OR(L):return neg(AND(neg(x) for x in L))
 def atmost(g,L,k):
  nonlocal nv
  L=list(L);k-=sum(x is True for x in L);L=[x for x in L if x is not True and x is not False]
  if k<0:add(g,[]);return
  if k>=len(L):return
  enc=CardEnc.atmost(lits=L,bound=k,top_id=nv,encoding=EncType.seqcounter);nv=max(nv,enc.nv)
  for c in enc.clauses:add(g,c)
 def atleast(g,L,k):
  L=list(L);atmost(g,[neg(x) for x in L],len(L)-k)
 present={i:var(('present',i)) for i in pts}
 atmost('total',list(present.values()),21);atleast('total',list(present.values()),21)
 atmost('outer_count',[present[i] for i in OW],mmax);atleast('outer_count',[present[i] for i in OW],mmin)
 for i in SS+VV:add('isolated_exclusive',[-present[i],-present['W',i[1]]])
 def lt(i,j):return T[i[1]]!=T[j[1]] and not(T[j[1]]&~T[i[1]])
 def ori(i,j,k):
  t=tuple(sorted((i,j,k)))
  if t not in O:O[t]=var(('sign',t))
  z=O[t];return -z if ((i>j)+(i>k)+(j>k))%2 else z
 for i,j in itertools.combinations(pts,2):
  pp=AND([present[i],present[j]])
  if i[0]!='S' or j[0]!='V':
   # pairs outside actual S,V cross are B if both present
   if i[1]==j[1]:
    add('sameB_type',[neg(pp)]);x=y=True
   elif lt(i,j):x=y=True
   elif lt(j,i):x=y=False
   else:x=y=var(('B_order',i,j))
  else:
   # S label i, V label j. C allowed only S->V
   if i[1]==j[1]:x=True;y=False
   else:
    x=True if lt(i,j) else var(('cross_x',i,j))
    y=False if lt(j,i) else var(('cross_y',i,j))
    # If type i larger, only B i->j or C => x true.
    # If j larger, only B j->i or C => y false.
    add('C_direction',[neg(pp),x,neg(y)])
  X[i,j]=x;X[j,i]=neg(x);Y[i,j]=y;Y[j,i]=neg(y)
  B[i,j]=AND([pp,x,y]);B[j,i]=AND([pp,neg(x),neg(y)])
  if i[0]=='S' and j[0]=='V':NG[i,j]=AND([pp,x,neg(y)])
 for i in SS:add('source_nonempty',[-present[i]]+[NG[i,j] for j in VV])
 for j in VV:add('sink_nonempty',[-present[j]]+[NG[i,j] for i in SS])
 # For large outer W, no nonisolated can be before it (if either cell
 # (3,2)/(2,3) exists, an earlier C-pair contradicts extending ranks).
 for w in OW:
  if T[w[1]]&(1<<(2*3+1)|1<<(1*3+2)):
   for i in SS+VV:add('outer_front',[-present[w],-present[i],X[w,i]])
 # x,y transitivity conditioned on actual presence
 for i,j,k in itertools.permutations(pts,3):
  for F in (X,Y):
   if F[i,j] is False or F[j,k] is False or F[i,k] is True:continue
   add('order_trans',[-present[i],-present[j],-present[k],neg(F[i,j]),neg(F[j,k]),F[i,k]])
 for i,j in itertools.permutations(pts,2):
  b=B[i,j]
  if b is False:continue
  E0=[]
  for z in range(9):
   if (T[i[1]]&~T[j[1]])>>z&1:E0.append((z//3+1,z%3+1,var(('rank',i,j,z))))
  if not E0:add('ideal_separation',[neg(b)]);continue
  R[i,j]=E0;add('rank_choice',[neg(b)]+[z[2] for z in E0])
  for u,c,z in E0:add('rank_choice',[-z,b])
  for a,b0 in itertools.combinations(E0,2):add('rank_choice',[-a[2],-b0[2]])
 print('initial',nv,len(C),'rankEdges',len(R),flush=True)
 for i in pts:
  m=T[i[1]]
  for z in range(9):
   if not(m>>z&1):continue
   u=z//3+1;c=z%3+1
   if any(u0>=u and c0>=c and (u0,c0)!=(u,c) and m>>(3*(u0-1)+c0-1)&1 for u0 in range(1,4) for c0 in range(1,4)):continue
   add('maximal_global_cell',[-present[i]]+[v for j in pts if j!=i for u0,c0,v in R.get((i,j),[]) if u0==u and c0==c])
 for (i,j),E0 in R.items():
  for u,c,z in E0:
   if u>=2:add('cup_witness',[-z]+[AND([r,ori(i,j,k)]) for k in pts if k!=i and k!=j for u0,c0,r in R.get((j,k),[]) if u0==u-1])
   if c>=2:add('cap_witness',[-z]+[AND([r,-ori(i,j,k)]) for k in pts if k!=i and k!=j for u0,c0,r in R.get((j,k),[]) if c0==c-1])
  for k in pts:
   if k==i or k==j or (j,k) not in R:continue
   q=ori(i,j,k)
   for u,c,a in E0:
    for u2,c2,b in R[j,k]:
     if u<=u2:add('cup_rank',[-a,-b,-q])
     if c<=c2:add('cap_rank',[-a,-b,q])
 print('ranks',nv,len(C),flush=True)
 # h2 K6 convex7 iff some outer w, actual C s->v, B cap3 from w to s,
 # and B cup3 from w to v. Include all possible intermediate actual labels.
 # Exact global rank constraints bound B chain lengths; use rank3/2
 # edge witnesses to prune hopeless path choices.
 for w in OW:
  caps={i:[] for i in SS};cups={i:[] for i in VV}
  for i in pts:
   if i==w or (w,i) not in R:continue
   e1c=OR(r for u,c,r in R[w,i] if c==3)
   e1u=OR(r for u,c,r in R[w,i] if u==3)
   if e1c is False and e1u is False:continue
   for j in pts:
    if j==w or j==i or (i,j) not in R:continue
    ec=OR(r for u,c,r in R[i,j] if c>=2);eu=OR(r for u,c,r in R[i,j] if u>=2)
    ac=AND([e1c,ec,-ori(w,i,j)]);au=AND([e1u,eu,ori(w,i,j)])
    if ac is not False:
     for s in SS:
      if s in (i,j,w) or (j,s) not in R:continue
      caps[s].append(AND([ac,B[j,s],-ori(i,j,s)]))
    if au is not False:
     for v in VV:
      if v in (i,j,w) or (j,v) not in R:continue
      cups[v].append(AND([au,B[j,v],ori(i,j,v)]))
  for i in caps:caps[i]=OR(caps[i])
  for j in cups:cups[j]=OR(cups[j])
  for s in SS:
   for v in VV:add('forbidden_convex7',[neg(caps[s]),neg(cups[v]),neg(NG[s,v])])
 print('no7',nv,len(C),flush=True)
 if heavy:
  # all quadruple signotope necessities in actual x order; for light
  # model no actual geometric realizability is asserted.
  bad=[z for z in itertools.product((-1,1),repeat=4) if sum(z[i]!=z[i+1] for i in range(3))>1]
  for t in itertools.combinations(pts,4):
   # same type forbidden presence if either W
   if any(i[1]==j[1] and (i[0]=='W' or j[0]=='W') for i,j in itertools.combinations(t,2)):continue
   for z in itertools.permutations(t):
    if any(X[i,j] is False for i,j in itertools.combinations(z,2)):continue
    cond=[-present[i] for i in z]+[neg(X[i,j]) for i,j in zip(z,z[1:])];q=[ori(*a) for a in itertools.combinations(z,3)]
    for p in bad:add('signotope',cond+[-a*b for a,b in zip(p,q)])
 return nv,C,G,names,present
if __name__=='__main__':
 heavy='heavy' in sys.argv;nums=[int(x) for x in sys.argv[1:] if x.isdigit()];mmin=nums[0] if nums else 3;mmax=nums[1] if len(nums)>1 else 6
 name='central-h2-global-%d-%d-%s'%(mmin,mmax,'heavy' if heavy else 'light')
 t=time.time();nv,C,G,L,P=generate(heavy,mmin,mmax);fn=Path(name+'.cnf')
 with fn.open('w') as f:
  print('p cnf',nv,len(C),file=f)
  for c in C:print(*c,0,file=f)
 h=hashlib.sha256(fn.read_bytes()).hexdigest()
 print('CNF',nv,len(C),dict(G),h,time.time()-t,flush=True)
 Path(name+'.json').write_text(json.dumps(dict(vars=nv,clauses=len(C),groups=G,sha=h,heavy=heavy,mmin=mmin,mmax=mmax)))
 with Solver(name='cadical300',bootstrap_with=C,with_proof=True) as s:
  ans=s.solve();st=s.accum_stats()
  print('SAT' if ans else 'UNSAT',st,time.time()-t,flush=True)
  if ans:
   model=s.get_model();Path(name+'.model.json').write_text(json.dumps(model));M=set(x for x in model if x>0);print('PRESENT',[i for i in pts if P[i] in M],flush=True)
   with open(name+'.model-names.json','w') as f:json.dump({str(i):L[i] for i in M if i in L},f)
  else:
   proof=s.get_proof();Path(name+'.drat').write_text('\n'.join(proof)+'\n');print('proof',len(proof),flush=True)
