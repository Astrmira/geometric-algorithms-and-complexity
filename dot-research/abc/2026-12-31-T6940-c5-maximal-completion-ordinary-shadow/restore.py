from pathlib import Path
import hashlib,base64,gzip
p=Path(__file__).resolve().parent
for key,zsha,sha,size in [('replay','869b9f542fc40b6d80ea1fc24575a0aaae27353944e790f3c1b2ed6228b85abc','9b0bae4c0b4047305b65b0fd54fbfa7ba7333f5347ddcde746abf69912db0d48',1939662),('general-replay','05292bebdabad0fccb4481fbb514da69429c242a3ed2759b698810ca6888eb21','6ff82751b1c42bb49fd64645e33535ce904ac53930a75a621608b2ab7b7a2727',483252)]:
 data=base64.b64decode(''.join(f.read_text().strip() for f in sorted(p.glob(key+'-*.b64'))),validate=True)
 assert hashlib.sha256(data).hexdigest()==zsha
 raw=gzip.decompress(data)
 assert len(raw)==size and hashlib.sha256(raw).hexdigest()==sha
 (p/(key+'.json')).write_bytes(raw)
 print(key,'MATCH')
