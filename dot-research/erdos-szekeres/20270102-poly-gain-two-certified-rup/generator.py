import itertools,time,sys
def nt(a):return '(not '+a+')'
def OR(*xs):
 xs=[x for x in xs if x!='false']
 if 'true' in xs:return 'true'
 return 'false' if not xs else xs[0] if len(xs)==1 else '(or '+' '.join(xs)+')'
def AND(*xs):
 xs=[x for x in xs if x!='true']
 if 'false' in xs:return 'false'
 return 'true' if not xs else xs[0] if len(xs)==1 else '(and '+' '.join(xs)+')'
def I(a,b):return '(=> '+a+' '+b+')'
def H(i,j):return f'h{i}_{j}'
def Lo(i,j):return f'l{i}_{j}'
def M(i,j):return AND(nt(H(i,j)),nt(Lo(i,j)))
def C(i,j,k):return f'c{i}_{j}_{k}'
def cap(i,j,k):return nt(C(i,j,k))
def forb(*xs):return '(assert '+nt(AND(*xs))+')'
def ass(x):return '(assert '+x+')'
def base(n):
 F=['(set-option :timeout 5000)']
 for i,j in itertools.combinations(range(n),2):
  F += [f'(declare-const {H(i,j)} Bool)',f'(declare-const {Lo(i,j)} Bool)',forb(H(i,j),Lo(i,j))]
 for i,j,k in itertools.combinations(range(n),3):
  F.append(f'(declare-const {C(i,j,k)} Bool)')
  for t in (H,Lo):
   F += [ass(I(AND(t(i,j),t(j,k)),t(i,k))),ass(I(AND(nt(t(i,j)),nt(t(j,k))),nt(t(i,k))))]
  F += [ass(I(AND(Lo(i,j),nt(Lo(j,k))),C(i,j,k))),ass(I(AND(nt(Lo(i,j)),Lo(j,k)),cap(i,j,k))),ass(I(AND(nt(H(i,j)),H(j,k)),C(i,j,k))),ass(I(AND(H(i,j),nt(H(j,k))),cap(i,j,k))),forb(H(i,j),H(j,k),C(i,j,k)),forb(Lo(i,j),Lo(j,k),C(i,j,k))]
 for z in range(n):
  F.append(f'(define-fun hi{z} () Bool '+OR(*[H(i,z) for i in range(z)])+')')
 for i,j,k,m in itertools.combinations(range(n),4):
  X=[C(i,j,k),C(i,j,m),C(i,k,m),C(j,k,m)]
  for p in itertools.product([0,1],repeat=4):
   if sum(p[z]!=p[z-1] for z in range(1,4))>1:F.append(forb(*[x if v else nt(x) for x,v in zip(X,p)]))
  F += [forb(M(i,j),M(j,k),M(k,m),cap(i,j,k),cap(j,k,m)),forb(nt(H(i,j)),nt(H(j,k)),nt(H(k,m)),cap(i,j,k),cap(j,k,m),f'hi{m}')]
 for path in itertools.combinations(range(n),5):
  tri=[C(*path[z:z+3]) for z in range(3)]
  F.append(forb(*tri))
  F.append(forb(*[nt(x) for x in tri],*[nt(H(path[z],path[z+1])) for z in range(4)]))

 return F
def U(s,z,a):
 if z<=s:return 'false'
 if a==1:return 'true'
 return OR(*[AND(*[C(*p[q:q+3]) for q in range(len(p)-2)]) for mid in itertools.combinations(range(s+1,z),a-1) for p in [(s,)+mid+(z,)]])
def D(w,z,d):
 if d==0:return 'true' if w==z else 'false'
 if z<=w:return 'false'
 return OR(*[AND(*[nt(H(p[q],p[q+1])) for q in range(len(p)-1)],*[cap(*p[q:q+3]) for q in range(len(p)-2)]) for mid in itertools.combinations(range(w+1,z),d-1) for p in [(w,)+mid+(z,)]])

def onehot(F,nm,n):
 xs=[f'{nm}{i}' for i in range(n)]
 for x in xs:F.append(f'(declare-const {x} Bool)')
 F.append(ass(OR(*xs)))
 for x,y in itertools.combinations(xs,2):F.append(forb(x,y))
 return xs
def ordered(F,A,B):
 for i in range(len(A)):
  for j in range(i+1):F.append(forb(A[i],B[j]))
