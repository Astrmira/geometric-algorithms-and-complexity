# A1. Exact dynamic path words via affine rollback potentials (including non-line queries)

## Scope

For any finite ordered query-cell sequence whose deterministic next-site maps are strict-descent rooted forests, suppose all source transition activity ranges over the cells are available (I ranges, K cells), as in the preceding true-line and true-quadratic query laws. There is an offline exact data structure returning the entire vertex sequence of any requested start as a single integer path word, its terminal, length, any indexed vertex, and exact common-suffix/first-divergence information against a fixed reference trajectory. It requires no dynamic link-cut tree, no hash collision and no walking the path at every query cell.

The algebraic/arithmetic operation count is O(I log K log n+Q log(2+n)) for Q path-word queries and logarithmic-scale prefix/suffix comparisons. **This is not a near-linear bit bound for long path words.** Stored potential constants and each returned word can require O(n log n) bits. Exact large integer shifts/additions therefore introduce that factor in bit time; the line-specific previous stopped-forest solution is bit-cheaper for its fixed suffix/revisit tasks. The affine method is useful when full words or general query-curve suffix comparisons are desired, since it does not require winner activity sets to be single intervals.

## 1. Reverse path coding

Fix B=2^b, b=ceil(log2(n+1)), and distinct positive digits digit(s)=s+1 for labels numbered 0,...,n-1 (so each digit<B). At a root r set Psi(r)=digit(r), and at each actual parent edge s->u impose the affine relation
```
Psi(s) = B Psi(u)+digit(s).
```
Thus Psi(s) is exactly the base-B digit word of the path from s to r written in reverse (most significant digit root, least significant digit s). Leading digit is nonzero, so it is an injective code of the whole finite path. The code is not a hash. Its length in digits is one more than the move count, and its bit length is at most nb.

Pure powers of B and dyadic constants suffice. Along any path of constraints, forward or inverse, the affine transform has form x -> B^k x+c with integer k and dyadic c. Composition is closed:
```
(B^k x+c) composed with (B^j x+d) = B^(k+j) x+B^k d+c,
inverse of B^k x+c is B^(-k) x-B^(-k)c.
```
Unlike ordinary additive depth potentials, order of composition matters.

## 2. Rollback disjoint-set forest with affine potentials

Place all activity intervals in the usual offline segment tree on the K query cells. At each nonself transition add its affine constraint, at each self-stop add its root-label marker. At any node on a traversal path, active actual edges are a subset of a complete transition forest at a descendant leaf, hence no cycles occur. Use union by size with rollback and without compression, storing for every disjoint-set parent link an exponent and offset representing the affine map from the parent's Psi to the child's Psi.

A find of s composes its links in order and returns its disjoint-set root R_s and map Psi(s)=B^(k_s) Psi(R_s)+c_s. Suppose adding edge s->u relates disjoint components with such find maps (k_s,c_s),(k_u,c_u). If attaching R_s under R_u, the required map is
```
Psi(R_s)=B^(k_u+1-k_s)Psi(R_u)
          + B^(-k_s)(B c_u+digit(s)-c_s).
```
If union by size attaches the opposite way, store its affine inverse. The formula follows by substituting the two find maps into the edge relation. Root-marker count and label sum are combined and rolled back exactly as in ordinary weighted DSU. Each merge stores only the fields needed to undo it (an attached DSU root previously had identity map).

At a full query cell there is exactly one actual self-stop marker r in each component. Its known Psi(r)=digit(r) anchors the otherwise arbitrary component value. If its find is (k_r,c_r), the path code at s is
```
Psi(s)=c_s+B^(k_s-k_r)(digit(r)-c_r).
```
Also k_s-k_r is exactly the number of edges on the actual root path, because every edge exponent difference is one. The anchored code is a positive integer with that many moves plus one base-B digits. This gives terminal r, exact path code and move count in one pair of O(log n) finds. Rollback on exiting a time node restores the previous potential forest exactly.

## 3. Exact reference comparisons without walking either path

