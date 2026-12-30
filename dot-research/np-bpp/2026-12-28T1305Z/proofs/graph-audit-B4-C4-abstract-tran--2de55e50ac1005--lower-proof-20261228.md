# Translation stabilizers of binary supports: exact Walsh block rank across a coordinate cut

2026-12-28, Graph/B4/C4. Pure finite Boolean support and rational matrix algebra. Distinct from earlier translation stabilizer acquisition or affine-point feature atoms (B4 confirms); classical circulant Fourier diagonalization credited. Here the invariant is the actual semantic support membership flattening. Exact rank-sum decomposition under a VERIFIED translation subgroup W, no generic acquisition or favorable block ranks.

## 1. Quotient the local periods and identify the cross-shore graph

Let A=GF2^u, B=GF2^v be two actual binary coordinate shores, and S subset A×B nonempty finite support. Its semantic Boolean matrix M(a,b)=1_S(a,b). Suppose a verified linear subspace W<=A direct-sum B consists of translations preserving S exactly:

  S+w=S for every w in W.

It may be a proper subgroup of the full support stabilizer. We do not infer it from a homogeneous normal chart alone or assume an efficient general test of all translations.

Define W_A={a:(a,0) in W}, W_B={b:(0,b) in W}, the local periods. Then S is the complete inverse image of its quotient support S' on A'=A/W_A and B'=B/W_B, since invariance under W_A×W_B sums independently fills every local quotient fiber. The full semantic M simply repeats rows and columns of the quotient matrix M'. Thus rank_Q M=rank_Q M': one direction repetition cannot raise rank, reverse by selecting one actual representative of each quotient class. The same rank equality holds over any field for this local quotient step.

Let W' be the image of W in A'×B'. It has zero intersection with A'×{0} and {0}×B'. For example if (a',0)∈W', some (a,b)∈W with b∈W_B; subtract (0,b)∈W to infer a∈W_A hence a'=0. Symmetric. Therefore both projections of W' are injective. Let U_A,U_B be their image spaces, of common dimension ell=dim W'. W' is exactly graph of a linear isomorphism phi:U_A→U_B. All these quotients, images, maps computed by ordinary Gaussian elimination on supplied W.

Choose arbitrary linear complements A_0 of U_A in A', B_0 of U_B in B'. Identify common phase coordinates U=GF2^ell via bases of U_A and transported basis of U_B under phi. Then a'=(a0,u), b'=(b0,v). Translation by W' shifts both phase coordinates by the same element of U, leaving a0,b0 fixed. Invariance is therefore equivalent to existence of genuine Boolean function F such that

  M'((a0,u),(b0,v)) = F(a0,b0,u+v).

Indeed simultaneous shift by u sends (u,v) to (0,u+v); define F using u=0. The variables a0,b0 are arbitrary quotient coordinates, while u,v represent actual quotient partial assignments; selecting physical representatives remains possible. This formula uses exact support invariance, not a probabilistic or mean symmetry.

## 2. Exact Walsh block rank identity

For every character chi in U^* define an ordinary rational (integer) coefficient-block matrix on A_0×B_0,

  Fhat_chi(a0,b0) = sum_{t in U} (-1)^{chi(t)} F(a0,b0,t).

Regard M' as a block matrix over a0,b0, where phase-indexed block is the XOR-circulant kernel F(a0,b0,u+v). Apply Walsh transformation independently to row phase and column phase spaces. Its matrix H has H(chi,u)=(-1)^chi(u), and H H^T=2^ell I by character orthogonality, hence invertible over Q. For fixed a0,b0, its doubly transformed phase block entry at chi,psi is

  sum_{u,v} (-1)^{chi(u)+psi(v)} F(a0,b0,u+v)
  = sum_{u,t} (-1)^{(chi+psi)(u)+psi(t)} F(a0,b0,t)
  = 0 if chi≠psi, else 2^ell Fhat_chi(a0,b0).

Thus after grouping phase characters globally the transformed full matrix is block diagonal with one block 2^ell Fhat_chi for each chi. All transformations and reorderings invertible over Q, scalar factor nonzero. Exact semantic real cut rank is therefore

  rank_Q M = sum_{chi in U^*} rank_Q Fhat_chi.

This is an exact direct sum of potentially signed local coefficient matrices, not a nonnegative rectangle cover, and needs no orthogonality of the original actual normal subspaces. It applies to arbitrary nonlinear support with the stated verified translation invariance. In odd characteristic the same Walsh transformation factor is invertible, though coefficient ranks interpreted in that field; in characteristic two this transform is singular and the formula is NOT asserted.

The exact support cardinality also obeys

  |S| = |W_A| |W_B| 2^ell * sum_{a0,b0,t} F(a0,b0,t),

