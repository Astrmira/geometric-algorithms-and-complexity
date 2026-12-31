from pathlib import Path
import base64,gzip,hashlib
p=Path(__file__).resolve().parent
for name,gz,raw,size in [('replay','b8f338ac0f4b67e4e56b20d0f78d9162124ada46cd3bbb4a8afff1a1ae4e963e','d24141a38fb500a6f877a6bc43bbe5cf133261b629dde324b069a3b60d2ee96f',169946),('sharp-replay','a967213c01718445e36c4e2f88abc2f517e3554228e4a3f73c730c1041e88dd7','d3d5bb274ecd4d70a24e594abec69b0896a67251da52fe2b6cdff6c4b70e4392',26616)]:
 z=base64.b64decode((p/(name+'.json.gz.b64')).read_bytes(),validate=True)
 assert hashlib.sha256(z).hexdigest()==gz
 b=gzip.decompress(z)
 assert len(b)==size and hashlib.sha256(b).hexdigest()==raw
 (p/(name+'.json')).write_bytes(b)
 print('MATCH',name)
