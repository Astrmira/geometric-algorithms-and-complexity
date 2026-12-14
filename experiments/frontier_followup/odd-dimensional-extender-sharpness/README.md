# Two extenders are attainable in every odd dimension

The [odd-dimensional extender theorem](../odd-dimensional-exact-trace-extenders/README.md) gives at most two complete extenders. Here is a rational construction attaining two in every dimension \(d=2k+1\ge3\). Moreover **every nonempty proper subset of the core is itself an exact ball trace** excluding both extenders.

Set \(n=d+1=2k+2\) and work in the affine Euclidean hyperplane \(H=\{z\in\mathbb R^n:\sum_i z_i=1\}\), which is isometric to \(\mathbb R^d\). Take the core \(B=\{e_1,\dots,e_n\}\), and points
\[
x=(1/n,\ldots,1/n),\qquad y=(n,-1,\ldots,-1).
\]
All sites lie in \(H\) and are distinct. For any real list \(a_i\) use the ball score
\[
f_a(z)=1+\sum_i a_i z_i-\|z\|^2 .
\]
Then \(f_a(e_i)=a_i\), \(f_a(x)=1+(\sum_i a_i-1)/n\), and \(f_a(y)=2-n^2-n+n a_1-\sum_{i>1}a_i\). Every score with at least one positive site describes a nonempty bounded open ball in \(H\), by completing the square. The required signs below are all strict.

* **An exact trace \(A+x\).** For any subset \(A\subset B\) of size \(n/2\), set \(a_i=+1\) on \(A\) and \(-1\) off it. The list sums to zero. The score at \(x\) is \(1-1/n>0\); at \(y\) it is at most \(3-n^2<0\). Thus \(x\) is complete.
* **An exact trace \(A+y\).** With the same balanced list, choose an index \(j\ne1\) outside \(A\); there is one since \(n/2\ge2\). Change only \(a_j\) from \(-1\) to \(-M\), with \(M=n^2+2n+1\). The score at \(x\) becomes \(1-M/n<0\). The score at \(y\) increases by \(M-1\), so it is at least \(1\). Thus \(y\) is complete.
* **An exact trace \(A\) within the core.** For any nonempty proper \(A\), start with the signs \(+1\) on \(A\), \(-1\) elsewhere and assign \(-2n\) to one excluded index. Then \(\sum_i a_i\le -n-1\) and \(f_a(x)\le -2/n\). Also \(n a_1-\sum_{i>1}a_i\le 4n-2\): if the changed index is 1 this only decreases the expression, otherwise use \(a_1\le1\) and the \(n-2\) other terms of absolute value 1. Hence \(f_a(y)\le3n-n^2<0\).

The upper theorem and this family give the exact maximum of two complete extenders, even with all proper core subsets exact. The strict sign inequalities persist under small perturbations for each fixed dimension. The construction does not address the threshold-three strong-net parameter on arbitrary sixteen-site configurations.

Run python -B check.py to enumerate the asserted signs in several dimensions using integer arithmetic. This finite replay is supplementary to the symbolic inequalities.
