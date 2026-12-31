"""Regenerate full orientation atlas, compare exact integer map, then strict seven-class proof."""
from pathlib import Path
import subprocess,sys
P=Path(__file__).resolve().parent
r=subprocess.run([sys.executable,str(P/"atlas_replay.py")],capture_output=True,text=True,check=True)
lines=r.stdout.splitlines()
assert len([s for s in lines if s.startswith("ATLAS ")])==1
assert next(s[6:] for s in lines if s.startswith("ATLAS "))==(P/"atlas.json").read_text(encoding="utf-8")
for s in lines:
 if not s.startswith("ATLAS "):print(s,flush=True)
subprocess.run([sys.executable,str(P/"verify.py"),*sys.argv[1:]],check=True)