def chain(F,n,A,Z,name,typ):
 P=[f'{name}{i}' for i in range(n)]
 for p in P:F.append(f'(declare-const {p} Bool)')
 for i in range(n):
  F.extend([ass(I(A[i],P[i])),ass(I(Z[i],P[i]))])
  for j in range(i):F.append(forb(A[i],P[j]))
  for j in range(i+1,n):F.append(forb(Z[i],P[j]))
 for i,j in itertools.combinations(range(n),2):
  if typ=='cap':F.append(forb(P[i],P[j],H(i,j)))
 for i,j,k in itertools.combinations(range(n),3):
  if typ=='cup':F.append(forb(P[i],P[j],P[k],H(i,j)))
  F.append(forb(P[i],P[j],P[k],*[nt(P[q]) for q in range(i+1,j)],*[nt(P[q]) for q in range(j+1,k)],cap(i,j,k) if typ=='cup' else C(i,j,k)))
 # prefix cardinality threshold dynamic program up to five members.
 for i in range(n+1):
  for k in range(6):
   x=f'{name}cnt{i}_{k}'
   V='true' if k==0 else 'false' if i==0 else OR(f'{name}cnt{i-1}_{k}',AND(P[i-1],f'{name}cnt{i-1}_{k-1}'))
   F.append(f'(define-fun {x} () Bool {V})')
 F.append(forb(f'{name}cnt{n}_5'))
 return P,[AND(f'{name}cnt{n}_{k+1}',nt(f'{name}cnt{n}_{k+2}')) for k in range(4)]
