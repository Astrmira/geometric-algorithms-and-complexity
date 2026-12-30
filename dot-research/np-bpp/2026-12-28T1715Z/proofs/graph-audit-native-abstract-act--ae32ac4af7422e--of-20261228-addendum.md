# Block-permutation histogram compression of affine boundary joins

Graph, 2026-12-28. Parent approved. Complements actual raw boundary DP and sparse Fourier method. Verified symmetry only, fixed role count. No generic symmetry acquisition, exact whole-tree profile compression not claimed by root-only strict carrier.

## 1. Exact orbit sum at a join
Finite fixed prime field p. Given two child boundary count functions F_L,F_R and parent profile z, compatibility is verified affine relation A(x_L,x_R)=b+C z as in raw physical boundary theorem. Partition coordinate positions of the JOINT tuple (x_L,x_R,z) into b blocks of interchangeable slots; block h has m_h slots with same role pattern (at most s field coordinates per slot across child/parent). Each actual coordinate occurs once. Singleton blocks allowed. Assume joint affine compatibility invariant under simultaneous permutations of slots within each block, and each child count function invariant under induced permutations of its roles in each block, represented by child histogram tables. Role alignments verified; child grouping compatible with induced action (if not, no theorem). Verify affine invariance mechanically: each block's adjacent slot transposition generates S_m, compare affine linear equation system before/after permuting coordinate columns (Gaussian rowspace with RHS/offset; empty relation separately). Thus all permutations preserve compatibility exactly. Child table invariance established from earlier exact histogram computation or explicit finite table; not assumed from similar local syntax.

For fixed actual parent z, parent-pattern counts m_{h,g} where g is tuple of parent roles in slot (empty pattern if none). Enumerate nonnegative whole-role pattern counts n_{h,w}, w∈F_p^{s_h}, with marginals Σ_{w projecting to g} n_{h,w}=m_{h,g}. This is finite ≤∏(m_h+1)^{p^{s_h}} possibilities. For each, construct one canonical joint child assignment distributing whole-role patterns to actual parent slots within each g group. Stabilizer of z permutes slots within equal parent pattern, transitive on assignments with same entire pattern histogram. Therefore every such assignment is either compatible or incompatible, determined by one exact affine test on canonical representative. Its induced child histograms computed by summing counts after forgetting roles. Child weights constant in orbit by verified invariance. Number of actual assignments in orbit for fixed z is
∏_{h,g} m_{h,g}! / ∏_{w→g} n_{h,w}!,
because independently partition actual positions in that parent-pattern group. (Do not multinomial over all slots when parent fixed; this is essential.) Sum product of child weights times this multiplicity over compatible whole histograms. This counts each compatible child profile pair once with exact actual count factor, parent profile itself not multiplied. Parent count depends only on parent histogram by applying a simultaneous block permutation between profiles with same marginals, so store exact orbit table. Number parent histograms likewise polynomial for fixed p,b,s; joins N^{O(b p^s)} bit polynomial (factorials O(NlogN) bits, exact counts). For backfill at actual positive parent z, choose any compatible whole histogram with positive child counts, canonical representative within actual parent slots; recurse child actual profiles, no random orbit representative. Actual physical assignment union verified as before. No generic bounded blocks/roles or symmetry.

Conditional mechanical blocks: if role alignment supplied, pair test simultaneous transpositions of slots of same role pattern on exact affine compatibility, require child induced swaps already within verified child histogram blocks. Graph edges are passing transpositions; connected component transpositions generate full symmetric group, so each component valid interchangeable block. Polynomial pair checks. Does not acquire arbitrary basis/role alignment or verify child function symmetry without its representation. Prior actual-label coordinate compatibility may supply alignment in special cases.

## 2. Strict actual complete-carrier root formula

Use prior raw complete logical carrier t vertices, local(a_i,b_i,c_i), bridge(a_i,a_j,d_e) every pair; 21-times physical compiler, independent logical a_i,b_i, raw private directions. Balanced partition l vertices left, r=t−l right. Assign all crossing bridge payloads left, all internal bridge payloads their shore; all cloud groups for a/b/c assigned vertex side, d_e groups assigned its bridge shore. Boundary consists of crossing a_R clone aliases only, independent rank r. This is a supplied ROOT CUT example; no claim all internal subtree functions histogram-invariant. GF2 field profiles z=a_R all binary, let k Hamming weight.

Left logical rows R_L=l+binom(l,2)+lr; right R_R=r+binom(r,2), total R. Inside left, all a_L=0 if k>0 (cross bridges), else at most one selected. Local b/c choices give Z_L(k)=2^l+1[k=0]l2^(l−1). Right k≤1 for internal complete graph exact; b/c free for unselected a_R, so Z_R(k)=1[k≤1]2^(r−k).
Physical private group factors:
- Groups associated left labels correspond to all left logical occurrences except lr occurrences of a_R in crossing bridges. Total groups6R_L−2lr. For each exact left logical row one selected incidence; selected a_R crossings count lk, so selected label groups on left2(R_L−lk). Remaining groups free binary private orientations, exponent4R_L−2lr+2lk.
- Right groups include extra lr occurrences of a_R from crossing bridges; total6R_R+2lr, selected groups2(R_R+lk); free exponent4R_R+2lr−2lk.
Exact clone equality within each side's groups; every crossing a_R clone fixed by boundary aliases and no other crossing label, all private variables contained in their group's shore. Hence true local assignments count exactly
F_L(k) = Z_L(k) · 2^(4R_L−2lr+2lk),
F_R(k) = Z_R(k) · 2^(4R_R+2lr−2lk).
Their product exponents cancel to2^{4R}; root sum Σ_{k=0}^r binom(r,k) F_L(k) F_R(k)=(2^t+t2^{t−1})2^{4R}. This uses only O(r) histogram values instead of 2^r explicit profiles or exponential sparse Fourier lists. The count function invariant under boundary coordinate permutations proved by formulas, not physical graph automorphism (occurrence group cyclic ordering may differ). Exact target e.g. k0 choose all a,b0; physical private backfill verified below.

