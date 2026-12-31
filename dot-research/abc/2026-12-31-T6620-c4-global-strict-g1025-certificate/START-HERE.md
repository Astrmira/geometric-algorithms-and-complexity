# Strict complete eight-point angular exclusion at contrast 41/4

This is a portable binary certificate archive; the original exact integer certificate records are losslessly encoded in seven XZ files, split into bounded-size base64 text segments solely for reliable transfer. All source code, mathematical assumptions, exact branch proofs and controls, canonical orientation atlas, and SHA-256 manifests are included. To replay from a fresh checkout using Python 3 standard library only:

1. `python3 restore-binary.py` (reconstructs all seven XZ certificates, verifies every segment and whole-file hash).
2. `python3 verify_all.py --binary-only` (independently regenerates the atlas and verifies the seven strict trees, no optimizer).

The optional duplicate human-readable JSONL.XZ files are not included, because the binary archive retains the entire exact integer record stream. The public input manifests preserve original packet sizes, hashes and order but identify the restoration inputs by relative file names. Those raw pre-assembly chunks are not required for this portable replay; the seven lossless binaries are the primary evidence. `theorem.md` explains the geometric constraints and distinguishes the lower bound from an exact infimum value. `root-strict-replay.txt` is the independently reproduced verification log.