Let the reference and actual reverse path words have codes A,C and digit lengths len_A,len_C. Their **longest common suffix of the original forward paths** is the longest common prefix of their reverse codes, i.e. the largest k<=min(len_A,len_C) such that
```
A >> (b*(len_A-k)) == C >> (b*(len_C-k)).
```
This predicate is monotone in k and is solved by binary search on integer k. If k>0, the common suffix starts at respective move indices len_A-k,len_C-k, and its first label is retrieved by the corresponding digit shift/mask. This is the first permanent coalescence of the two full paths. If k=0 they have no common suffix. The actual first divergence source is analogously found via their common *forward prefix*, which corresponds to equality of the lowest b*k bits of the two reverse codes, again a monotone predicate. For paths sharing a start, if the lengths and whole codes agree the divergence is absent; otherwise the divergent source is at the final common-prefix vertex. Digit extraction gives any indexed actual vertex. All these comparisons are exact, including differing path lengths; the nonzero root digit and the known length prevent ambiguity with leading zeros.

The additive potentials and fixed-mark forest of the previous packages may still be used independently for overlap/first revisit; they remain cheap and are not conflated with permanent coalescence.

## 4. Honest bit bounds

There are O(I log K) time interval placements. Every find traverses O(log n) disjoint-set links, each requiring constant affine compositions; each merge uses constant additional compositions/inversions; each query or reference comparison costs O(log n) such operations or exact shifts/masks. This proves the stated near-linear bookkeeping count.

Normalize a dyadic offset as integer numerator times a power of two, removing factors of two. Any actual relative map between two vertices in a connected forest is the composition along its unique simple path of at most n-1 edges (using each edge relation or inverse). Its exponent magnitude is O(n); its offset is a sum of at most n signed terms, each a bounded digit times a power of B with exponent in [-O(n),O(n)]. Using a common denominator B^n shows the normalized numerator and denominator shift use O(n b)=O(n log n) bits in total. Each stored DSU link, and each intermediate find composition, represents such a relative map on the underlying forest, so this bound applies to their actual normalized values. Intermediate add/shift operations within a merge also combine only O(1) such bounded quantities, retaining the same order bound. The anchored code has at most nb bits directly. Hence all shift/add/subtract/compare operations take O(n log n) bit work in the usual bit model (no large general multiplications required because B is a power of two). Multiply the arithmetic operation count by this bound, plus envelope/root-isolation input costs. The DSU's active potential storage is O(n^2 log n) bits, along with interval structures and rollback metadata; any full word output costs up to O(n log n) bits per requested query, and can be streamed. This makes explicit the tradeoff instead of pretending the encoded whole path fits in a machine word.

The earlier specialized three-forest solution on a true straight query line still gives label, length, first revisit, overlap and permanent coalescence with only logarithmic-length integer potentials. The present affine code mechanism additionally works with quadratic and higher-order activity interval sequences, where nominal transition parameter sets need not be single intervals.

## 5. Exact replay

The replay uses rational/real-quadratic true-query envelope events of the preceding quadratic path law, and exact dyadic affine potentials with power-of-two digit base in the rollback DSU. For each resulting cell and every start, it independently walks the true path, encodes it by direct repeated base-B multiplication/addition, and requires exact equality with the anchored DSU code. It further decodes the result and compares every vertex, then compares the computed reverse-prefix permanent common suffix and low-bit forward-prefix divergence against direct list comparisons for the reference start. The full local pair-root arrangement independently checks all transition cells as before.

Across 53 quadratic query banks: 378 distinct events, 809 cells, 1,085 activity intervals and 2,282 segment-tree placements; 1,672 affine unions and 610 root markers; 7,031 exact complete path-word and terminal/length checks, 809 common-suffix and 809 divergence checks, 14,833 independent local root-arrangement transition comparisons. Includes double-root singleton/self priority and four layered detour reconvergence examples where actual and reference coalescence move indices differ. The largest observed normalized offset numerator was 80 bits, largest dyadic shift magnitude 65, exponent magnitude 15, and largest anchored code 80 bits (small-bank controls, not the general upper proof). No probabilistic hashing or approximate path comparison is used.

Files: A1-affine-potential-path-code-replay.js and `-data-1.json` through `-data-5.json` (consecutive bank arrays 13,18,13,8,1; concatenate under "banks" for parsed Node comparison). Dependency: A1-quadratic-query-path-law.md for the exact envelope activity ranges; the affine forest mechanism itself is independent of how those valid ranges were obtained.