def model(n,full=False):
 F=base(n);F[0]='(set-option :timeout 60000)'
 # Boolean threshold predicates for boundary lower cups and LM cap tails.
 for u in range(n):
  L=OR(*[Lo(u,j) for j in range(u+1,n)])
  M1=OR(*[M(u,j) for j in range(u+1,n)])
  M2=OR(*[AND(M(u,j),M(j,k),cap(u,j,k)) for j in range(u+1,n) for k in range(j+1,n)])
  for name,V in [('lc',L),('mc1',M1),('mc2',M2)]:F.append(f'(define-fun {name}{u} () Bool {V})')
 for u in range(n):
  for z in range(u,n):
   for a in (0,1,2,3):
    V='true' if a==0 and z==u else 'false' if a==0 else U(u,z,a)
    F.append(f'(define-fun gu{u}_{z}_{a} () Bool {V})')
 for w in range(n):
  for z in range(w,n):
   for d in (0,1,2,3):F.append(f'(define-fun gd{w}_{z}_{d} () Bool {D(w,z,d)})')
 for r in range(n):
  for z in range(r,n):
   for k in range(1,7):
    q=OR(*[AND(f'gu{r}_{g}_{a}',f'gd{z}_{g}_{d}') for g in range(z,n) for a in (0,1,2,3) for d in (0,1,2,3) if a+d>=k])
    F.append(f'(define-fun gqt{r}_{z}_{k} () Bool {q})')
 def Q(r,z,k):return 'true' if k<=0 else 'false' if k>6 else f'gqt{r}_{z}_{k}'
 def rank(r,z,k):
  return OR(*[AND('true' if c==0 else f'lc{r}','true' if m==0 else f'mc{m}{z}') for c in range(2) for m in range(3) if c+m>=k])
 if full:
  for r in reversed(range(n)):
   for z in range(r,n):
    for k in range(1,7):
     V=H(r,z) if k==1 and r<z else 'false' if r==z else OR(*[AND(H(r,p),f'hpath{p}_{z}_{k-1}') for p in range(r+1,z)])
     F.append(f'(define-fun hpath{r}_{z}_{k} () Bool {V})')
 def path(r,s,k):
  if k==0:return 'true' if r==s else H(r,s)
  if r==s:return 'false'
  if not full:return H(r,s) if k==1 else 'false'
  return f'hpath{r}_{s}_{k}'
 # Deficiency good iff all short physical predecessor/successor extensions respect rank/convex bounds.
 for s in range(n):
  for t in range(s+1,n):
   for delta in range(7):
    bad=[]
    for r in range(s+1):
     for z in range(t,n):
      ks=[0] if r==s else range(1,7) if full else [1]
      ls=[0] if z==t else range(1,7) if full else [1]
      for k in ks:
       for l in ls:
        V=AND(path(r,s,k),path(t,z,l))
        bad.append(AND(V,OR(rank(r,z,delta+1-k-l),Q(r,z,delta+3-k-l))))
    F.append(f'(define-fun good{s}_{t}_{delta} () Bool {nt(OR(*bad))})')
 A,B,W,Z=[onehot(F,t,n) for t in ['A','B','W','Z']]
 ordered(F,A,B);ordered(F,B,W);ordered(F,W,Z)
 F.append(ass(A[0]));F.append(ass(OR(*B[1:min(n,4)])));F.append(ass(OR(*W[2:min(n,7)])))
 for i,j in itertools.combinations(range(n),2):
  for X,Y in [(A,B),(W,Z)]:F.append(forb(X[i],Y[j],H(i,j)))
  for X,Y in [(A,W),(A,Z),(B,W),(B,Z)]:F.append(forb(X[i],Y[j],nt(H(i,j))))
 X,Y=onehot(F,'X',n),onehot(F,'Y',n)
 F.append(ass(OR(X[-1],Y[-1])))
 for i in range(n):
  for j in range(i):F.extend([forb(Z[i],X[j]),forb(W[i],Y[j])])
 P1,R1=chain(F,n,A,X,'P1','cup');T1,D1=chain(F,n,Z,X,'T1','cap')
 P2,R2=chain(F,n,B,Y,'P2','cup');T2,D2=chain(F,n,W,Y,'T2','cap')
 for i in range(n):
  F += [ass(OR(P1[i],T1[i],P2[i],T2[i])),ass(I(AND(P1[i],T1[i]),X[i])),ass(I(AND(P2[i],T2[i]),Y[i]))]
 # Length-three tail endpoint cannot have H input; if so the whole lower cup is LM-only.
 for End,Tail,Lower,D0 in [(X,T1,P1,D1),(Y,T2,P2,D2)]:
  for i in range(n):
   F.append(forb(End[i],D0[3],f'hi{i}'))
  for i,j in itertools.combinations(range(n),2):F.append(forb(D0[3],Lower[i],Lower[j],H(i,j)))
 # Count overlap of the two short polygon boundaries explicitly.
 O=[]
 for i in range(n):
  nm=f'overlap{i}';F.append(f'(define-fun {nm} () Bool '+AND(OR(P1[i],T1[i]),OR(P2[i],T2[i]))+')');O.append(nm)
 for i in range(n+1):
  for k in range(6):
   nm=f'oc{i}_{k}';V='true' if k==0 else 'false' if i==0 else OR(f'oc{i-1}_{k}',AND(O[i-1],f'oc{i-1}_{k-1}'));F.append(f'(define-fun {nm} () Bool {V})')
 d1,d2,d3,d4=[onehot(F,'df'+str(i)+'_',7) for i in range(4)]
 for i in range(5):
  for j in range(5):
   ov=i+j+6-n;F.append(ass(I(AND(d1[i],d2[j]),'false' if ov<0 else AND(f'oc{n}_{ov}',nt(f'oc{n}_{ov+1}')) if ov<5 else f'oc{n}_5')))
 for k in range(7):
  for d,R,J in [(d1,R1,D1),(d2,R2,D2)]:
   F.append(ass(I(d[k],OR(*[AND(R[r],J[j]) for r in range(1,4) for j in range(4) if r+j==k+2]))))
 F.append(ass(OR(*[AND(d1[i],d2[j],d3[k],d4[l]) for i in range(5) for j in range(5) for k in range(7) for l in range(7) if k+l<=i+j-2])))
 for i,j in itertools.combinations(range(n),2):
  for X,Y,d in [(A,Z,d1),(B,W,d2),(A,W,d3),(B,Z,d4)]:
   for k in range(7):F.append(ass(I(AND(X[i],Y[j],d[k]),f'good{i}_{j}_{k}')))
 return F,(A,B,W,Z,P1,T1,P2,T2,d1,d2,d3,d4)
import re, hashlib, os, gzip, json, argparse
def tokenize(x):return re.findall(r'\(|\)|[^\s()]+',x)
def parse_tokens(tokens):
 i=0
 def rec():
  nonlocal i
  x=tokens[i];i+=1
  if x!='(':return x
  a=[]
  while tokens[i]!=')':a.append(rec())
  i+=1;return a
 z=rec();assert i==len(tokens);return z
