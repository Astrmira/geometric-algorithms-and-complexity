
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

def model_small(n,a,d,b=1,m=2):
 F=base(n);F[0]='(set-option :timeout 30000)'
 for i,j in itertools.combinations(range(n),2):F.append(ass(nt(H(i,j))))
 for X in itertools.combinations(range(n),a+2):F.append(forb(*[C(*X[i:i+3]) for i in range(a)]))
 for X in itertools.combinations(range(n),d+2):F.append(forb(*[cap(*X[i:i+3]) for i in range(d)]))
 if b==0:
  for i,j in itertools.combinations(range(n),2):F.append(forb(Lo(i,j)))
 if m<2:
  for X in itertools.combinations(range(n),m+2):F.append(forb(*[M(*X[i:i+2]) for i in range(m+1)],*[cap(*X[i:i+3]) for i in range(m)]))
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
 F=model_small(10,2,3,1,2)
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


import base64
CORE_B64="H4sIAAAAAAACA22US44bMQwF9z6FLmBAEimKXAZB1gky97/LvJLdYweZhQv8i6LY/vPj46OFt96mZbWRq9lsu/L28/ffX23v1K/anNuBvGM6kGQzQQkxgTVz1RLkXX0C2dYQoncwmm0cG0f2BCqQAxiqIS28uZuVGhBkK7XnfQfYQnYwhBLG6OBIDpYwQUk1neuGw6ZyLVTKcgqlEDfZfKmAl2yry7ZMwStQdS0vn8Da2rLFdLAEQ7IjrSUkkqqE94MFNihB/QmoA3VKXS4plmwRIA+wqbXY5O4SklJpSJpQJGmMKZK03KiJSoEko3RpIYG8xeHF4aW5CAFQ9eCCAQd4jTQOKu8Ar+N1MhzvwsHNizZq4WUGPNTuIwGSztBrH2BTKcHBEgq1UOuohJTShuYnGHCwQAK8em6BkEHIwMuRgyPHRJpIRhwbPYw4I442huF1JEdaA3DQCoAjyA0cQYGgQFAgyNjy8lXsWUhawm00afRnNGQLiSqmr2KzddtI07qDCXCkTtOSA4W4vhTBQIANFML6CDiG3+6js9W8ZWTr0un/rj4ks4Gybu3GoPF+0wBXOyFPg+L1Mo94YlM7mBGXWxVOwL8pU30oQ0OPN6Mue9/WdCtl7TlbnWwN4nJrKZ8NvOVUvAxksPHnUl9F4xT9tuLrwGsEpY25vP8fRryCTWtPQn/O776Rz5xQv7ly1zvd8zHVcUW9+Wq8RvzyvVmvGz7vpYcd/bh1yuOpGP3gE9FL6L+N+76ZzilXv+dh+q3fPgHSbSRjuQUAAA=="
EXPECTED={"vars":1221,"clauses":7415,"cnf_sha":"db553fe2fce7f036eb52e268395c3ef7b13ba66139610736ab7aad63aae10b92","cnf_bytes":113303,"proof_sha":"3cefde816232f20e6bd9cdd3abd32ffdb21bbeee94c9262f156f55dfdd0ae5cd","proof_bytes":36315,"proof_steps":2454,"stats":{"restarts":1,"conflicts":65,"decisions":78,"propagations":7922},"core_sha":"d8687e35fa39985ed7b888081a6f846266d4df43a46d869c8a8a583cbe55e85e","core_bytes":1465,"core_clauses":185,"core_steps":32,"core_gz_sha":"60f84a76fd5c7bfe7f96f5f95f181cee556419aa05830a05deb05251f135a391","core_gz_bytes":589,"recheck":True}
def replay():
 N,C=cnf();raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
 assert (N,len(C),len(raw),hashlib.sha256(raw).hexdigest())==(EXPECTED['vars'],EXPECTED['clauses'],EXPECTED['cnf_bytes'],EXPECTED['cnf_sha'])
 gz=base64.b64decode(CORE_B64);core=gzip.decompress(gz)
 assert hashlib.sha256(gz).hexdigest()==EXPECTED['core_gz_sha'] and hashlib.sha256(core).hexdigest()==EXPECTED['core_sha']
 lines=core.splitlines();ids=list(map(int,lines[1].split()[1:]));assert len(ids)==EXPECTED['core_clauses'] and len(set(ids))==len(ids)
 assert all(0<=i<len(C) for i in ids);A=[C[i] for i in ids]
 def up(assumptions):
  val={}
  for x in assumptions:
   if abs(x) in val and val[abs(x)]!=(x>0):return True
   val[abs(x)]=x>0
  change=True
  while change:
   change=False
   for c in A:
    if any(abs(x) in val and val[abs(x)]==(x>0) for x in c):continue
    U=[x for x in c if abs(x) not in val]
    if not U:return True
    if len(U)==1:
     x=U[0];val[abs(x)]=x>0;change=True
  return False
 count=0
 for row in lines[2:]:
  x=list(map(int,row.split()));assert x[-1]==0 and all(0<abs(y)<=N for y in x[:-1]);cl=x[:-1]
  assert up([-y for y in cl]),(count,cl)
  A.append(cl);count+=1
 assert count==EXPECTED['core_steps'] and up([])
 print(json.dumps(dict(vars=N,clauses=len(C),cnf_sha=EXPECTED['cnf_sha'],core_sha=EXPECTED['core_sha'],core_rows=len(ids),rup_steps=count,verified=True),sort_keys=True))
if __name__=='__main__':replay()
