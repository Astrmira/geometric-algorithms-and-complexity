import sys,json,runpy,re
from pathlib import Path
from fractions import Fraction as F
folder=Path(sys.argv[2]);sys.path.insert(0,str(folder));m=json.loads((folder/'manifest.json').read_bytes());ns=runpy.run_path(str(folder/'check-global.py'));a=ns['audit_class'];cl=int(sys.argv[1]);holes={0:[63,65,66,73,83],3:[64,67,71,72,73,76,77,78,79],4:[102,108,109,112,117,118,120,121,123,124,125,129,130,132,138,139]};expected={(cl,k):F(0) for k in holes.get(cl,[])}
if cl in (1,2,5,6):
 line=(Path(sys.argv[3])/f'coarse-{cl}.log').read_text(); assert 'CLASS PASS' in line and 'adaptive origins []' in line; value=F(re.search(r'min coarse rational log lower ([0-9/]+)',line).group(1));assert value>ns['log_bounds'](F(39),800)[1];print('CLASS PASS',cl,'all previously independently verified coarse support objectives >39:',value)
else:
 out=a(m,folder,cl,F(29),F(39),expected);assert set(out[5])==set(expected);print('CLASS PASS',cl,'holes exactly',out[5])