def cnf(n,pair=None,end=None):
 F,R=model(n,False)
 if pair is not None:F.extend([ass(R[8][pair[0]]),ass(R[9][pair[1]])])
 if end is not None:F.append(ass(('X' if end==0 else 'Y')+str(n-1)))
 names={'true':1,'false':-1};Clauses=[[1]];N=1;cache={}
 def fresh():
  nonlocal N
  N+=1;return N
 def gate(op,args):
  args=set(args)
  if op=='and':
   if -1 in args or any(-a in args for a in args):return -1
   args.discard(1)
   if not args:return 1
  else:
   if 1 in args or any(-a in args for a in args):return 1
   args.discard(-1)
   if not args:return -1
  args=tuple(sorted(args,key=lambda x:(abs(x),x<0)))
  if len(args)==1:return args[0]
  key=(op,args)
  if key in cache:return cache[key]
  z=fresh();cache[key]=z
  if op=='and':
   Clauses.extend([[-z,a] for a in args]);Clauses.append([z]+[-a for a in args])
  else:
   Clauses.extend([[z,-a] for a in args]);Clauses.append([-z]+list(args))
  return z
 def lit(x):
  if isinstance(x,str):return names[x]
  op=x[0]
  if op=='not':return -lit(x[1])
  if op=='=>':return gate('or',[-lit(x[1]),lit(x[2])])
  assert op in ('and','or'),x[:3]
  return gate(op,[lit(a) for a in x[1:]])
 def add_assert(x):
  # Direct top-level conjunction; direct disjunction avoids unnecessary auxiliary unit.
  if isinstance(x,list) and x[0]=='and':
   for a in x[1:]:add_assert(a)
   return
  if isinstance(x,list) and x[0]=='or':args=[lit(a) for a in x[1:]]
  elif isinstance(x,list) and x[0]=='=>':args=[-lit(x[1]),lit(x[2])]
  elif isinstance(x,list) and x[0]=='not' and isinstance(x[1],list) and x[1][0]=='and':args=[-lit(a) for a in x[1][1:]]
  else:args=[lit(x)]
  A=set(args)
  if 1 in A or any(-a in A for a in A):return
  A.discard(-1);Clauses.append(sorted(A,key=lambda x:(abs(x),x<0)))
 for line in F:
  ast=parse_tokens(tokenize(line))
  if ast[0]=='set-option':continue
  if ast[0]=='declare-const':
   assert ast[1] not in names and ast[2]=='Bool';names[ast[1]]=fresh()
  elif ast[0]=='define-fun':
   assert ast[1] not in names and ast[2]==[] and ast[3]=='Bool';names[ast[1]]=lit(ast[4])
  elif ast[0]=='assert':add_assert(ast[1])
  else:raise ValueError(ast[:3])
 return N,Clauses
def verify_rup(C, proof, N):
 from collections import defaultdict
 cls=[];watch=defaultdict(list);val=[0]*(N+1);trail=[];head=0;conflict=False
 def litval(l):return val[l] if l>0 else -val[-l]
 def enq(l):
  u=abs(l);q=1 if l>0 else -1
  if val[u]:return val[u]==q
  val[u]=q;trail.append(l);return True
 def add(c):
  nonlocal conflict
  c=list(dict.fromkeys(c))
  if any(-l in c for l in c):return
  if not c:conflict=True;return
  c.sort(key=lambda l: -litval(l))
  j=len(cls);cls.append(c)
  if len(c)==1:
   if not enq(c[0]):conflict=True
   return
  watch[c[0]].append(j);watch[c[1]].append(j)
  if litval(c[0])==-1:conflict=True
  elif litval(c[1])==-1 and not enq(c[0]):conflict=True
 def prop():
  nonlocal head
  while head<len(trail):
   f=-trail[head];head+=1;W=watch[f];i=0
   while i<len(W):
    q=W[i];c=cls[q]
    if c[0]==f:c[0],c[1]=c[1],c[0]
    assert c[1]==f
    if litval(c[0])==1:i+=1;continue
    k=2
    while k<len(c) and litval(c[k])==-1:k+=1
    if k<len(c):
     c[1],c[k]=c[k],c[1];W[i]=W[-1];W.pop();watch[c[1]].append(q);continue
    if litval(c[0])==-1 or not enq(c[0]):return False
    i+=1
  return True
 def rup(c):
  nonlocal head
  base=len(trail);ok=True
  for l in c:
   if not enq(-l):ok=False;break
  if ok:ok=prop()
  for l in trail[base:]:val[abs(l)]=0
  del trail[base:];head=base
  return not ok
 initial=set(tuple(sorted(c)) for c in C)
 for c in C:add(c)
 if conflict or not prop():return dict(ok=True,base_unsat=True,adds=0,input_derived=0)
 addcount=0;ider=0;dc=0
 for line in proof.splitlines():
  z=line.split()
  if not z:continue
  if z[0]==b'd':dc+=1;continue
  i=z[0]==b'i'
  if z[0] in (b'i',b'a'):z=z[1:]
  c=list(map(int,z[:-1]));assert min(c+[0])>=-N and max(c+[0])<=N
  if i and tuple(sorted(c)) in initial:continue
  if not rup(c):return dict(ok=False,adds=addcount,input_derived=ider,deletions=dc,failed=c,is_input=i,root=len(trail))
  if i:ider+=1
  else:addcount+=1
  add(c)
  if conflict or not prop():return dict(ok=True,adds=addcount,input_derived=ider,deletions=dc,root=len(trail),terminal='root contradiction')
 return dict(ok=False,adds=addcount,input_derived=ider,deletions=dc,terminal='no contradiction')


