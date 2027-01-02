import json,hashlib
from pathlib import Path
from encoder import cnf

def prop(F,initial):
 A=set(initial)
 if any(-v in A for v in A):return True
 while True:
  old=len(A)
  for row in F:
   if any(v in A for v in row):continue
   left=[v for v in row if -v not in A]
   if not left:return True
   if len(left)==1:
    if -left[0] in A:return True
    A.add(left[0])
  if len(A)==old:return False
def main():
 C=json.loads(Path(__file__).with_name('core.json').read_text())
 n,F,*_=cnf(10)
 assert n==C['variables']==3784 and len(F)==C['base']==376999
 sha=hashlib.sha256(('p cnf %d %d\n'%(n,len(F))+''.join(' '.join(map(str,row))+' 0\n' for row in F)).encode()).hexdigest()
 assert sha==C['sha256']=='b989de9a72d2a42f4eb70ac4b106e9858daf6400383b7952ec729f6a90f44112'
 rows=C['coreRows'];assert len(rows)==391 and len(set(rows))==391 and all(0<=i<len(F) for i in rows)
 G=[F[i] for i in rows];A=C['coreAdds'];assert len(A)==77
 for k,row in enumerate(A):
  assert prop(G,[-v for v in row]),(k,row)
  G.append(row)
 assert A[-1]==[]
 print(json.dumps({'variables':n,'base':len(F),'sha256':sha,'coreRows':len(rows),'RUP':len(A),'empty':True},separators=(',',':')))
if __name__=='__main__':main()
