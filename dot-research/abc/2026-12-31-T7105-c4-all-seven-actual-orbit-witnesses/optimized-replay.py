from fractions import Fraction as F
from itertools import combinations
from pathlib import Path
import json
E=list(combinations(range(8),2));T=sorted(combinations(range(8),3),key=lambda t:(t[2],t[0]));Q=list(combinations(range(8),4));sub=lambda a,b:(a[0]-b[0],a[1]-b[1]);cr=lambda a,b:a[0]*b[1]-a[1]*b[0]

def traces(P,rho):
 # Independent physical center parameterization. n is Q-orthogonal to chord d,
 # so c=(a+b)/2+t*n gives exact equal power for a,b.
 B0={};checks=0;slacks=[]
 for i,j in E:
    a,b=P[i],P[j];d=sub(b,a);n=(-rho*d[1],d[0]);m=tuple((x+y)/2 for x,y in zip(a,b));qm=lambda u,v:u[0]*v[0]+rho*u[1]*v[1];assert qm(d,n)==0 and n!=(0,0)
    lower=[];upper=[]
    for k,p in enumerate(P):
       if k in (i,j):continue
       h=2*qm(sub(p,a),n);g=qm(sub(p,a),sub(p,b));assert h!=0
       (upper if h>0 else lower).append(g/h)
    lo=max(lower,default=None);hi=min(upper,default=None)
    if lo is not None and hi is not None and lo>=hi:continue
    t=(lo+hi)/2 if lo is not None and hi is not None else lo+1 if lo is not None else hi-1 if hi is not None else F(0);center=(m[0]+t*n[0],m[1]+t*n[1]);power=lambda p:qm(sub(p,center),sub(p,center));R=power(a);assert R==power(b)>0
    ds=[power(p)-R for k,p in enumerate(P) if k not in(i,j)];assert all(x>0 for x in ds);checks+=len(ds);slacks.extend(ds)
    # A rational radius-square expansion gives strict interior for exactly the chosen pair.
    R0=R+min(ds)/2;assert all((power(p)<R0)==(k in(i,j)) for k,p in enumerate(P));B0[i,j]=(center,R0)
 return B0,checks,min(slacks)

