from pathlib import Path
from itertools import combinations
import json,hashlib,sys
P=Path(__file__).resolve().parent
def sha(f):
 H=hashlib.sha256()
 with Path(f).open('rb')as r:
  while True:
   b=r.read(1<<20)
   if not b:break
   H.update(b)
 return H.hexdigest()
def build(base,varsfile,out):
 assert sha(base)=='2a1f9e71ae4781ff1e81ae040b8e1f1d769c0402b1bd06119155b68eb5cbaefb'
 D=json.loads(Path(varsfile).read_text());assert D['n']==27
 V={tuple(k):i+1 for i,k in enumerate(D['vars'])}
 R=json.loads((P/'fixed26.json').read_text());Q=json.loads((P/'cores.json').read_text())
 assert sorted(r['position']for r in Q)==list(range(27))
 C=[]
 for rec in sorted(Q,key=lambda x:x['position']):
  k=rec['position'];f=lambda i:i+(i>=k)
  A={V['type',f(i),t]for i,t in enumerate(R['types'])}|{V['m',f(i),f(j),t]for i,j,t in R['mask']}|{s*V['chi',f(i),f(j),f(l)]for i,j,l,s in R['sign']}
  assert len(A)==2951 and set(rec['core'])<=A and rec['core'];C.append(sorted(set(rec['core']),key=lambda x:(abs(x),x)))
 S=[37826+i for i in range(27)];cl=[S]+[[-a,-b]for a,b in combinations(S,2)]
 for s,G in zip(S,C):cl.extend([[-s,x]for x in G])
 assert sum(map(len,C))==2265
 with Path(base).open()as X,Path(out).open('w')as Y:
  h=X.readline().split();assert list(map(int,h[2:]))==[37825,2458970]
  Y.write(f'p cnf {37852} {2458970+len(cl)}\n')
  for z in X:Y.write(z)
  for z in cl:Y.write(' '.join(map(str,z))+' 0\n')
 print('verified selectors and all true geo assumption cores',len(C),sum(map(len,C)),sha(out),flush=True)
if __name__=='__main__':build(*sys.argv[1:])
