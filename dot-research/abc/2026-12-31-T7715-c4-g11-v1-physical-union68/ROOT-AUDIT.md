# G11 exact union68 overlay update

This replaces the union20 overlay manifest, not its parent. Take a local copy of T7670 (`c4-g11-v1-delta04-physical-full-union`) and add these files beside its verifier, native core and original manifests. Run `python3 replay.py manifest-full-union68.json` without `-O`. Root independently verified the same already fully bound delta04 parent and the complete new union manifest, including every new leaf and physical branch; all expected per-class residual paths and SHA matched. Do not add these totals to either union20 or the independent breadth counts.

Seven classes: 24,785 leaves, 14,351 splits, 1,832,651 positive weights, 3,528 unknown (class2 1457; class3 2071; other five closed). No global G11 result.
