# Paired complete-column conflict and full one-(b,0)-vacancy closure

This is an exact additional actual geometric theorem. It finishes the missing-(b,0) ordinary low-grid deficiency in all branches by using a pair of complete high columns, instead of assuming any full-height anchor is present. The more general pair lemma allows absent full-height source types and applies without an available full-height anchor.

## 1. Definitions

Keep the actual a=2,b,d<=1 sector conditions, K>=b+2, no convex subset of size K+1, distinct projections GP. Low S={p:c(p)<=b+1}, c(p)=maximum ordinary cap cardinality ending p. Its ordinary outgoing rank ideals are injective in [2]x[b].

Write A_t for the low label of ordinary outgoing type (b,t), if present. For a present A_t define

    z_t = number of absent types (b,u) with t<u<=b.

In the actual low stock, the present nested A-types from A_b down to A_t form an ordinary cap of length b-t-z_t: each prescribed edge has cup rank 2 because its difference consists only of second-column cells. If A_b is absent the chain simply starts at the largest present value. Every cap turn is forced by these equal cup maxima. Whenever its final label is actually wide in P, the whole cap is B, since that label has no C incoming edges and no cap can switch C to B.

High rows are c=b+2,...,K. Every high label is non-wide and has an actual one-column outgoing B ideal (h,0), with 0<=h<=b. Height b can occur at most once in the actual high stock. Distinct labels of the same height are C-related, and their c order gives their x-order. For h<b a complete high column is one having a label in each of the K-b-1 high rows. If a low non-wide label of height h can serve as cap prefix endpoint, its edge to the complete high column is C from low to high (same B ideal and increasing c).

## 2. General pair lemma

Suppose there are two complete high columns h<j<b ending at top labels q_h and q_j. Suppose we have actual K-vertex caps C_h and C_j ending at these labels, starting respectively at distinct low source labels s=A_k and a=A_l, where

    k < l,
    k+z_k <= h+1,
    l+z_l <= j+1.

Require that C_h contains no q_j, C_j contains no s, and that either k>=1 or s is known to be actually wide. (For the applications, each K cap is a low cap prefix followed by its same-height C column. Such caps automatically avoid the other top endpoint, and a canonical prefix from A_l contains no other source of first height b.)

Then the two complete columns cannot coexist.

### Step A: force s,q_j,q_h to be an all-B cap

The top row c=K is entirely B, and outgoing heights strictly decrease along it (all starts non-wide). Therefore q_j is before and below q_h.

If q_j precedes s, then q_j->s cannot be C because c(q_j)=K and s is low; it is B. Since q_j is non-wide, prepend it to C_h (whether its first edge is B or C) to obtain a cap on K+1 vertices. Contradiction.

Thus s precedes q_j. If s is above q_j, the triple s,q_j,q_h is C-B, a lower cup; adding q_j to C_h gives K+1 convex points. If s is below q_j and their triple is a cup, the same addition works. These use the actual common endpoints s,q_h and the hypothesis that q_j is not in C_h.

Therefore the only remaining possibility is s below q_j and s,q_j,q_h an all-B cap. Since q_j is non-wide, the latter cap turn allows us to follow q_j->q_h by q_h's full Bcap witness of height h. Hence

    actual Bcap(s,q_j) >= h+2,

where the quantity on the left is the maximum length with that prescribed first edge.

### Step B: force s wide and the first edge s->q_j to have cup rank 1

If k>=1 and s were not actually wide, its ordinary low outgoing ideal (b,k) contains a length-2 cup witness. This witness must begin with C and end with B: B-B is excluded by non-wide s, and C-C is forbidden. Its middle label p in S is below s and therefore below q_h. Also p is strictly between s and q_h in x. Indeed if q_h precedes p, then q_h->p is C and forces c(p)>K, contradicting p low. The actual triangle s,p,q_h is a lower cup. Since the endpoints s,q_h have y_qh>y_s, a cap between them cannot contain a point of y below y_s (its sign sequence is B then C, possibly with one phase empty; its minimum y is attained at an endpoint). Thus p is not in C_h. Adding it yields K+1 convex points, contradiction. If k=0, the assumption already makes s wide.

So s is wide and has no C incoming. Its actual ordinary incoming cap from the present A source chain is all B, of length b-k-z_k. This is positive since k+z_k<=h+1<=b-1. Let v be its last predecessor.

The turn v,s,q_j cannot be cap: concatenate the incoming Bcap of length b-k-z_k and the actual prescribed first-edge Bcap(s,q_j) of length >=h+2. Their total would be >=b-k-z_k+h+2>=b+1. Therefore v,s,q_j is a cup. If s->q_j had Bcup maximum 2, prepend v to its two-edge cup and obtain a four-point cup. Consequently

    actual Bcup(s,q_j)=1.

