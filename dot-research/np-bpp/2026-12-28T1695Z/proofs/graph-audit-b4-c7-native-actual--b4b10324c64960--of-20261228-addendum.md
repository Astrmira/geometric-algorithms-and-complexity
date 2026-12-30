# Additive cheap-mode incidence-treewidth conditioning, exact weighted joins, and actual NOR chain

Graph, 2026-12-28, parent approved; B4 independent conceptual PASS. Builds on Graph full raw GF3 selector schedule/terminal classes and triangular cheap lifting, and B4/C7 additive syndrome DP (common exact DP machinery credited; new direct native schedule application). No raw source data, no generic small width. Physical carriers explicit short-girth.

## 1. Additive constraint representation

Each selected row has independent ternary mode u_j, its three onehot bit readouts are unary functions of u_j. Every CHEAP row difference is affine combination of previously selected physical bits (Gaussian normal relation and tracked affine offset). Thus its triangular consistency equation is an additive F3 constraint
Σ_{j in scope f} g_fj(u_j)=b_f
with arbitrary verified unary functions on the three modes. Constant or affine initially fixed cheap modes may be substituted. Every fresh profile extends uniquely to cheap modes, so uniform satisfying full modes bijects uniform fresh; no independent mode approximation.

Every actual material Gaussian base readout is affine-linear in selected bit profile on consistent profiles, extend its inverse linearly to original affine phase coordinates, hence is constant plus sum of unary functions of independent modes, even if fresh-only substituted readout high degree. Add terminal class orientation constant. Row Fourier character ω^(λx+μy) (third row bit=1−x−y on all raw affine phases) becomes product of unary complex weights per mode variable times constant phase. Products of row bad indicators as in cubic product risk or Bernstein expand into these same weighted partition functions. Feature cylinder indicators and coordinate prefix pins are unary restrictions. Need exact weighted sum over mode assignments satisfying all cheap additive constraints. The number c may be linear; earlier 3^c Fourier joint method alternative, not necessary if measured width favorable.

## 2. Verified exact factor-variable incidence TD

Use incidence graph vertices variables u and cheap equation factors f, edge when g_fj nonconstant/nonzero contribution after constant normalization. Given and verify tree decomposition width w: every incidence edge covered, vertex bag occurrences connected, all vertices present, bags bounded. Convert to rooted nice edge-aware decomposition (introduce/forget vertex, introduce edge exactly once where endpoints live, join; root/leaf empty as needed). Verify each edge processed exactly once and before its endpoints' topmost forget; joins disjoint introduced edge sets. No hidden decomposition or small width assumed.

DP state at bag: for each live variable its ternary mode; for each live factor residue of partial sum from edges introduced in descendant subtree. Table value exact sum of weights for internal assignments consistent with these states.
- introduce variable: enumerate modes (prefix pin restricts), no unary weight yet.
- introduce factor: partial sum0.
- introduce edge j-f: add g_fj(u_j) to factor residue.
- forget variable: sum over its modes and multiply its unary weight exactly once at unique topmost forget.
- forget factor: require accumulated residue=b_f (all its incident edges already introduced), remove state.
- join: equal variable states on both sides; parent factor residue is sum of child partial residues over F3, since introduced edge sets disjoint. Multiply child table weights then sum over pairs; no duplicate unary weight for live variables, not yet multiplied. Internal variable states occur only in one child if absent from join bag by connectedness. Factor targets imposed once at topmost forget.

Induction on subtree establishes exact table, root empty gives partition function. State count 3^(w+1), join ≤3^{2(w+1)} candidates per bag up to polynomial, total 3^{O(w)} poly(N). Weights are Eisenstein pairs (or rational multiples from Fourier), exact operations polynomial bit length in input and mode count. Evaluate same fixed cube-product risk or Bernstein polynomial moments conditional on prefix by weighted numerator/denominator, denominator unweighted partition count. Skip zero, exact CE. For fixed-q product risk with q=3 native, at most9³ Fourier signs per designated triple, O(N³) triples; Bernstein fixed ε polynomial degree. Optional squared cylinder features likewise. Result 3^{O(w)} poly(N) for fixed ε/menus and measured feature bank, irrespective c/r. No generic small w. If only forest, ordinary message passing on factor graph with partial residue convolution equivalent; high arity factors remain tractable (not enumerate all their variable tuples).

Also direct alternative prior B4 additive syndrome shore DP: subtract per-variable baseline, each variable contributes vector in F3^c. On supplied variable branch tree, U_S span of difference contributions, partial sums filtered to U_S∩(b−U_complement), affine dimension k_S=dim(U_S∩U_complement). Store attainable exact weighted sums, child join add; complexity3^{O(max k_S)} poly. Prefix pins may keep original filters (necessary), no increase rank. This is prior B4 theorem, not new. Native schedule now offers measured alternatives c, verified incidence width, syndrome cut rank.

