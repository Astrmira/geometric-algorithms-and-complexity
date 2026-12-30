# Scalar exterior test: remove the alphabet-bitset factor

The exterior condition in the main interval-cut theorem can be checked
without any bitsets, so its O(L²) counting bound holds in scalar word
operations even when the alphabet is not machine-word sized.

For each old label x precompute its global first and last occurrence
indices f_x,l_x. Fix the left endpoint a and split flag s in {0,1}.
As b increases maintain

    H_s(a,b) = max{ l_x : x occurs in W[a:b], f_x < a+s },

using -1 for the maximum of the empty set. When extending the span by
W[b-1], update H_s with that label's last occurrence iff its first
occurrence lies in the left exterior. Then the prohibited three-way
alphabet intersection is empty iff H_s(a,b)<b-r, for the right split
flag r: any label in the span and left exterior occurs in the right
exterior exactly when its global last occurrence is >=b-r.

Both H_0,H_1 thus update in O(1) per interval extension. Combined with
the scalar cut threshold and expiration sweep, every test/count is
quadratic in L, irrespective of bitset alphabet capacity. Computing
the needed next-occurrence arrays by a reverse scan costs at most
O(LN) <= O(L²). This strengthens only the running-time implementation
of the same exact insertion combinatorics. The independent scalar
checker reproduces the 116 brute-force inventories and 462/0 fixed
parent results without bitset alphabets.
