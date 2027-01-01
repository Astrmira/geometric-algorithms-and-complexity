from pathlib import Path
import hashlib,json,sys,subprocess,tempfile
from witness import checked
P=Path(__file__).resolve().parent
M=json.loads((P/'manifest.json').read_text());
for k,v in M['files'].items():
 b=(P/k).read_bytes();assert len(b)==v['bytes']and hashlib.sha256(b).hexdigest()==v['sha256'],k
D=checked((P/'results.txt').read_text().splitlines());assert json.loads(json.dumps(D))==json.loads((P/'actual-stock.json').read_text());print('MATCH archived actual four-cluster 32-point stock',D['physical'],flush=True)
if '--archive-only'in sys.argv:sys.exit(0)
with tempfile.TemporaryDirectory(prefix='es-quaternary-replay-')as d:
 d=Path(d);exe=d/'solve';subprocess.run(['g++','-O3','-std=c++17',str(P/'solve.cpp'),'-o',str(exe)],check=True);out=d/'result';log=d/'log'
 with out.open('w')as f,log.open('w')as g:subprocess.run([str(exe)],stdout=f,stderr=g,check=True)
 A=out.read_text().splitlines();z=A[0].split();assert z[:4]==['QUATERNARY','001122','MAX','26']and z[z.index('memo')+1]=='25544';L=[s.split()for s in log.read_text().splitlines()if s.startswith('LOCAL ')];assert [(int(z[1]),int(z[3]),int(z[5]),int(z[7]))for z in L]==[(0,10545,19,46),(1,7948,16,46),(2,7948,16,46),(3,10545,19,46)]
 assert 'CONSTRAINTS 22 22 13 22 13 13 5 22 13 13 4 13 4 5 2'in log.read_text();D=checked(A);print('MATCH complete four-center optimum/actual',D['blocks'],D['physical'],flush=True)