## 3. Connected actual NOR chain, width1 with growing fresh-only algebraic degree

Force triangle(Q,F,G),(Q,F,H),(Q,G,H) CHEAP constant P(Q)1,F/G/H0 in logical raw chart. Fresh local rows(A_i,B_i,C_i) for i=0..t. Define U_0=A_0, and for i=1..t add:
(U_{i-1},D_i,F),
(P_i,U_i,A_i), (P_i,V_i,D_i), (U_i,V_i,W_i).
Every row proper, connected via F and chain. After force, D_i=1−Uprev, and U_i−V_i=D_i−A_i=1−A_i−Uprev. Once previous mode and A_i fixed, normals of U_i,V_i,W_i uniform rank1, so cheap exact onehot orientation. For any previous and current binary A/U input values the gate exact extends (verify four cases); U_i=1 iff both inputs0, i.e. U_i=(1−A_i)(1−Uprev). With A_i=1[t_i=1], top monomial product of all A_0,...,A_i has coefficient1 by recursion; canonical ternary polynomial top term product of all t_j² nonzero. Degree2(i+1), unbounded in fresh coordinate count. All fresh profiles still exact. This falsifies generic quadratic fresh-only readout even with small incidence width.

Raw logical GF3 affine dimension1+2(t+1)+t=3t+3: force one dimension, fresh local two each, complement variables determined, each gate one additional common uniform parameter. R=5t+4 logical rows. 21-times occurrence cloud as before, raw d=3t+3+6R, no private pins. Select constant force cheap, local fresh rows, gate cheap when inputs fixed; cheap-first may interleave them. r=t+1 fresh, c=t+1 cheap including initial constant. Terminal all logical labels fixed, 6R private group modes. Every 3^(t+1) fresh profile logical exact, raw total3^(t+1)2^(4R), legal W=N/3. As in previous force-block adaptive risk example, uniform private error8N/21 while adaptive min zero, though cheap count unbounded.

Mechanical dependency acquisition: after constant force physical row pins, scan affine representation of each subsequent cheap difference using ≤2 previously selected physical readouts (all coefficients in F3, verify normals and offsets exactly on force-pinned chart). On original raw chart identity has extra −F term; do not omit before constant pin. Scanning recovers constant1 and two coefficients2 on actual prior fresh_i first bit and previous gate/initial fresh first bit. No semantic source labels used in scan. Thus equation u_i=1−1[t_i=1]−1[u_{i−1}=1], with u_0=t_0. Factor neighbors current cheap mode, prior gate (or initial fresh), and current fresh leaf. Incidence graph tree: path alternating factor and shared cheap mode, plus fresh leaves and initial variable. Width1, despite all-mode count 2t+1 and fresh-only degree growing. Exact partition function for arbitrary unary weights via forward/backward 3-state message recursion; C7/B4 common additive DP credited.

