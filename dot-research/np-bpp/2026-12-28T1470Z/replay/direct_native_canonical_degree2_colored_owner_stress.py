# Canonical vector identity bank degree2 supported exact owner testers; search formal quadratic
# annihilator of owner spans. Finite actual raw control, no general feasible certificate.
import sys,json,itertools
def insert(B,z,w=0):
 while z:
  k=z.bit_length()-1
  if k in B:a,b=B[k];z^=a;w^=b
  else:B[k]=(z,w);return True,z,w
 return False,0,w
def bits(x):
 while x:
  b=x&-x;yield b.bit_length()-1;x^=b
def parity(x):return x.bit_count()&1
D=json.load(open(sys.argv[1]));out=[]
for R in D:
 rows=R['rows'];n=R['N'];mons=[0]+[1<<i for i in range(n)]+[(1<<i)|(1<<j)for i,j in itertools.combinations(range(n),2)];idx={m:i for i,m in enumerate(mons)};bank=[]
 def poly(ms):
  v=0
  for m in ms:v^=1<<idx[m]
  return v
 for r,c in enumerate(rows):
  b=[0]+[1<<i for i in c];bank.append((r,'parity',poly(b)))
  for i in range(n):bank.append((r,'parity_x_'+str(i),poly([m|(1<<i)for m in b])))
  for i,j in itertools.combinations(c,2):bank.append((r,'pair_'+str(i)+'_'+str(j),poly([(1<<i)|(1<<j)])))
 B={};rels=[]
 for j,(r,name,v)in enumerate(bank):
  ok,z,w=insert(B,v>>1,1<<j)
  if not ok:rels.append(w)
 t=len(rels);U=[[0]*len(mons) for _ in rows];const=0
 for h,w in enumerate(rels):
  s=0
  for j in bits(w):
   r,name,v=bank[j];s^=v
   for k in bits(v):U[r][k]^=1<<h
  assert s in (0,1);const|=s<<h
 spans=[]
 for g in U:
  B0={}
  for u in g:insert(B0,u)
  spans.append([v for v,w in B0.values()])
 offsets=[i*t-i*(i-1)//2 for i in range(t)]
 def ev(v):
  return sum((v>>i)<<offsets[i] for i in bits(v)) # q variables x_i x_j, j>=i
 S={};count=0
 for G in spans:
  E=[ev(v)for v in G]
  for e in E:insert(S,e);count+=1
  for i,j in itertools.combinations(range(len(G)),2):insert(S,ev(G[i]^G[j])^E[i]^E[j]);count+=1
 rank=len(S);ok,z,w=insert(S,ev(const),1)
 rec={'seed':R['seed'],'N':n,'actual_min_bad':R['allword_min_bad'],'testers':len(bank),'relations':t,'owner_span_dims':[len(G)for G in spans],'quadratic_variables':t*(t+1)//2,'equations':count,'annihilator_constraint_rank':rank,'certificate_exists':ok}
 if ok:
  ans=0
  for k,(v,rhs)in sorted(S.items()):
   if parity(v&ans)!=rhs:ans^=1<<k
  assert parity(ev(const)&ans)==1
  assert all(parity(ev(v)&ans)==0 for G in spans for v in G)
  assert all(parity((ev(u^v)^ev(u)^ev(v))&ans)==0 for G in spans for u,v in itertools.combinations(G,2))
  terms=[(i,j)for i in range(t)for j in range(i,t)if ans>>(offsets[i]+j-i)&1]
  A=[0]*t
  for i,j in terms:
   if i!=j:A[i]^=1<<j;A[j]^=1<<i
  rankP={}
  for v in A:insert(rankP,v)
  rec.update({'quadratic_terms':terms,'quadratic_polar_rank':len(rankP),'b_hex':hex(const),'canonical_relation_bitmasks':[hex(w)for w in rels]})
  for x in range(1<<n):
   active=[r for r,c in enumerate(rows)if sum(x>>i&1 for i in c)!=1]
   assert len(active)>=2
 out.append(rec);print({k:v for k,v in rec.items()if k not in ['quadratic_terms','canonical_relation_bitmasks','b_hex']},flush=True)
open(sys.argv[2],'w').write(json.dumps({'scope':'exact full canonical degree2 tester-relation quadratic owner-span annihilator, scoped finite controls only','records':out},indent=2)+'\n')
