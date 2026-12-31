"""Independent stabilizer-block high-neighbor enumeration for five low labels.
Rather than enumerating all subsets then canonicalizing, split each current
high-column block by all possible next-row counts, exactly one orbit each."""
import itertools as it,sys,json,hashlib,collections,base64,gzip
V=range(16);L=range(5);H=range(5,16);U=(1<<16)-1
def mask(a):return sum(1<<i for i in a)
def bits(x):return [i for i in V if x>>i&1]
def choose(x,k):return [mask(a)for a in it.combinations(bits(x),k)]
def run(rep,iso):
 low=[0]*5
 for a,b in rep['E']:low[a]|=1<<b;low[b]|=1<<a
 degree={i:7 if low[i] else dict(zip(rep['isolated'],iso))[i]for i in L}
 order=[]
 while len(order)<5:
  z=min([i for i in L if i not in order],key=lambda i:(-(low[i]&mask(order)).bit_count(),-low[i].bit_count(),i));order.append(z)
 stats=collections.Counter();out=[];rows={}
 def check(final=False):
  forced=set();W=set();eq={i:set()for i in rows}
  for a,b in it.combinations(sorted(rows),2):
   A=low[a]|rows[a];B=low[b]|rows[b];Z=U&~(A|B|1<<a|1<<b)
   if Z.bit_count()>5:return False
   if low[a]>>b&1:
    q=A&B
    if q.bit_count()!=3 or q&31:return False
    if q in eq[a]or q in eq[b]:return False
    eq[a].add(q);eq[b].add(q);forced.update(choose(q,2))
   if Z.bit_count()==5:W.add(Z)
  wlist=sorted(W)
  for x in wlist:
   if any(x&q==q for S in eq.values()for q in S):return False
   if any((x&y).bit_count()>3 for y in wlist if x!=y):return False
   unknown=[];bad=[]
   for e in choose(x,2):
    a,b=bits(e);known=None
    if b<5:known=bool(low[a]>>b&1)
    elif a in rows:known=bool(rows[a]>>b&1)
    elif a>=5 and e in forced:known=True
    if known is False:bad.append(e)
    if known is not True and all(e&y!=e and ((x&y).bit_count()!=3 or (e&y).bit_count()==1)for y in wlist if y!=x):unknown.append(e)
   if len(bad)>1 or (bad and bad[0]not in unknown)or not unknown:return False
  if final:
   def pos(a,b):
    if a>b:a,b=b,a
    if a>=5:return True
    return bool((low[a]|rows[a])>>b&1)
   for J in it.combinations(V,5):
    if max(sum(pos(a,b)for b in J if b!=a)for a in J)<=1:return False
  return True
 def choose_counts(blocks,n):
  z=[]
  def rec(i,need,q):
   if i==len(blocks):
    if need==0:z.append(q)
    return
   B=blocks[i];rest=sum(map(len,blocks[i+1:]))
   for k in range(max(0,need-rest),min(len(B),need)+1):rec(i+1,need-k,q|mask(B[:k]))
  rec(0,n,0);return z
 def rec(j):
  stats[str(j)]+=1
  if j==5:
   out.append([rows[i]for i in L]);return
  blocks=collections.defaultdict(list)
  for h in H:blocks[tuple(rows[i]>>h&1 for i in order[:j])].append(h)
  a=order[j]
  for w in choose_counts([blocks[x]for x in sorted(blocks)],degree[a]-low[a].bit_count()):
   rows[a]=w
   if check(j==4):rec(j+1)
   del rows[a]
 rec(0)
 return out,dict(stats)
D=json.load(open(sys.argv[1]));REPS=D['reps'];reference=json.loads(gzip.decompress(base64.b64decode(open(sys.argv[2]).read().strip())));R=[]
def canon(rows):return tuple(sorted(sum((rows[a]>>h&1)<<a for a in L)for h in H))
for i,rep in enumerate(REPS):
 for z in it.product([5,6,7],repeat=len(rep['isolated'])):
  out,st=run(rep,z);A={canon(w)for w in out};ref=next(x for x in reference if x['rep']==i and x['iso_degree']==list(z));B={canon(w)for w in ref['survivors']}
  assert A==B and len(A)==len(out)==len(ref['survivors'])
  R.append(dict(rep=i,iso=list(z),stats=st,final=len(out),canon=sorted(A)));print('MATCH',i,z,len(out),flush=True)
raw=json.dumps(R,sort_keys=True,separators=(',',':'))+'\n';print('SIZE',len(raw),'SHA',hashlib.sha256(raw.encode()).hexdigest(),flush=True)
g=base64.b64encode(gzip.compress(raw.encode(),mtime=0)).decode();print('GZSIZE',len(g),'DATA',g,flush=True)
