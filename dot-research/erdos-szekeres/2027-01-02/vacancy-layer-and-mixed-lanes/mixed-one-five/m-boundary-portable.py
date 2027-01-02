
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


import base64
RESULTS=[{"case":[9,"M",2,1,0],"vars":1241,"clauses":6298,"cnf_sha":"2daf7d0fe9ba5a09fabda5173ebd2244597d13be9f5db742c582fad7d1366369","cnf_bytes":89652,"proof_sha":"8e62f627e3a1265f9e2c0e3856ee27191c444916d34bb0496ea2577e97b421b6","proof_bytes":25558,"proof_steps":1765,"stats":{"restarts":1,"conflicts":100,"decisions":466,"propagations":10969},"core_sha":"674ae2fa5483a54918797b8dd391190e3fb16efad554fb096de4dd44bd881cc8","core_bytes":3019,"core_clauses":295,"core_steps":77,"core_gz_sha":"3737cddeb9cf5c4399245e4f057aabedaf337714bc3b62bc3c6d91d68f742a45","core_gz_bytes":1088,"recheck":True},{"case":[10,"T",2,2,0],"vars":1746,"clauses":9668,"cnf_sha":"863f33ac43c2351461a18d3ce502f6b56756d931db23ade0a39ee08366118ded","cnf_bytes":151426,"proof_sha":"a22767f3ba8ff2cb8f1748f147fbe59974ada308481e1acb29ef9bc0270fd432","proof_bytes":36179,"proof_steps":2438,"stats":{"restarts":1,"conflicts":49,"decisions":527,"propagations":6774},"core_sha":"08b301d4d41af735d59e94aa19610ad3487e58ff0c0b54db86d017025d32e6e3","core_bytes":1883,"core_clauses":221,"core_steps":34,"core_gz_sha":"72f72418811a09253ab7969947db5110b210bac330bab744f448a97af9e9476a","core_gz_bytes":710,"recheck":True},{"case":[7,"T",2,1,0],"vars":544,"clauses":2431,"cnf_sha":"08ca083e3084a2531acdae67135ce5149d43e88f0024077b97d785cedcf07c77","cnf_bytes":31721,"proof_sha":"603f9d912ff51b6cb0309d55e6a183750f08d3658eeb5694cf481562e8c17960","proof_bytes":10273,"proof_steps":751,"stats":{"restarts":1,"conflicts":57,"decisions":148,"propagations":4456},"core_sha":"572403bda4bea648bbbdab0c007502981c8af4be431d7e6ecd68115cbf92f877","core_bytes":1266,"core_clauses":162,"core_steps":33,"core_gz_sha":"63c27081f31f705da7c4e0bb510f15de758fa84d61daa3c120f7d21c4b402b07","core_gz_bytes":545,"recheck":True},{"case":[9,"M",2,1,1],"vars":1241,"clauses":6298,"cnf_sha":"f7a92780384d83d19899210f975ace936361fb5d11fd8fc6dded9369a9b1ca06","cnf_bytes":89652,"proof_sha":"e867c75c2b8e007c52c4c4b9e620d86054b7a955d3055572eeddaf7c7c501fa6","proof_bytes":24796,"proof_steps":1734,"stats":{"restarts":1,"conflicts":69,"decisions":441,"propagations":10147},"core_sha":"44fc64fc8ea380a66ea32a51422d8a16fdbfe7bb0db5921f5d4fe6243c711754","core_bytes":2168,"core_clauses":274,"core_steps":47,"core_gz_sha":"c3c2c10ec00c61ecc6894d01ddecad54810fdbfd4325ee2536e2f95e4a9daa20","core_gz_bytes":870,"recheck":True},{"case":[10,"T",2,2,1],"vars":1746,"clauses":9668,"cnf_sha":"fc9895941787c3df4e40687ac5ed867f4eb04137034a00282ff7c3757fe0a9f8","cnf_bytes":151426,"proof_sha":"f0d56fbaa118bdb93ee537dd28ce1d4fb3a16bfc97231c8ecad09e0b6f4d1113","proof_bytes":35949,"proof_steps":2441,"stats":{"restarts":1,"conflicts":52,"decisions":556,"propagations":6749},"core_sha":"e3927dc2c7e7b8378ab4eb622744a257b25e875bb3792b082f47f738b2df75c8","core_bytes":1305,"core_clauses":177,"core_steps":29,"core_gz_sha":"0dc0f833eeaeb8c81de494d8bb66bbf5d514d6630cda5ea6e7bc93fa64daf4ce","core_gz_bytes":537,"recheck":True},{"case":[7,"T",2,1,1],"vars":544,"clauses":2431,"cnf_sha":"723575ebae605e898bc4df022a0755738680c70086ca8797a1a51e7823370fda","cnf_bytes":31721,"proof_sha":"d5bce47981f53155ea86046742e0f1e68a1523efa3411ed4b51f6e2a0bf21a18","proof_bytes":11491,"proof_steps":825,"stats":{"restarts":1,"conflicts":74,"decisions":253,"propagations":5810},"core_sha":"9cd443da6d8338f388fdaa6a94f8325895538f9cbc253d8ecdccebf9a3b8b3b7","core_bytes":2278,"core_clauses":269,"core_steps":56,"core_gz_sha":"023f9ea3678b47c3e2f8ac98333efd27607d7674c9115ec1aad3c5df04d730f4","core_gz_bytes":922,"recheck":True}]
CORES=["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"]
def main():
 out=[]
 for E,G in zip(RESULTS,CORES):
  N,C=cnf(*E['case']);raw=(f'p cnf {N} {len(C)}\n'+''.join(' '.join(map(str,c))+' 0\n' for c in C)).encode()
  assert (N,len(C),hashlib.sha256(raw).hexdigest())==(E['vars'],E['clauses'],E['cnf_sha'])
  gz=base64.b64decode(G);core=gzip.decompress(gz);assert hashlib.sha256(gz).hexdigest()==E['core_gz_sha'] and hashlib.sha256(core).hexdigest()==E['core_sha']
  lines=core.splitlines();ids=list(map(int,lines[1].split()[1:]));assert len(ids)==E['core_clauses'] and len(set(ids))==len(ids) and all(0<=i<len(C) for i in ids)
  A=[C[i] for i in ids]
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
   cl=list(map(int,row.split()));assert cl[-1]==0;cl=cl[:-1];assert all(0<abs(x)<=N for x in cl)
   assert up([-x for x in cl]);A.append(cl);count+=1
  assert count==E['core_steps'] and up([])
  out.append(dict(case=E['case'],vars=N,clauses=len(C),cnf_sha=E['cnf_sha'],core_rows=len(ids),rup_steps=count,core_sha=E['core_sha'],verified=True))
 print(json.dumps(out,sort_keys=True))
if __name__=='__main__':main()
