from pathlib import Path
from scipy.optimize import minimize
from fractions import Fraction as F
import json,math,numpy as np
ns={};exec(Path('/tmp/c4-axis-order-coordinate-pilot/fine-core.py').read_text(),ns)
verify=ns['verify'];W=ns['W'];T=ns['T'];Q=ns['Q'];ori=ns['ori'];determinants=ns['determinants'];cross_edges=ns['cross_edges'];TT=np.asarray(T);QQ=np.asarray(Q)
D=Path(__file__).parent;R=[json.loads(l) for l in (D/'descent.jsonl').read_text().splitlines()];starts=[(cl,min((r['best'] for r in R if 'best' in r and r['class']==cl),key=lambda z:F(z['g2']))) for cl in (2,3,4)]
# Include the earlier actual class4 globally best witness as independent seed.
P0=np.array([[-113282224,2000000000],[-604399195,518132519],[-147215600,421865435],[1955653045,606165410],[-272433342,-193925224],[-845566823,158284493],[-80646699,-2000000000],[-1715762869,552216277]],dtype=float)[[3,0,6,2,4,1,5,7]];w=W[4];dx,dy,_=determinants(w)
cr=lambda a,b:a[:,0]*b[:,1]-a[:,1]*b[:,0]
def inc(P,power):
    a=P[QQ[:,:3]]-P[QQ[:,3]][:,None,:];q=power[QQ[:,:3]]-power[QQ[:,3]][:,None];return cr(a[:,0],a[:,1])*q[:,2]+cr(a[:,1],a[:,2])*q[:,0]+cr(a[:,2],a[:,0])*q[:,1]
if any(np.sign(v)!=dx[q] for q,v in zip(Q,inc(P0,P0[:,0]**2))):P0=np.stack([P0[:,1],-P0[:,0]],1)
assert all(np.sign(v)==dx[q] for q,v in zip(Q,inc(P0,P0[:,0]**2)))
P0=(P0-P0.min(axis=0))/(P0.max(axis=0)-P0.min(axis=0));old=verify(P0[:,0],P0[:,1],w);assert old;starts.append((4,old))
out=(D/'optimized-fine.jsonl').open('x',buffering=1)
for sid,(cl,rec) in enumerate(starts):
    w=W[cl];P=np.array([[float(F(x)) for x in p] for p in rec['P']]);scale=P.max(axis=0)-P.min(axis=0);P=(P-P.min(axis=0))/scale
    X=np.argsort(P[:,0]);Y=np.argsort(P[:,1]);dx,dy,_=determinants(w);D1=np.array([dx[q] for q in Q]);D2=np.array([dy[q] for q in Q]);s=np.array([ori(w,q) for q in T]);C=np.array([cross_edges(w,q) is not None for q in Q]);XX=X[1:-1];YY=Y[1:-1]
    lo=float(F(rec['rho_low']))*(scale[1]/scale[0])**2;hi=float(F(rec['rho_high']))*(scale[1]/scale[0])**2;z=np.r_[P[XX,0],P[YY,1],math.log(lo),math.log(hi)]
    def unpack(z):
        A=np.zeros((8,2));A[X[-1],0]=1;A[Y[-1],1]=1;A[XX,0]=z[:6];A[YY,1]=z[6:12];return A
    def constr(z,eps):
        A=unpack(z);p,q=np.exp(z[-2:]);ox=cr(A[TT[:,1]]-A[TT[:,0]],A[TT[:,2]]-A[TT[:,0]])*s
        d1=inc(A,A[:,0]**2);d2=inc(A,A[:,1]**2);a=D1[C]*(d1[C]+p*d2[C])/(1+p);b=D2[C]*(d1[C]+q*d2[C])/(1+q)
        return np.r_[np.diff(A[X,0])-eps,np.diff(A[Y,1])-eps,ox-eps*eps,D1*d1-eps*eps,D2*d2-eps*eps,a-eps*eps,b-eps*eps,z[-1]-z[-2]]
    best=rec;print('START',sid,cl,rec['g'],flush=True)
    for eps in (1e-5,1e-7,1e-8):
        res=minimize(lambda t:t[-1]-t[-2],z,method='SLSQP',bounds=[(1e-8,1-1e-8)]*12+[(-22,22),(-22,22)],constraints=[{'type':'ineq','fun':lambda z,eps=eps:constr(z,eps)}],options={'maxiter':280,'ftol':1e-11})
        A=unpack(res.x);q=verify(A[:,0],A[:,1],w);out.write(json.dumps({'class':cl,'seed':sid,'eps':eps,'mincons':float(min(constr(res.x,eps))),'status':int(res.status),'iterations':int(res.nit),'g_numeric':float(math.exp((res.x[-1]-res.x[-2])/2)),'exact':q},separators=(',',':'))+'\n');print('OPT',sid,cl,eps,'status',res.status,'nit',res.nit,'mincons',float(min(constr(res.x,eps))),'numerical',float(math.exp((res.x[-1]-res.x[-2])/2)),'EXACT',None if q is None else q['g'],flush=True)
        if q and F(q['rho_high'])/F(q['rho_low'])<F(best['rho_high'])/F(best['rho_low']):best=q;z=res.x
        elif q:z=res.x
    out.write(json.dumps({'class':cl,'seed':sid,'best':best},separators=(',',':'))+'\n');print('BEST',sid,cl,best['g'],best['strict_g'],flush=True)
out.close()
