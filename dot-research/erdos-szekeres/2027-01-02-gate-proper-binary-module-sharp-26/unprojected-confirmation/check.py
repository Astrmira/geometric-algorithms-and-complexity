from pathlib import Path
from geometry import types
from witness import check_tree,parse
import json,hashlib,sys
P=Path(__file__).resolve().parent
def native(f):
 A=Path(f).read_text().splitlines();z=A[0].split()
 return {'type':[int(z[1]),int(z[2])],'maximum_inner':int(z[4]),'tree':z[6],'states':int(z[8]),'splits':int(z[10]),'merges':int(z[12]),'peak':int(z[14]),'levels':[list(map(int,t.split()[1:]))for t in A[1:]]}
def actual(A):
 t=parse(A['tree']);h=next(h for m,b,h in types()if(m,b)==(2,10))
 D,G,X=check_tree(t,h,False);assert D['leaves']==26 and G=={'points':32,'triples':4960,'convexity':6,'inner_pairs':325};return {'profile':D,'physical':G,'actual_coordinates_hex':X}
if __name__=='__main__':
 if '--make'not in sys.argv:
  for f,v in json.loads((P/'manifest.json').read_text())['files'].items():
   z=(P/f).read_bytes();assert len(z)==v['bytes']and hashlib.sha256(z).hexdigest()==v['sha256']
 A=native(P/'es-gate-all-hull-bottom-ref-2-10.txt')
 assert A['maximum_inner']==26 and A['states']==120094 and A['splits']==174163 and A['merges']==359578247 and A['peak']==31987
 assert A['levels']==[[i,x]for i,x in enumerate([1,10,68,394,1931,7542,21697,39594,36741,12116])]
 R={'native':A,'physical':actual(A)}
 if '--make'in sys.argv:(P/'result.json').write_text(json.dumps(R,indent=2)+'\n')
 else:assert json.loads(json.dumps(R))==json.loads((P/'result.json').read_text())
 print('MATCH independent full-coordinate 2,10 maximum26; 120094 states 174163 splits, true32pts χ6',flush=True)
