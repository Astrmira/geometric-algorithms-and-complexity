from system import *
from pathlib import Path
import json,mpmath as mp,numpy as np
D=Path(__file__).parent;stock=next(r for r in json.loads(Path('/tmp/c4-axis-order-coordinate-pilot/final-exact-witnesses.json').read_text()) if r['class']==4);P0=[tuple(map(F,p)) for p in stock['P']];x0=[P0[i][0] for i in X]+[P0[i][1] for i in Y]+[F(stock['rho_low']),F(stock['rho_high'])]
mp.mp.dps=75;M=lambda t:mp.mpf(t.numerator)/t.denominator;y0=[M(t) for t in x0];g=np.array(sy.lambdify(a,JF,'numpy')(*map(float,x0)),dtype=float);target=np.r_[np.zeros(12),-float(x0[-1]),float(x0[-2])];mu,res,rank,sv=np.linalg.lstsq(g.T,target,rcond=None);print('initial scaled multipliers',mu,'gradient rank',rank,'residual',np.linalg.norm(g.T@mu-target),flush=True)
fun=sy.lambdify(z,system,'mpmath');jac=sy.lambdify(z,sy.Matrix(system).jacobian(z),'mpmath');f=lambda *v:tuple(fun(*v));J=lambda *v:mp.matrix(jac(*v));initial=y0+[mp.mpf(float(t)) for t in mu];print('initial residual',mp.nstr(max(abs(t) for t in f(*initial)),15),flush=True)
root=mp.findroot(f,tuple(initial),J=J,tol=mp.mpf('1e-65'),maxsteps=20);rr=max(abs(t) for t in f(*list(root)));assert rr<mp.mpf('1e-55')
print('root residual',mp.nstr(rr,10),'contrast',mp.nstr(mp.sqrt(root[13]/root[12]),60),'mu',[mp.nstr(t,12) for t in root[14:]],flush=True)
A=J(*list(root))**-1
# Fixed decimal center and approximate inverse, suitable for rational interval Krawczyk verification.
S=10**45;rs=mp.mpf(S);I=10**32;iss=mp.mpf(I);C=[str(F(int(mp.nint(t*rs)),S)) for t in root];B=[[str(F(int(mp.nint(A[i,j]*iss)),I)) for j in range(len(z))] for i in range(len(z))]
D.joinpath('stationary-candidate.json').open('x').write(json.dumps({'center':C,'inverse':B,'radius':'1e-35','active_low':[list(q) for q in LO],'active_high':[list(q) for q in HI],'signs':SIG,'variables':list(map(str,z))},separators=(',',':'))+'\n')
