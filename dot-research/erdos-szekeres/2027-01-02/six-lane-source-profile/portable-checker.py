
import ctypes,itertools,time,sys
L=ctypes.CDLL('libz3.so.4')
L.Z3_mk_config.restype=ctypes.c_void_p; L.Z3_mk_context.argtypes=[ctypes.c_void_p];L.Z3_mk_context.restype=ctypes.c_void_p
L.Z3_eval_smtlib2_string.argtypes=[ctypes.c_void_p,ctypes.c_char_p];L.Z3_eval_smtlib2_string.restype=ctypes.c_char_p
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

def model_source(n=13):
 F=base(n);F[0]='(set-option :timeout 60000)'
 def role(x,i):return f'{x}{i}'
 for i in range(n):
  R=[role(x,i) for x in ['a','b','p']]
  F += [f'(declare-const {z} Bool)' for z in R];F.append(ass(OR(*R)))
  for u,v in itertools.combinations(R,2):F.append(forb(u,v))
 for i,j in itertools.combinations(range(n),2):
  F += [ass(I(H(i,j),AND(role('a',i),role('p',j)))),forb(role('a',i),Lo(i,j))]
 for j in range(n):F.append(ass(I(role('p',j),OR(*[H(i,j) for i in range(j)]))))
 for path in itertools.combinations(range(n),4):F.append(forb(*[C(*path[i:i+3]) for i in range(2)],*[nt(H(path[i],path[i+1])) for i in range(3)]))
 # S count 4..6, M count<=9.
 for i in range(n+1):
  for c in range(8):
   z=f'cnt{i}_{c}';V='true' if c==0 else 'false' if i==0 else OR(f'cnt{i-1}_{c}',AND(role('p',i-1),f'cnt{i-1}_{c-1}'));F.append(f'(define-fun {z} () Bool {V})')
 F += [ass(f'cnt{n}_4'),ass(nt(f'cnt{n}_7'))]
 return F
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
def cnf():
 F=model_source(13)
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



import base64,pathlib
def replay(d='.'):
 P=pathlib.Path(d);pieces=[P/('core-part%02d.txt'%i) for i in range(5)]
 gz=base64.b64decode(''.join(p.read_text().strip() for p in pieces));core=gzip.decompress(gz)
 assert hashlib.sha256(gz).hexdigest()=="d118689f37005ae5223aabf6cf24b0764e7d87256f15acf3653f08fc646e85ff"
 assert hashlib.sha256(core).hexdigest()=="d6985fdc48c67f55d6ba3baffd5c72b714f395a93aff234c34e49fab568eb8b3"
 N,C=cnf();raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
 assert (N,len(C),hashlib.sha256(raw).hexdigest())==(3054,21372,"b6b957b36a730df1797f4a77f4913e73ff30b8fa359e0b5a7bd2058c735008b7")
 lines=core.splitlines();ids=list(map(int,lines[1].split()[1:]));P1=b'\n'.join(lines[2:])+b'\n'
 assert len(ids)==8135 and len(lines)-2==8627 and len(set(ids))==len(ids)
 V=verify_rup([C[i] for i in ids],P1,N);assert V['ok'],V
 print(json.dumps(dict(vars=N,clauses=len(C),cnf_sha="b6b957b36a730df1797f4a77f4913e73ff30b8fa359e0b5a7bd2058c735008b7",core_sha="d6985fdc48c67f55d6ba3baffd5c72b714f395a93aff234c34e49fab568eb8b3",core_rows=len(ids),core_steps=len(lines)-2,verification=V),sort_keys=True))
if __name__=='__main__':replay(sys.argv[1] if len(sys.argv)>1 else '.')