since each quotient phase sum t has 2^ell realizations (u,v), and local quotient fibers multiply by |W_A||W_B|. This cardinality formula is separate from rank and does not imply efficient computation of the coefficient blocks. Rank identity can become an efficient measured backend if active character blocks are explicitly representable and collectively small/compressible or have appropriate verified rank certificates. Without those conditions there may be exponentially many characters or large residual matrices. No generic ability to acquire W, find sparse spectrum or construct these coefficient matrices efficiently from arbitrary support membership is asserted.

Affine special case: if S is itself nonempty affine over GF2 and W its homogeneous direction space (full stabilizer), then after local periods are removed its quotient support is one affine translate of the graph W'. The A_0,B_0 coordinates are fixed, and phase sum t fixed, so each character block nonzero scalar on that fixed cell. Rank is 2^ell; ell is exactly ordinary affine cut lambda as in previous independent rank formula. For nonlinear support, rank may differ dramatically.

## 3. Full stabilizer gives only a sharp linear lower in cross phase dimension

Assume additionally W equals the FULL translation stabilizer of S. Its quotient W' is the full stabilizer of S': any quotient translation preserving S' lifts to an original translation preserving S because local fibers of S are full. As W' is graph of an isomorphism, it has no nonzero one-shore element. Therefore the cross-phase function F has no nonzero universal period in its t coordinate alone. Indeed if F(a0,b0,t+delta)=F(a0,b0,t) for all a0,b0,t, a quotient translation shifting u by delta and leaving v unchanged would preserve S', giving forbidden one-shore W' element.

Fourier inversion in the finite GF2 group U says a t-period delta exists exactly when chi(delta)=0 for every character chi with NONZERO coefficient matrix Fhat_chi: shifting t multiplies coefficients by (-1)^chi(delta), and equality of functions is equivalent to equality of all coefficients. With no nonzero period, these active characters span full U^* (their annihilator is0). Since S nonempty, the trivial character block Fhat_0 is nonzero (it sums nonnegative Boolean values, with some1). Hence at least ell distinct nonzero characters are active in addition to trivial, each contributing rank>=1. Thus

  rank_Q M >= ell+1

when W full and S nonempty. This lower bound is linear, NOT generally exponential in ell. It does not prove generic small ranks either. No full-stabilizer acquisition assumed.

## 4. Exact nonlinear controls

(A) Sharp high-phase lower: let ell=2^h with h>=0, A_0=GF2^h an address, B_0 empty, U=GF2^ell. Define F(a0,t)=t_{index(a0)}, where addresses biject to the ell phase coordinates. Thus actual support consists of pairs (a0,u;v) with (u+v)_{index(a0)}=1. It has full translation stabilizer exactly simultaneous phase shifts: if a translation changes address, some indexed coordinate changes to a different one, and varying t independently disproves invariance; if address not changed, invariance for every address forces every phase-sum shift bit0. Conversely any simultaneous equal u/v phase shift preserves sum. Thus full W is diagonal phase graph, ell cross dimension, no nonzero local phase periods.

The trivial Fourier block is the nonzero column constant 2^{ell-1} over all addresses. Each unit character e_i has coefficient -2^{ell-1} at the unique address i and zero at others. All other characters vanish (one-bit function independent of other phase coordinates). Each of these ell+1 active blocks is a column of rank1, so exact semantic rank ell+1. This attains section 3's lower bound despite arbitrarily many simultaneous phase symmetries. It is a nonlinear actual Boolean support, not the affine case rank2^ell. Count formula also gives |S|=ell * 2^{2ell-1}, since each address fixes one XOR phase bit to1 among 2ell phase bits.

(B) Full cross stabilizer with exponential extra rank: take A_0,B_0 each GF2^h for h>=1 and F(a0,b0,t)=1[a0 dot b0=0] * 1[t=0]. The phase condition forces u=v, and translation preserving the support must have zero phase-sum shift; remaining local translations preserve dot-product-zero support only if both zero, since the derivative of the GF2 bilinear polynomial is a nonzero linear form unless both translation vectors zero. Thus W full diagonal phase, same cross dimension ell. For EVERY character chi the coefficient block equals the dot-product-zero membership matrix (only t=0 contributes), whose real rank exactly2^h as previously proved. Hence exact semantic real rank 2^{ell+h}. This is a strict nonlinear example with rich translation stabilizer and large cut rank; the subgroup alone cannot guarantee favorable rank.

All controls are abstract finite Boolean supports, no actual raw inventory or solver lower bound. This is a structural decomposition under a verified support translation subgroup, not a universal small-rank or period claim.
