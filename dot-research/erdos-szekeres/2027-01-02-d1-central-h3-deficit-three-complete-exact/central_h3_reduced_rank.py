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
SS=[('S',i) for i in S];MM=[('M',i) for i in D];VV=[('V',i) for i in V];W=[('W',i) for i in range(20)];OW=[('W',i) for i in E];pts=SS+MM+VV+W;grouprank={'S':0,'M':1,'V':2}
def generate(heavy=False,mmin=0,mmax=6):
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
 for i in SS+MM+VV:add('isolated_exclusive',[-present[i],-present['W',i[1]]])
 def lt(i,j):return T[i[1]]!=T[j[1]] and not(T[j[1]]&~T[i[1]])
 def ori(i,j,k):
  t=tuple(sorted((i,j,k)))
  if t not in O:O[t]=var(('sign',t))
  z=O[t];return -z if ((i>j)+(i>k)+(j>k))%2 else z
 for i,j in itertools.combinations(pts,2):
  pp=AND([present[i],present[j]])
  cross=(i[0] in grouprank and j[0] in grouprank and grouprank[i[0]]<grouprank[j[0]])
  if not cross:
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
  if cross:NG[i,j]=AND([pp,x,neg(y)])
 for i in SS:add('source_nonempty',[-present[i]]+[NG[i,j] for j in MM+VV])
 for j in VV:add('sink_nonempty',[-present[j]]+[NG[i,j] for i in SS+MM])
 for m in MM:
  add('middle_in',[-present[m]]+[NG[i,m] for i in SS]);add('middle_out',[-present[m]]+[NG[m,j] for j in VV])
 add('height3',[present[m] for m in MM])
 # For large outer W, no nonisolated can be before it (if either cell
 # (3,2)/(2,3) exists, an earlier C-pair contradicts extending ranks).
 for w in OW:
  if T[w[1]]&(1<<(2*3+1)|1<<(1*3+2)):
   for i in SS+MM+VV:add('outer_front',[-present[w],-present[i],X[w,i]])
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
 # Genuine mixed convex chains (only necessary prohibitions, no
 # stretchability assumption): cap = B^j C^k, cup = C^l B^j.
 # C-chains of length 2 are caps because d=1.
 N2={}
 for s in SS:
  for v in VV:
   N2[s,v]=OR(AND([NG[s,m],NG[m,v]]) for m in MM)
  for m in MM:
   for v in VV:add('negative_cap',[neg(NG[s,m]),neg(NG[m,v]),-ori(s,m,v)])
 # Additional rank transfer across a negative pair with a common
 # positive successor: replacing a first edge by the smaller slope
 # preserves cup; replacing by the larger preserves cap.
 for (i,j),ng in NG.items():
  for k in pts:
   if k in (i,j) or (i,k) not in R or (j,k) not in R:continue
   for u,c,a in R[i,k]:
    for v,d,b in R[j,k]:
     if u<v or c>d:add('cross_rank',[neg(ng),-a,-b])
 L={};H={}
 for i,j in itertools.permutations(pts,2):L[i,j,1]=H[i,j,1]=B[i,j]
 for i,j in itertools.permutations(pts,2):
  l2=j[0] in ('M','V');l3=l2 and i[0] in ('S','W')
  h2=j[0]=='S';h3=j[0] in ('S','M') and i[0] in ('V','W')
  if (i,j) not in R or not (l2 or l3 or h2 or h3):
   L[i,j,2]=H[i,j,2]=L[i,j,3]=H[i,j,3]=False;continue
  A=[];F=[];A3=[];F3=[]
  for k in pts:
   if k in (i,j) or (i,k) not in R or (k,j) not in R:continue
   if l2:A.append(AND([OR(r for u,c,r in R[i,k] if u>=2),B[k,j],ori(i,k,j)]))
   if h2:F.append(AND([OR(r for u,c,r in R[i,k] if c>=2),B[k,j],-ori(i,k,j)]))
   u=OR(r for u,c,r in R[i,k] if u==3) if l3 else False;c=OR(r for u,c,r in R[i,k] if c==3) if h3 else False
   if u is False and c is False:continue
   for q in pts:
    if q in (i,j,k) or (k,q) not in R or (q,j) not in R:continue
    if l3:A3.append(AND([u,OR(r for u1,c1,r in R[k,q] if u1>=2),B[q,j],ori(i,k,q),ori(k,q,j)]))
    if h3:F3.append(AND([c,OR(r for u1,c1,r in R[k,q] if c1>=2),B[q,j],-ori(i,k,q),-ori(k,q,j)]))
  L[i,j,2]=OR(A);H[i,j,2]=OR(F);L[i,j,3]=OR(A3);H[i,j,3]=OR(F3)
 print('paths',nv,len(C),flush=True)
 for i,j in itertools.permutations(pts,2):
  lo2=OR([L[i,j,2]]+[AND([NG.get((i,k),False),B[k,j]]) for k in pts if k not in (i,j)])
  lo3=OR([L[i,j,3]]+[AND([NG.get((i,k),False),L[k,j,2]]) for k in pts if k not in (i,j)])
  up4=OR([AND([H[i,k,3],NG.get((k,j),False)]) for k in pts if k not in (i,j)]+[AND([H[i,k,2],N2.get((k,j),False)]) for k in pts if k not in (i,j)])
  up5=OR([AND([H[i,k,3],N2.get((k,j),False)]) for k in pts if k not in (i,j)])
  add('forbidden_convex7',[neg(lo3),neg(up4)]);add('forbidden_convex7',[neg(lo2),neg(up5)])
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
 heavy='heavy' in sys.argv;nums=[int(x) for x in sys.argv[1:] if x.isdigit()];mmin=nums[0] if nums else 0;mmax=nums[1] if len(nums)>1 else 6
 name='central-h3-reduced-%d-%d-%s'%(mmin,mmax,'heavy' if heavy else 'light')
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
