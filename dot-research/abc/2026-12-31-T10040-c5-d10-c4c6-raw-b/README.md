# C5 D10 C4+C6 original case records (2/2)
Each manifest and its raw fragments are preserved. See T10030-c5-d10-c4c6-branch-proof for the geometric reduction and complete independent native verification.

The original base64 proof fragments are losslessly grouped in raw-packs/*.json for efficient repository transport. Run `python materialize.py` to recreate the original case/fragment files, with each original length and SHA-256 checked and no differing file overwritten. Then run the independent verifier using each case manifest. Complete raw content is present in the JSON packs; no approximations or skipped certificates.