stocks=json.loads("[{\"class\":0,\"orientation_code\":\"11259033427116627\",\"P\":[[\"13264343/50000000\",\"0\"],[\"34311109/100000000\",\"9787383/25000000\"],[\"13264343/50000000\",\"16351109/25000000\"],[\"958767/3125000\",\"7547421/10000000\"],[\"15340263/50000000\",\"18868671/25000000\"],[\"94311/200000\",\"16847729/25000000\"],[\"0\",\"1\"],[\"1\",\"654039/1000000\"]],\"rho_low\":\"161604683258155137/94807286420374300000\",\"rho_high\":\"291209410099388217617884348557/14145411653117104456798000000\",\"claimed_upper\":\"110\"},{\"class\":1,\"orientation_code\":\"28099140433384273\",\"P\":[[\"0\",\"1\"],[\"61641/250000\",\"963867/1000000\"],[\"1\",\"116949/125000\"],[\"7869/100000\",\"37959/40000\"],[\"291909/500000\",\"935933/1000000\"],[\"136081/1000000\",\"116949/125000\"],[\"199979/500000\",\"645113/1000000\"],[\"246559/1000000\",\"0\"]],\"rho_low\":\"1386892056800198122686369/8304128655851151809000000\",\"rho_high\":\"2709096366628186534529/1440334602399000000\",\"claimed_upper\":\"107\"},{\"class\":2,\"orientation_code\":\"562937067976513\",\"P\":[[\"28831050797013/50000000000000\",\"1\"],[\"54932169921037/100000000000000\",\"71229262903283/100000000000000\"],[\"4695963725329/6250000000000\",\"8291813345329/50000000000000\"],[\"0\",\"2341038696339/20000000000000\"],[\"22741294349101/50000000000000\",\"3460793353847/25000000000000\"],[\"28831050296981/50000000000000\",\"12304343897403/100000000000000\"],[\"17502075661967/20000000000000\",\"11705192481689/100000000000000\"],[\"1\",\"0\"]],\"rho_low\":\"1066186011480670291787806997700184143778934243162158198359/33850637229913139522770186463605831533481497085827500000000\",\"rho_high\":\"113166425844151890074594047494461184306306585797366587259418923/503432996571033050219703883016775546452881131857624000000000\",\"claimed_upper\":\"84.480193\"},{\"class\":3,\"orientation_code\":\"3588788773021710\",\"P\":[[\"75676339363893/100000000000000\",\"1\"],[\"75521987627269/100000000000000\",\"2999860026631/3125000000000\"],[\"1930152312063/4000000000000\",\"7979643556957/12500000000000\"],[\"37838169181931/50000000000000\",\"22983147647973/50000000000000\"],[\"0\",\"8736289901401/20000000000000\"],[\"36380750241401/50000000000000\",\"44710146579531/100000000000000\"],[\"82124390196601/100000000000000\",\"21840725253507/50000000000000\"],[\"1\",\"0\"]],\"rho_low\":\"212224064028727794048563837405216132583645929057129686911/41079198295473465969883930735478219800219300903790000000000\",\"rho_high\":\"49874487451525755054297490089943640507070491280508266382439101/3588900762545531342657887012945649816786894041996928000000000\",\"claimed_upper\":\"51.864736\"},{\"class\":4,\"orientation_code\":\"30328992650626643\",\"P\":[[\"65154203567911/100000000000000\",\"0\"],[\"1\",\"56352812879089/100000000000000\"],[\"0\",\"55463890471861/100000000000000\"],[\"60546834581011/100000000000000\",\"28638556504299/50000000000000\"],[\"45152370410659/100000000000000\",\"60687764712973/100000000000000\"],[\"62953449084813/100000000000000\",\"34864846910457/50000000000000\"],[\"2158298915013/4000000000000\",\"15259695551881/20000000000000\"],[\"12761101613563/20000000000000\",\"1\"]],\"rho_low\":\"4289013552148753137719514462462711205919803888391418552523233/202640438403910198351032627083920607323101429584828240000000000\",\"rho_high\":\"473000046180144654619354836765166133580370030379089502073869809/14106901803115488224115961239236349143544716355393890000000000\",\"claimed_upper\":\"39.80147061\"},{\"class\":5,\"orientation_code\":\"27021617719842801\",\"P\":[[\"18113867/50000000\",\"0\"],[\"10079643/25000000\",\"46145401/100000000\"],[\"7251617/20000000\",\"7342389/12500000\"],[\"8724223/20000000\",\"79234219/100000000\"],[\"0\",\"99999999/100000000\"],[\"9155291/25000000\",\"44772851/50000000\"],[\"18113867/50000000\",\"99999981/100000000\"],[\"1\",\"1\"]],\"rho_low\":\"495743411682618819370502528918241/1091842761208328404110542344762000000\",\"rho_high\":\"1664999794115270827444264699554397/688526565307963184787732283000000\",\"claimed_upper\":\"73\"},{\"class\":6,\"orientation_code\":\"30394929302078209\",\"P\":[[\"0\",\"0\"],[\"16345843/100000000\",\"9338599/25000000\"],[\"109397/250000\",\"1\"],[\"28159929/100000000\",\"1819657/5000000\"],[\"4587691/12500000\",\"9365351/25000000\"],[\"518327/1000000\",\"4284663/12500000\"],[\"64583349/100000000\",\"9338599/25000000\"],[\"1\",\"7562483/20000000\"]],\"rho_low\":\"1985049585869560152655295886630327/2037282907261570857206209016000000\",\"rho_high\":\"1344571390432231745185883/249736043674828800000\",\"claimed_upper\":\"75\"}]");S=0;allchecks=0
for r in stocks:
 P=[tuple(map(F,p)) for p in r['P']];lo,hi=F(r['rho_low']),F(r['rho_high']);B=F(r['claimed_upper']);assert 0<lo<hi and hi/lo<B*B
 code=0
 for k,(a,b,c) in enumerate(T):
    z=cr(sub(P[b],P[a]),sub(P[c],P[a]));assert z;code|=int(z>0)<<k
 assert code==int(r['orientation_code']);Z0,c0,m0=traces(P,lo);Z1,c1,m1=traces(P,hi);assert len(set(Z0)|set(Z1))==28
 # Independent literal crossing-product thresholds from rational segment intersections.
 switches=[];colors={}
 for e,f in combinations(E,2):
    if set(e)&set(f):continue
    a,b=(P[i] for i in e);c,d=(P[i] for i in f);u,v=sub(b,a),sub(d,c);D=cr(u,v)
    if not D:continue
    t=cr(sub(c,a),v)/D;s=cr(sub(c,a),u)/D
    if not (0<t<1 and 0<s<1):continue
    A=t*(1-t)*u[0]**2;B0=t*(1-t)*u[1]**2;C0=s*(1-s)*v[0]**2;H=s*(1-s)*v[1]**2
    assert (A-C0)*(B0-H)<0;z=(C0-A)/(B0-H);assert lo<z<hi;switches.append(z);e,f=(e,f) if A<C0 else (f,e)
    assert e in Z0 and e not in Z1 and f in Z1 and f not in Z0
    for a,b in [(e,0),(f,1)]:assert colors.get(a,b)==b;colors[a]=b
 assert switches
 print('class',r['class'],'exact orientation',code,'crossing thresholds',len(switches),'physical endpoints',len(Z0),len(Z1),'all 28 covered','strict radius powers',c0+c1,'rational squared contrast <',r['claimed_upper'],'squared PASS')
 S+=len(switches);allchecks+=c0+c1
print('TOTAL actual stocks',len(stocks),'orientation determinants',len(stocks)*56,'crossings',S,'strict physical outsider checks',allchecks,'all radius expansions PASS')

# Standalone orbit correspondence, independent of optimizer.
from itertools import permutations
TN={t:i for i,t in enumerate(T)}
CANON=[215983604105390,247415886053887,247965641867775,1653244581380607,9081999628173343,9081999632367647,9082137067126815]
def bit(code,t):
 return ((code>>TN[tuple(sorted(t))])&1) ^ (sum(a>b for a,b in combinations(t,2))%2)
for r in stocks:
 code=int(r['orientation_code']);w=CANON[r['class']]
 found=None
 for p in permutations(range(8)):
  for mirror in (0,1):
   if all(bit(code,tuple(p[i] for i in t))==((w>>j)&1)^mirror for j,t in enumerate(T)):
    found=(p,mirror);break
  if found:break
 assert found
 print('ORBIT',r['class'],'canonical',w,'permutation',found[0],'mirror',found[1],'56 signs PASS')
