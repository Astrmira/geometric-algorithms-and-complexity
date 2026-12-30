# Deterministic heavy-direction acquisition for the soft component-mass comparator

Short addendum to C4-C7 bounded-support component contraction proof. Its randomized soft version samples an actual owner row, with conditional probability >1/2 that a short hidden-compatible direction exists in the row's witness bank, then lists that row's O(b)-rank candidate directions. The following deterministic alternative computes those banks for EVERY current large-component owner row, accumulates exact incidence masses, and keeps only heavy directions. Still conditional measured eta,b,k, not generic. Time 2^{O(bk+k²)}poly instead of randomized 2^{O(bk)}poly, QP when b,k=O(log N). No new raw.

At any current compatible node U subset U*, with remaining direction budget s=k-dim U>0, let M be fixed physical owner row mass in current components rank>b. Stop when M<=2eta as before. Otherwise for each such actual row i (multiplicity p_i, positive integer or rational for incidence arithmetic) choose an active label and grow a connected current circuit witness through it of first rank crossing >b. As proved earlier, witness rank O(b), selected circuit count may be polynomial, candidate nonzero quotient direction set D_i has size <=K=2^{O(b)}, each with explicit actual label support <=b+1. It is formed by proper subsets of all chosen circuits and short independent witness basis sums; deduplicate exact quotient directions within row. Candidate sets are computed for every actual row, can group identical owner types with true physical multiplicity. By prior good sampled row proof, for EVERY i outside the hidden final large-component mass (at least M-eta>M/2 of fixed row mass), D_i intersects the compatible hidden remaining subspace U*/U nonzero.

For each distinct current quotient candidate direction v aggregate incidence mass
  m(v)=sum_{i:v in D_i} p_i.
Count each actual owner only ONCE per direction regardless number of support reps. Keep an actual short support representative for each v from any contributing row. All computations exact rational or integer, no approximate counts. Sum_v m(v)<=K M. The hidden remaining span dimension <=s, has <=2^s-1 nonzero GF2 directions. Since its directions collectively cover all good rows' incidences,
  sum_{v in (U*/U) minus 0} m(v) >= M-eta > M/2.
Some compatible candidate therefore has m(v)>=M/2^{s+1}. Keep ALL directions meeting that threshold (comparison 2^{s+1}m(v)>=M exactly; can avoid explicit division). At most K 2^{s+1}=2^{O(b+s)} retained directions. In particular a compatible branch exists. Each candidate came from a short support within a single current witness span/component and adds one independent rank; preserve bounded relation arity L=max(3,b+1) as prior. If s=0 and still M>2eta reject structural branch (cannot be compatible with hidden comparator).

Explore all retained heavy direction branches deterministically recursively. Depth <=k; total branch exponent O(bk + sum_{s=1}^k s)=O(bk+k²). Per node generate every witness bank polynomial owners times 2^{O(b)}, incidence hashing/rational comparisons polynomial bit costs. No random failures under comparator. A successful U has measured current large mass M<=2eta; exact ALL phase enumeration of that U, independent small-component actual row count3 optimizer, arbitrary large-component phase, legal trim as prior gives physically verified YES D<=4eta+(N mod3). If no structural branch succeeds, comparator absent, not original physical NO. Deterministic enumeration of all owner row candidates would also give N^{O(k)} factor; this new branch bank bounded only by b,k improves parameter dependence for soft acquisition. Random row sampling previous has better exponent O(bk), can choose either. No generic eta-small condition proved.

Pure replay `c4-synthetic-soft-component-heavy-direction-weighted-incidence-hidden-compatibility-replay-20261228.js` uses four prior represented soft fixtures with deterministic positive nonuniform actual-style owner weights1,2,3 repeating. For every checked current subspace with short-support basis and every compatible brute hidden final low-mass quotient, tests heavy incidence-list compatible direction, sum of incidences and count bound. No physical stock. These are direct local completeness checks, not exhaustive new full solver. Results:
[
  {
    "name": "twoComponentsSoft",
    "b": 2,
    "k": 1,
    "et": 5,
    "subs": 256,
    "hidden": 1,
    "states": 1,
    "paths": 1,
    "heavyChecks": 1,
    "maxHeavy": 14,
    "maxK": 7,
    "incChecks": 2
  },
  {
    "name": "cycle6soft",
    "b": 2,
    "k": 2,
    "et": 2,
    "subs": 715,
    "hidden": 3,
    "states": 42,
    "paths": 12,
    "heavyChecks": 12,
    "maxHeavy": 13,
    "maxK": 7,
    "incChecks": 84
  },
  {
    "name": "path6soft",
    "b": 2,
    "k": 2,
    "et": 2,
    "subs": 715,
    "hidden": 14,
    "states": 42,
    "paths": 54,
    "heavyChecks": 54,
    "maxHeavy": 13,
    "maxK": 7,
    "incChecks": 84
  },
  {
    "name": "longSoft",
    "b": 4,
    "k": 1,
    "et": 8,
    "subs": 128,
    "hidden": 9,
    "states": 1,
    "paths": 9,
    "heavyChecks": 9,
    "maxHeavy": 119,
    "maxK": 119,
    "incChecks": 2
  }
]