So s can prepend to any actual Bcap starting at q_j: the first turn cannot be cup. In particular

    actual Bcap(s,q_j) >= j+1.

### Step C: the other source produces the actual lower cup

Since l>k and s is wide, the actual ordinary source subchain consisting of the present A_b down to a=A_l, followed directly by s=A_k, is all B (it is a subsequence of the strict source cap ending s). Its length is

    b-l-z_l+1.

If the turn a,s,q_j were cap, concatenate this incoming Bcap with Bcap(s,q_j) of length >=j+1. Their total is >=b-l-z_l+1+j+1>=b+1 by l+z_l<=j+1. Impossible. Thus a,s,q_j is an actual B cup, with s between a and q_j in x.

It has the same endpoints a,q_j as the K cap C_j. By assumption s is not on C_j. Their union is an actual convex (K+1)-gon. This is the contradiction.

## 3. Application to the unique missing low ordinary type (b,0)

Suppose |S|=M-1 and the unique missing ordinary outgoing ideal of S is (b,0). All L_d=(d,0), 0<=d<b, and Q_d=(d,1) are present, as are all A_k with k>=1.

As proved in one-low-Pb-hole-anchor-sharp.md, the L_d form a real B cap of length b-1 and each has actual B height >=d. Each L_d has an actual ordinary incoming cap of b edges in S by the canonical nested paths: for d>=1, start A_d, decrease first column b to d and then second d to0; for d=0 start A_1, decrease first column to1 and then double-remove to(0,0). They all avoid the missing (b,0). Thus all b L_d are in R, and are precisely R, since an incoming-cap-fullheight low label must have a one-column low outgoing idea­l by complementary rank separation.

If an actual height-b non-wide label is high, the high-V anchor theorem in one-low-Pb-hole-anchor-sharp.md proves no complete h<b column exists. Then the possible extra height-b label plus the one ordinary low deficiency are exactly paid, giving the target upper bound.

If an actual height-b non-wide label belongs to low R, the low-anchor theorem in the same note proves the bound. It is the only possible low non-wide fullheight case: no C outgoing and no Bcup2 imply ordinary outgoing cup<=1, so it must be one of the low one-column L_d and hence in R.

The remaining case is that no full-height b non-wide label exists anywhere. There is then no extra height-b high label. All low R heights are distinct in {0,...,b-1} and >=d respectively, so h_d=d. In particular every high height h<b has its matching low L_h.

Assume two complete columns h<j. Construct their K caps by appending their actual C columns to the intact canonical low prefixes. If h>=1, choose k=h and l=j: all source types A_>=1 are present, so z_k=z_l=0, and k<l, k<=h+1, l<=j+1. The cap from A_j contains no A_h, as its only type of first-column height b is its initial A_j. The two distinct-height high chains cannot contain the other top endpoint in their low or high portions. Therefore the pair lemma applies.

If h=0 and j>=2, choose k=1 and l=j, again satisfying every hypothesis. If h=0,j=1, both naive prefixes would start A_1, so instead use the explicit alternate b-edge prefix from A_2 to L_1:

    (b,2), (b-1,2), ... , (2,2), (1,1), (1,0).

It uses first-column reductions of exact cup rank 1, a double-cell step of exact cup rank either 1 or 2, and a final second-column reduction of rank 2; hence all turns are forced cap. Its b edges are present even for b=2, and it excludes A_1. Now k=1,l=2, and k<=h+1=1,l<=j+1=2, so the pair lemma applies again.

Thus at most one complete high column can exist when there is no actual fullheight b non-wide label. The high rows contain b possible heights h<b and at least b-1 missing column slots. Consequently

    number high <= b(K-b-1)-(b-1)=b(K-b-2)+1.

Adding M-1 lows gives |P|<=M+b(K-b-2).

This proves all cases for the unique ordinary low-grid vacancy (b,0), including the earlier unresolved branch with no actual height b and with the top row lacking b-1. In that branch no global-max anchor choice is needed.

## Scope of the general pair lemma

The pair lemma applies more widely than the specific one-hole closure, and can replace a fullheight-anchor argument when two low prefixes of suitable source indices are intact. It does not handle two columns whose only available prefixes use the same source, whose source-chain missing counts violate k+z_k or l+z_l, or whose larger-source prefix necessarily contains the smaller source. The initial one-hole application above meets every hypothesis exactly, using A2 only in the h=0,j=1 collision. Multiple-hole Hall compensation remains separate.