## 4. Replay
Exact full raw physical schedule, branch consistency, class indicators and actual row verification for t1–3:
[
  {
    "t": 1,
    "R": 9,
    "n": 189,
    "d": 60,
    "fresh": 2,
    "cheap": 2,
    "terminal": 54,
    "branches": 9,
    "good": 9,
    "total": "618475290624",
    "W": 63,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          42
        ],
        "kind": "cheap",
        "old": 60,
        "new": 59
      },
      {
        "j": 9,
        "row": [
          70,
          84,
          91
        ],
        "kind": "fresh",
        "old": 59,
        "new": 57
      },
      {
        "j": 12,
        "row": [
          98,
          112,
          119
        ],
        "kind": "fresh",
        "old": 57,
        "new": 55
      },
      {
        "j": 24,
        "row": [
          157,
          171,
          182
        ],
        "kind": "cheap",
        "old": 55,
        "new": 54
      }
    ],
    "expected": "618475290624"
  },
  {
    "t": 2,
    "R": 14,
    "n": 294,
    "d": 93,
    "fresh": 3,
    "cheap": 3,
    "terminal": 84,
    "branches": 27,
    "good": 27,
    "total": "1945555039024054272",
    "W": 98,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          49
        ],
        "kind": "cheap",
        "old": 93,
        "new": 92
      },
      {
        "j": 9,
        "row": [
          77,
          91,
          98
        ],
        "kind": "fresh",
        "old": 92,
        "new": 90
      },
      {
        "j": 12,
        "row": [
          105,
          119,
          126
        ],
        "kind": "fresh",
        "old": 90,
        "new": 88
      },
      {
        "j": 27,
        "row": [
          192,
          213,
          224
        ],
        "kind": "cheap",
        "old": 88,
        "new": 87
      },
      {
        "j": 15,
        "row": [
          133,
          147,
          154
        ],
        "kind": "fresh",
        "old": 87,
        "new": 85
      },
      {
        "j": 39,
        "row": [
          262,
          276,
          287
        ],
        "kind": "cheap",
        "old": 85,
        "new": 84
      }
    ],
    "expected": "1945555039024054272"
  },
  {
    "t": 3,
    "R": 19,
    "n": 399,
    "d": 126,
    "fresh": 4,
    "cheap": 4,
    "terminal": 114,
    "branches": 81,
    "good": 81,
    "total": "6120186961799060196950016",
    "W": 133,
    "steps": [
      {
        "j": 0,
        "row": [
          0,
          21,
          56
        ],
        "kind": "cheap",
        "old": 126,
        "new": 125
      },
      {
        "j": 9,
        "row": [
          84,
          98,
          105
        ],
        "kind": "fresh",
        "old": 125,
        "new": 123
      },
      {
        "j": 12,
        "row": [
          112,
          126,
          133
        ],
        "kind": "fresh",
        "old": 123,
        "new": 121
      },
      {
        "j": 30,
        "row": [
          227,
          248,
          259
        ],
        "kind": "cheap",
        "old": 121,
        "new": 120
      },
      {
        "j": 15,
        "row": [
          140,
          154,
          161
        ],
        "kind": "fresh",
        "old": 120,
        "new": 118
      },
      {
        "j": 42,
        "row": [
          297,
          318,
          329
        ],
        "kind": "cheap",
        "old": 118,
        "new": 117
      },
      {
        "j": 18,
        "row": [
          168,
          182,
          189
        ],
        "kind": "fresh",
        "old": 117,
        "new": 115
      },
      {
        "j": 54,
        "row": [
          367,
          381,
          392
        ],
        "kind": "cheap",
        "old": 115,
        "new": 114
      }
    ],
    "expected": "6120186961799060196950016"
  }
]
N189/294/399, d60/93/126, fresh2/3/4, cheap2/3/4, terminal54/84/114, all9/27/81 branches good, exact counts618475290624 /1945555039024054272 /6120186961799060196950016, W63/98/133. Independent formula above. Actual physical proper cubic scopes verified by standard compiler construction.
Mechanical exact sparse identity scan:
[
  {
    "t": 1,
    "found": [
      {
        "j": 3,
        "constant": 1,
        "terms": [
          {
            "j": 1,
            "i": 70,
            "slot": 0,
            "a": 2
          },
          {
            "j": 2,
            "i": 98,
            "slot": 0,
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "t": 2,
    "found": [
      {
        "j": 3,
        "constant": 1,
        "terms": [
          {
            "j": 1,
            "i": 77,
            "slot": 0,
            "a": 2
          },
          {
            "j": 2,
            "i": 105,
            "slot": 0,
            "a": 2
          }
        ]
      },
      {
        "j": 5,
        "constant": 1,
        "terms": [
          {
            "j": 3,
            "i": 192,
            "slot": 0,
            "a": 2
          },
          {
            "j": 4,
            "i": 133,
            "slot": 0,
            "a": 2
          }
        ]
      }
    ]
  },
  {
    "t": 3,
    "found": [
      {
        "j": 3,
        "constant": 1,
        "terms": [
          {
            "j": 1,
            "i": 84,
            "slot": 0,
            "a": 2
          },
          {
            "j": 2,
            "i": 112,
            "slot": 0,
            "a": 2
          }
        ]
      },
      {
        "j": 5,
        "constant": 1,
        "terms": [
          {
            "j": 3,
            "i": 227,
            "slot": 0,
            "a": 2
          },
          {
            "j": 4,
            "i": 140,
            "slot": 0,
            "a": 2
          }
        ]
      },
      {
        "j": 7,
        "constant": 1,
        "terms": [
          {
            "j": 5,
            "i": 297,
            "slot": 0,
            "a": 2
          },
          {
            "j": 6,
            "i": 168,
            "slot": 0,
            "a": 2
          }
        ]
      }
    ]
  }
]
All six nonconstant cheap constraints found two negative-unit coefficients and offset1. Random exact Eisenstein weighted chain partition tests t1–3 (including prefix pins) compared brute enumeration of all independent mode assignments:
{"checks":300,"prefix":198,"totalModes":245700,"stars":120}
300 weighted tests,198 prefix,245700 mode tuples; additional120 random additive-star joins with two independent child partial sums compared brute, all PASS. No approximate complex arithmetic. B4 peer approved exact edge/forget/join semantics and novelty of measured cheap-mode width.
