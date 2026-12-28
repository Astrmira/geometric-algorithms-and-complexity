# Reconstruct byte-identical original raw JSON files and verify SHA256.
import json, pathlib, struct, zlib, hashlib, sys
p=pathlib.Path(sys.argv[1]); m=json.loads((p/'portable-raw-inputs-manifest.json').read_text()); out=pathlib.Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
for a in m['inputs']:
 b=(p/a['compact_filename']).read_bytes();assert hashlib.sha256(b).hexdigest()==a['compact_sha256'] and len(b)==a['compact_bytes'];u=zlib.decompress(b);N=a['N'];assert len(u)==6*N;rows=[list(x) for x in struct.iter_unpack('<HHH',u)];raw=json.dumps({'N':N,'rows':rows},separators=(',',':')).encode();assert hashlib.sha256(raw).hexdigest()==a['raw_sha256'];(out/a['raw_filename']).write_bytes(raw)