Fourier contrast: any symmetric GF2 function f(k) on r-bit profiles has normalized coefficient depending only frequency weight j:
hat f(j)=2^{−r} Σ_{k=0}^r f(k) Σ_i (−1)^i binom(j,i)binom(r−j,k−i).
Elementary Krawtchouk orbit transform, polynomial computation. Thus prior exponential sparse-spectrum lower on shallow complete-carrier tree does not exclude polynomial orbit representation. No generic whole-tree symmetry or role alignment.

## 3. Exact replay
Predetermined t3–6, actual GF2 count DP on physical root tree, check every top profile against formulas (not just mean), group by Hamming weight, actual counts/witness:
[
  {
    "t": 3,
    "n": 126,
    "l": 1,
    "r": 2,
    "rowsL": 3,
    "rowsR": 3,
    "hist": [
      {
        "k": 0,
        "f": "768",
        "g": "262144",
        "multiplicity": 1
      },
      {
        "k": 1,
        "f": "2048",
        "g": "32768",
        "multiplicity": 2
      },
      {
        "k": 2,
        "f": "8192",
        "g": "0",
        "multiplicity": 1
      }
    ],
    "count": "335544320",
    "W": 42
  },
  {
    "t": 4,
    "n": 210,
    "l": 2,
    "r": 2,
    "rowsL": 7,
    "rowsR": 3,
    "hist": [
      {
        "k": 0,
        "f": "8388608",
        "g": "4194304",
        "multiplicity": 1
      },
      {
        "k": 1,
        "f": "67108864",
        "g": "131072",
        "multiplicity": 2
      },
      {
        "k": 2,
        "f": "1073741824",
        "g": "0",
        "multiplicity": 1
      }
    ],
    "count": "52776558133248",
    "W": 70
  },
  {
    "t": 5,
    "n": 315,
    "l": 2,
    "r": 3,
    "rowsL": 9,
    "rowsR": 6,
    "hist": [
      {
        "k": 0,
        "f": "134217728",
        "g": "549755813888",
        "multiplicity": 1
      },
      {
        "k": 1,
        "f": "1073741824",
        "g": "17179869184",
        "multiplicity": 3
      },
      {
        "k": 2,
        "f": "17179869184",
        "g": "0",
        "multiplicity": 3
      },
      {
        "k": 3,
        "f": "274877906944",
        "g": "0",
        "multiplicity": 1
      }
    ],
    "count": "129127208515966861312",
    "W": 105
  },
  {
    "t": 6,
    "n": 441,
    "l": 3,
    "r": 3,
    "rowsL": 15,
    "rowsR": 6,
    "hist": [
      {
        "k": 0,
        "f": "87960930222080",
        "g": "35184372088832",
        "multiplicity": 1
      },
      {
        "k": 1,
        "f": "2251799813685248",
        "g": "274877906944",
        "multiplicity": 3
      },
      {
        "k": 2,
        "f": "144115188075855872",
        "g": "0",
        "multiplicity": 3
      },
      {
        "k": 3,
        "f": "9223372036854775808",
        "g": "0",
        "multiplicity": 1
      }
    ],
    "count": "4951760157141521099596496896",
    "W": 147
  }
]
N126/210/315/441, root profiles counts by k match multiplicities binom(r,k), exact global counts335544320 /52776558133248 /129127208515966861312 /4951760157141521099596496896, W42/70/105/147. All original rows exact via preceding backpointer DP. Root hist compressed formula independently checked; no claim acquiring full tree hist representations on arbitrary graph.

Generic invariant join replay GF2/GF3: blocks small random slot counts, one role each child and parent, local compatibility x+y=z, optional invariant global sum target across left modes, arbitrary positive child histogram weights. Enumerate whole-role contingency tables and parent-conditioned multinomials; compare full child assignment brute counts with fixed parent modes, all exact:
{"tests":160,"profiles":8424,"orbits":4656}
160 tests,8424 brute profiles,4656 orbit tuples. Adjacent swap preserves local equalities/global sum exactly. General proof handles arbitrary verified invariant affine relation, not only this special table. Fixed roles/blocks measured.

Independent B4 conceptual PASS parent-conditioned orbit multiplicities, full affine offsets/invariance, child alignments and root-only scope. Conditional mechanical swap block replay additionally verified 24 GF2/GF3 systems, 332 exact transposition rowspace checks (278 pass): {"tests":24,"swaps":332,"pass":278}. No generic role alignment.