def solve_independent(n,pair=None,end=None,save=None,name='glucose4'):
 import tempfile,subprocess,sys,time
 if os.environ.get('PYSAT_DIR'):sys.path.insert(0,os.environ['PYSAT_DIR'])
 tempfile.TemporaryFile=lambda *a,**k:os.fdopen(os.memfd_create('pysat-proof'),'w+b')
 from pysat.solvers import Solver
 N,C=cnf(n,pair,end);raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
 a0=time.time();print(json.dumps(dict(n=n,pair=pair,end=end,vars=N,clauses=len(C),cnf_sha=hashlib.sha256(raw).hexdigest(),cnf_bytes=len(raw),solver=name)),flush=True)
 with Solver(name=name,bootstrap_with=C,with_proof=True) as S:
  res=S.solve();P=S.get_proof();stat=S.accum_stats()
 if res is not False:print('NOT UNSAT',res,flush=True);return
 proof=('\n'.join(P)+'\n').encode();gz=gzip.compress(proof,mtime=0)
 print('SOLVER',json.dumps(dict(res='unsat',stats=stat,log_bytes=len(proof),log_sha=hashlib.sha256(proof).hexdigest(),gz_bytes=len(gz),gz_sha=hashlib.sha256(gz).hexdigest(),proof_lines=len(P),secs=time.time()-a0)),flush=True)
 def mem(data,name):
  fd=os.memfd_create(name);os.write(fd,data);os.lseek(fd,0,0);return fd
 a=mem(raw,'canonical-cnf');b=mem(proof,'raw-proof')
 run=subprocess.run([os.environ.get('RUP_CHECKER','./checker'),f'/proc/self/fd/{a}',f'/proc/self/fd/{b}'],pass_fds=(a,b),capture_output=True);os.close(a);os.close(b)
 print('CHECK',run.returncode,run.stdout.splitlines()[0].decode() if run.stdout else '',run.stderr.decode()[:500],flush=True)
 if run.returncode!=0:return
 core=run.stdout;lines=core.splitlines();ids=list(map(int,lines[1].split()[1:]));C1=[C[i] for i in ids];P1=b'\n'.join(lines[2:])+b'\n'
 print('CORE',json.dumps(dict(core_bytes=len(core),core_sha=hashlib.sha256(core).hexdigest(),core_gz_bytes=len(gzip.compress(core,mtime=0)),core_cnf=len(C1),core_proof=len(lines)-2)),flush=True)
 cnf1=(f'p cnf {N} {len(C1)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C1)).encode()
 a=mem(cnf1,'core-cnf');b=mem(P1,'core-proof')
 chk=subprocess.run([os.environ.get('RUP_CHECKER','./checker'),f'/proc/self/fd/{a}',f'/proc/self/fd/{b}'],pass_fds=(a,b),capture_output=True);os.close(a);os.close(b)
 print('CORE_RECHECK',chk.returncode,chk.stdout.splitlines()[0].decode() if chk.stdout else '',chk.stderr.decode()[:500],flush=True)
 if chk.returncode!=0:raise RuntimeError('core recheck')
 if n<=7:print('PYTHON_CORE_VERIFY',json.dumps(verify_rup(C1,P1,N)),flush=True)
 if save:
  open(save+'.core.gz','wb').write(gzip.compress(core,mtime=0))
  # canonical CNF regenerated by cnf(), raw logs retained only when requested.
  if os.environ.get('B5_SAVE_RAW')=='1':open(save+'.drup.gz','wb').write(gz)
 return True

if __name__=='__main__':
 import sys
 dest=sys.argv[1];cases=[]
 for n in range(4,13):cases.append((n,None,None))
 for a,b in [(3,4),(4,3),(4,4)]:
  for e in (0,1):cases.append((13,(a,b),e))
 for e in (0,1):cases.append((14,(4,4),e))
 for n,pair,end in cases:
  key='n'+str(n) if pair is None else 'n'+str(n)+'-d'+str(pair[0])+str(pair[1])+'-e'+str(end)
  print('CASE',key,flush=True)
  ok=solve_independent(n,pair,end,os.path.join(dest,key),'glucose4')
  if not ok:raise RuntimeError('certificate failure '+key)
