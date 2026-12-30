from pathlib import Path
from fractions import Fraction as F
from amplitude_axis_order import *
from random import Random
import ast,json
D=Path(__file__).parent;S=next(D.glob('*checker*ampaxis.py')).read_text();node=ast.parse(S);f=next(n for n in node.body if isinstance(n,ast.FunctionDef) and n.name=='amplitude_axis_order_rows')
unit=lambda i:((i,F(1)),);times=lambda r,k=-1:tuple((i,k*v) for i,v in r);diff=lambda i,j:unit(i)+times(unit(j))
def form(*args):
 v=[F(0)]*88
 for rr in args:
  for i,z in rr:v[i]+=z
 return v
RH=F(3202,1000);U=RH-1/RH;ns=dict(F=F,unit=unit,times=times,diff=diff,form=form,one0=unit(87),r0=RH,verify_amplitude_axis_order=verify_cover)
exec(compile(ast.Module(body=[f],type_ignores=[]),'<row-map-amplitude>','exec'),ns)
rng=Random(1928);count=0
for k,w,e,b in [(2,562937067976513,18,1),(3,3588788773021710,22,1)]:
    T=[F(rng.randrange(1000),1000) for i in range(C)]+[F(0)];D0=[F(rng.randrange(-500,501),1000) for i in range(C)]+[F(0)];T[e]=F(b);old=universal(w,e,b);ss=choose(w,e,b,T[:-1],D0[:-1],RH);assert ss;selected=ss[1]
    fake=T[:-1]+D0[:-1]+[F(0)]*28+[F(0),F(0),F(0),F(1)]
    for R in (old,selected):
        rr=ns['amplitude_axis_order_rows'](w,e,b,R)
        for z,row in zip(R,rr):
            t,i,j,a,p,q=z;expect=T[i]-T[j]+(p*D0[i]+q*D0[j])/U-F(a,2) if not t else -j*D0[i]
            assert sum(a*b for a,b in zip(row,fake))==expect;count+=1
    assert all(sum(a*b for a,b in zip(row,fake))>0 for row in ns['amplitude_axis_order_rows'](w,e,b,selected))
    D.joinpath('amplitude-prefix-smoke-class'+str(k)+'.jsonl').open('x').write(json.dumps({'kind':'branch','path':'root','branch':['amplitude_axis_order_prefix',selected]})+'\n')
    print('class',k,'universal',len(old),'prefix',len(selected),'exact map PASS',flush=True)
print('all checked row maps',count,'PASS')
