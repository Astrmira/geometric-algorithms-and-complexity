"""Optional exact GMP transport for the packed integer multiplications."""
import ctypes as ct
from ctypes.util import find_library
from pathlib import Path
import random
g=ct.CDLL(find_library("gmp") or "libgmp.so.10")
class Z(ct.Structure):
    _fields_=[("alloc",ct.c_int),("size",ct.c_int),("limbs",ct.c_void_p)]
p=ct.POINTER(Z)
def api(s,arg,ret=None):
    fn=getattr(g,"__gmpz_"+s);fn.argtypes=arg;fn.restype=ret;return fn
init=api("init",[p]);clr=api("clear",[p])
load=api("import",[p,ct.c_size_t,ct.c_int,ct.c_size_t,ct.c_int,ct.c_size_t,ct.c_void_p])
mul=api("mul",[p,p,p])
dump=api("export",[ct.c_void_p,ct.POINTER(ct.c_size_t),ct.c_int,ct.c_size_t,ct.c_int,ct.c_size_t,p],ct.c_void_p)
def mulbytes(a,b,w):
    assert a>=0 and b>=0 and a.bit_length()+b.bit_length()<=8*w
    x,y,z=Z(),Z(),Z()
    for v in x,y,z:init(ct.byref(v))
    try:
        for v,n in ((x,a),(y,b)):
            c=n.to_bytes(max(1,(n.bit_length()+7)//8),"little")
            load(ct.byref(v),len(c),-1,1,0,0,ct.cast(ct.c_char_p(c),ct.c_void_p))
        mul(ct.byref(z),ct.byref(x),ct.byref(y))
        out=ct.create_string_buffer(w); used=ct.c_size_t()
        dump(out,ct.byref(used),-1,1,0,0,ct.byref(z))
        assert used.value<=w
        return out.raw
    finally:
        for v in x,y,z:clr(ct.byref(v))
r=random.Random(7944)
for a,b in [(0,0),(1,1)]+[(r.getrandbits(k),r.getrandbits(2*k)) for k in (1,9,79,833,1300,8192)]:
    w=max(1,(a.bit_length()+b.bit_length()+7)//8)
    assert mulbytes(a,b,w)==(a*b).to_bytes(w,"little")
s=Path(__file__).with_name("bootstrap14977.py").read_text()
needle="(pack(X)*Kp).to_bytes(width*(len(X)+s),'little')"
assert s.count(needle)==1
exec(compile(s.replace(needle,"mulbytes(pack(X),Kp,width*(len(X)+s))"),"bootstrap14977.py","exec"))
