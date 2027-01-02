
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

def K(i,j):return f'k{i}_{j}'
def model(n,typ,ap,cp,orient):
 F=base(n);F[0]='(set-option :timeout 10000)'
 for i,j in itertools.combinations(range(n),2):
  F.append(f'(declare-const {K(i,j)} Bool)');F.append(ass(nt(H(i,j))));F.append(ass(I(Lo(i,j),K(i,j))) if orient==0 else ass(I(K(i,j),Lo(i,j))))
 for i,j,k in itertools.combinations(range(n),3):
  F += [ass(I(AND(K(i,j),K(j,k)),K(i,k))),ass(I(AND(nt(K(i,j)),nt(K(j,k))),nt(K(i,k)))),
        ass(I(AND(K(i,j),nt(K(j,k))),C(i,j,k))),ass(I(AND(nt(K(i,j)),K(j,k)),cap(i,j,k)))]
  if typ=='M':F.append(forb(nt(K(i,j)),nt(K(j,k)),C(i,j,k)))
  else:F.append(forb(K(i,j),K(j,k),cap(i,j,k)))
 for x in itertools.combinations(range(n),4):
  if typ=='M':F.append(forb(*[K(*x[i:i+2]) for i in range(3)],*[cap(*x[i:i+3]) for i in range(2)]))
  else:F.append(forb(*[nt(K(*x[i:i+2])) for i in range(3)],*[C(*x[i:i+3]) for i in range(2)]))
 if typ=='M':
  for x in itertools.combinations(range(n),ap+2):F.append(forb(*[C(*x[i:i+3]) for i in range(ap)]))
  if cp==0:
   for i,j in itertools.combinations(range(n),2):F.append(forb(Lo(i,j)))
 else:
  for x in itertools.combinations(range(n),ap+2):F.append(forb(*[cap(*x[i:i+3]) for i in range(ap)]))
  for x in itertools.combinations(range(n),cp+2):F.append(forb(*[M(*x[i:i+2]) for i in range(cp+1)],*[cap(*x[i:i+3]) for i in range(cp)]))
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
def cnf(n,typ,ap,cp,orient):
 F=model(n,typ,ap,cp,orient)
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

def main(n,typ,ap,cp,orient):
 import tempfile,subprocess,sys,time,os,hashlib,json,gzip
 sys.path.insert(0,'/tmp/b5-qgain-pysat')
 tempfile.TemporaryFile=lambda *a,**k:os.fdopen(os.memfd_create('pysat-proof'),'w+b')
 from pysat.solvers import Solver
 N,C=cnf(n,typ,ap,cp,orient);raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
 with Solver(name='glucose4',bootstrap_with=C,with_proof=True) as S:
  res=S.solve();P=S.get_proof();stat=S.accum_stats()
 assert res is False
 proof=('\n'.join(P)+'\n').encode()
 def mem(dat,name):
  fd=os.memfd_create(name);os.write(fd,dat);os.lseek(fd,0,0);return fd
 a=mem(raw,'cnf');b=mem(proof,'prf')
 r=subprocess.run(['/tmp/b5-qgain-rup-checker',f'/proc/self/fd/{a}',f'/proc/self/fd/{b}'],pass_fds=(a,b),capture_output=True);os.close(a);os.close(b);assert r.returncode==0,r.stderr
 core=r.stdout;lines=core.splitlines();ids=list(map(int,lines[1].split()[1:]));P1=b'\n'.join(lines[2:])+b'\n';C1=[C[i] for i in ids];raw1=(f'p cnf {N} {len(C1)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C1)).encode()
 a=mem(raw1,'cc');b=mem(P1,'cp');r2=subprocess.run(['/tmp/b5-qgain-rup-checker',f'/proc/self/fd/{a}',f'/proc/self/fd/{b}'],pass_fds=(a,b),capture_output=True);os.close(a);os.close(b);assert r2.returncode==0
 import base64
 print(json.dumps(dict(case=[n,typ,ap,cp,orient],vars=N,clauses=len(C),cnf_sha=hashlib.sha256(raw).hexdigest(),cnf_bytes=len(raw),proof_sha=hashlib.sha256(proof).hexdigest(),proof_bytes=len(proof),proof_steps=len(P),stats=stat,core_sha=hashlib.sha256(core).hexdigest(),core_bytes=len(core),core_clauses=len(C1),core_steps=len(lines)-2,core_gz_sha=hashlib.sha256(gzip.compress(core,mtime=0)).hexdigest(),core_gz_bytes=len(gzip.compress(core,mtime=0)),recheck=True)))
 print(base64.b64encode(gzip.compress(core,mtime=0)).decode())
if __name__=='__main__':
 for orient in [0,1]:
  for n,typ,ap,cp in [(9,'M',2,1),(10,'T',2,2),(7,'T',2,1)]:main(n,typ,ap,cp,orient)
