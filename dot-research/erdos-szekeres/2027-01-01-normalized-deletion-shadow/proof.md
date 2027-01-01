# ES scan-code alternative deletion: normalized shadow bound, matching diagnostic, and uniform-position sorting

## 1. Arbitrary deletion candidate matching (strengthening, not established)
Use any actual legal stretch table D,E,F,N, t_i=E_i+F_i-D, reverse scan core Q_i with head choices, as in hinge.md and the prefix-forest packet. For every point i and every individual tail of length N-t_i, make one token (i,tail). Its possible original code words are all binom(k_i,r_i) independent head permutations followed by fixed scan word Q_i and the specified tail. These original words are disjoint across tokens. Total number of tokens of total horizontal weight A is z_A. A candidate new code arises by deleting any D positions from ANY original word of that token and retaining both the remaining N-letter word and j=number of deleted horizontal bits (0≤j≤D). Code universe at weight A has exactly w_A=sum_j binom(N,A-j), same as previous sorted-head encoding. Hence if there is a matching of all tokens to distinct such deletion codes, the exact coefficient inequality follows. This candidate matching is stronger than the numerical inequality (it restricts allowable output codes). Do not infer existence simply from capacity.

Numerical controls of this explicit matching with all legal actual paths: 7,150 real random stocks and their legal capacity tables D≤3, all 398,063 (point,tail) tokens matched, largest token bank 1,141; none unmatched. This is independently checked by exact bipartite augmenting paths. This is evidence only; no claimed general matching theorem.

## 2. Exact normalized shadow bound for arbitrary words
For fixed L=N+D and horizontal weight A, let X be all binom(L,A) original binary words, Y all pairs (j,u) where u length N with A-j ones, 0≤j≤D. Edges represent deletion of D positions in the word to produce u and j. Form multigraph by giving a separate edge for every deletion position set, with weight 1/binom(D,j). This is independent of any geometry.

For each left word, weighted degree is the same:
    d_X = sum_j binom(A,j)binom(L-A,D-j)/binom(D,j).
For each right code (j,u), its incident deletion operations are specified by choosing D positions to insert, and a binary insertion sequence with j ones. Each yields one original word and associated chosen deletion positions; duplicates of original word are counted with multiplicity. There are binom(L,D)binom(D,j) operations, so weighted degree d_Y=binom(L,D), independent of j and u. Double-counting gives d_X/d_Y=|Y|/|X|. Consequently for any subset O of distinct original words,
    |deletion-shadow(O)| ≥ (w_A/binom(L,A)) |O|.
Proof: total weighted incidence from O is |O|d_X and can be collected at its neighbors with capacity d_Y each.

For any token subset of a fixed total weight A, all original words of those tokens are disjoint, so |O|=sum_{tokens} h_i, where h_i=binom(k_i,r_i). The actual deletion shadow of tokens is exactly the shadow of their union of original words. Thus the same lower bound applies. For D=2, w_A/binom(L,A)=1−A(L−A)/(L(L−1))≥1/2 for L≥2 (almost ≥3/4 for large L). Any token with h_i≥2 has contribution at least one to this bound. Therefore a token family consisting exclusively of multi-head tokens satisfies Hall automatically from this count, and any Hall-deficient family must involve singleton-head tokens. This does not permit greedily matching multi-head tokens and forgetting them: their chosen outputs may intersect singleton neighborhoods. The statement is an exact combinatorial lower bound for all subfamilies, not a proof of the full ES inequality.


The remaining singleton-head families require additional geometric constraints; no general matching or ES theorem follows.
