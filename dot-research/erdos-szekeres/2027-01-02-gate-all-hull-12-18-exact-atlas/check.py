from pathlib import Path
from geometry import types,rank,cr,ins
from witness import parse,check_tree
from itertools import combinations
import json,hashlib,sys
P=Path(__file__).resolve().parent
def native(path):
 A=Path(path).read_text().splitlines();z=A[0].split();return {'type':[int(z[1]),int(z[2])],'maximum_inner':int(z[4]),'tree':z[6],'states':int(z[8]),'legal_splits':int(z[10]),'pairs':int(z[12]),'peak':int(z[14]),'levels':[list(map(int,t.split()[1:]))for t in A[1:]]}
D={(m,b):h for m,b,h in types()}
def gap_chain(h):
 p0,e=h[0]//2,h[0]%2
 R=[]
 for p in range(6):
  if not(p<=p0 if not e else p0<p<=5):continue
  S=tuple(i for i in range(6)if cr(2*p,ins(h[i],p))<0)
  if len(S)in(2,3,4):R.append(S)
 return tuple(R)
def classes():
 C={}
 for ty,h in D.items():
  S=gap_chain(h);R=[]
  for a in(0,3):
   for e in(-1,1):
    t=[]
    for x in S:
     y={(a+e*i)%6 for i in x}
     if 3 not in y:y=set(range(6))-y
     t.append(tuple(sorted(y)))
    if e==-1:t=t[::-1]
    R.append(tuple(t))
  C.setdefault(min(R),[]).append(ty)
 return sorted(sorted(v)for v in C.values())
def mir(T):return None if T is None else(T[0],mir(T[2]),mir(T[1]))
def signs(P0,i,j,k):
 p,q,r=P0[i],P0[j],P0[k];z=(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);assert z;return z>0
def actual(A,b):
 T=parse(A['tree']);t=(2,b);h=D[t];c=18 if b==12 else 12;h1=D[2,c]
 X,G,Y=check_tree(T,h,False);X1,G1,Y1=check_tree(mir(T),h1,False)
 assert X['leaves']==X1['leaves']==26 and G==G1
 PP=[tuple(int(x,16)for x in p)for p in Y];QQ=[tuple(int(x,16)for x in p)for p in Y1]
 corr=lambda i:(i+3)%6 if i<6 else 6+25-(i-6)
 checks=0
 for i,j,k in combinations(range(32),3):
  if j<6:continue
  assert signs(PP,i,j,k)==signs(QQ,corr(i),corr(j),corr(k));checks+=1
 return {'type':list(t),'profile':X,'physical':G,'tree':A['tree'],'actual_coordinates_hex':Y,'mirror_type':[2,c],'mirror_profile':X1,'mirror_physical':G1,'mirror_coordinates_hex':Y1,'cross_type_retained_signs':checks}
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P/'manifest.json').read_text())['files'].items():
   t=(P/f).read_bytes();assert len(t)==v['bytes'] and hashlib.sha256(t).hexdigest()==v['sha256']
 h,h1=D[2,12],D[2,18]
 assert h==(1,3,9,11,4,6) and h1==(1,5,7,11,2,8)
 for p in range(1,6):
  assert all(cr(2*p,ins(h[i],p))==-cr(2*p,ins(h1[(i+3)%6],p))for i in range(6))
 for H in(h,h1):assert {2*(5-a//2)+a%2 for a in H}==set(H)
 C=classes();assert len(C)==7 and [(2,12),(2,18),(3,22),(3,25)]in C
 A,B=[native(P/f'type-2-{b}.txt')for b in(12,18)]
 assert all(A[k]==B[k]for k in ('maximum_inner','states','legal_splits','pairs','peak','levels'))
 assert A['maximum_inner']==26 and A['states']==55017 and A['legal_splits']==80399 and A['pairs']==173235501 and A['peak']==23571
 assert A['levels']==[[i,x]for i,x in enumerate([1,6,36,206,972,3687,10253,18099,16349,5408])]
 X,Y=actual(A,12),actual(B,18)
 R={'seven_mask_classes':C,'native':[A,B],'witnesses':[X,Y]}
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(R,indent=2)+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P/'result.json').read_text())
 print('MATCH both complete maxima',26,'states',55017,'splits',80399,'merges',173235501,'four true 32-point stocks, each 4960 GP triples 325 pairs chi6; cross-type retained signs',sum(x['cross_type_retained_signs']for x in(X,Y)))
