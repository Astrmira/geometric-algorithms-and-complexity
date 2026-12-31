"""Exact physical affine Radon table for every binary coordinate recombination."""
from pathlib import Path
import itertools as I,json,collections,struct,hashlib
from core import det,dot,mask
D=Path(__file__).parent
C=I.combinations
def make(A,B,file):
 n=len(A);assert n==16
 for i,j in C(range(n),2):
  assert all(p[i]!=q[j]for p in (A,B)for q in (A,B))
 X=[[[1,*p[i],dot(p[i],p[i])]for i in range(n)]for p in (A,B)]
 V={};stat=collections.Counter()
 for J in C(range(n),4):
  for z in range(16):
   a=[X[z>>k&1][i][:-1]for k,i in enumerate(J)];v=det(a)
   assert v!=0,(J,z,A,B)
   V[J,z]=(v>0)-(v<0);stat['affine_det']+=1
 out=bytearray()
 for J in sorted(C(range(n),5),key=mask):
  for z in range(32):
   a=[X[z>>k&1][i]for k,i in enumerate(J)];v=det(a);assert v!=0,(J,z)
   h=(v>0)-(v<0);u=0
   for k,i in enumerate(J):
    w=(z&((1<<k)-1))|((z>>(k+1))<<k)
    if V[J[:k]+J[k+1:],w]*h*(-1)**k>0:u|=1<<i
   assert 2<=u.bit_count()<=4
   out+=struct.pack('<H',u);stat['lift_det']+=1
 file.write_bytes(out)
 print(file.name,len(out),hashlib.sha256(out).hexdigest(),stat,flush=True)
 return dict(file=file.name,bytes=len(out),sha256=hashlib.sha256(out).hexdigest(),stats=dict(stat))
def main():
 s=json.load(open(D/'input.json'));out=[]
 for i,(a,b)in enumerate(s['pairs']):out.append(make(s['stocks'][a],s['stocks'][b],D/f'table{i}.bin'))
 (D/'tables.json').write_text(json.dumps(out,indent=2)+'\n')
if __name__=='__main__':main()
