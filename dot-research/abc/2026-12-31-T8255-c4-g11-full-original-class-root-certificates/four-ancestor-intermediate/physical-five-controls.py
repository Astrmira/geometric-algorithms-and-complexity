"""Negative control for single-stock five-point-only attempts on the original two G11 chirotopes. Requires three pinned standard-library sibling routines."""
import sys,itertools,json,pathlib,hashlib,importlib.util
from fractions import Fraction as F
if not __debug__:raise RuntimeError('use normal Python mode')
def pin(n,h):
 p=pathlib.Path(__file__).with_name(n);assert hashlib.sha256(p.read_bytes()).hexdigest()==h
 sp=importlib.util.spec_from_file_location('X'+str(len(n)),p);d=importlib.util.module_from_spec(sp);sp.loader.exec_module(d);return d
def run(m,k,c,D):
 for z,I in sorted(D['stocks'].items()):
  ci=int(z);P=[tuple(map(F,p))for p in I];cc=D['counts'][ci-2];sig={2:562937067976513,3:3588788773021710}[ci];T=sorted(itertools.combinations(range(8),3),key=lambda t:(t[2],t[0]))
  assert all((1 if sig>>j&1 else -1)*m.orient(*(P[i]for i in t))>0 for j,t in enumerate(T));vals=[]
  for n in (5,6,7,8):
   tab=cc[str(n)];Z=[];bad=[]
   for J in itertools.combinations(range(8),n):
    Q=[P[i]for i in J];r=c.proj5(Q,m)[0]if n==5 else k.verify_all_pairs(Q,m)[0]['r']
    if r is None:bad.append(J)
    else:Z.append((r,J))
   passed=sum(r<F(3721,121)for r,J in Z)
   assert (passed,len(Z)-passed,len(bad))==(tab['pass11'],tab['finite_fail11'],tab['no_shapes'])
   assert (list(max(Z)[1]),str(max(Z)[0]))==(tab['max_finite_I'],tab['max_finite']) if Z else tab['max_finite'] is None
   assert [list(j)for j in bad[:1]]==tab['infinite_witness'];vals.append((n,passed,len(Z)-passed,len(bad)))
  print('REAL EIGHT CONTROL',ci,'(n,for G=11,finite but too large,no shapes)',vals,'all 56 strict chirotope signs; entire fixed eight impossible independently of contrast')
if __name__=='__main__':
 m=pin('fixed-stock-reciprocal-threshold.py','e07f062e92413089f1061ca65085ddac64fede8261e4079de275a2180f483d93')
 k=pin('unrestricted-klein.py','5ca2c17590262747d483802d9d8d43460a8759361532cd5dffae6d5d6cab4a43')
 c=pin('conic-helly.py','889d7b56a1c04be23240b9b827c105951b67c553f1af33ef06662a8d63444854')
 run(m,k,c,json.loads(pathlib.Path(sys.argv[1]).read_text()))
