# 1571　按斜率平均后，短格子上的横截权可以更换

2026-12-25 UTC · 手册第 2 问 · [取整超平面](1519_lifting_strip_witnesses_to_rounded_hyperplanes_and_counting_errors.md#main) · [English proof](#english)

<a id="main"></a>
## 1　换权的代价

取整数 $a\in\mathbb Z^s,b\in\mathbb Z$ 上任意有限支撑函数 $F$。对每个 $x\in\{0,\ldots,M-1\}^s$ 和 $y\in\mathbb Z$，沿 $b+a\cdot x/M=y$ 取横向长 $\ell$ 的局部平均。横截方向的权可以随局部横坐标光滑变化。

**引理。** 若两套横截权都是一致光滑、紧支撑的，且每处积分相等，那么两种平均之差在全部中心、全部高度上的平方和，再对 $x$ 取均值，至多为
$$
                     C\,\ell^{-1}\sum_{a,b}|F(a,b)|^2,
                     \qquad 1\le\ell\le M .
$$
权的变化尺度是 $\ell$，下文只要求沿一个横坐标有一次导数。对支撑在边长 $O(M)$ 的盒内的指示函数，平均绝对误差为 $O(\ell^{-1/2})$。

## 2　为什么需要整数斜率下的估计

保留任意一些行和列，仍想在剩余表内安放一个指定的有限实带图样。一侧用长 $L$ 的盒，另一侧用长 $N$ 的盒，$LN$ 与 $M$ 同阶。对于固定的实际列，我们希望只给真关联计费，取平均时却需要随盒中心移动斜率并平移高度。这里的估计允许在固定积分的前提下完成这两种改动。斜率的离散性会带来非零整数频率，它们也需要计入。

<a id="english"></a>
# Changing the transverse weight in short lattice averages

**Abstract.** We compare two smooth weights along the transverse coordinate of a short lattice average. Equal integrals suffice for a squared error bound of order the reciprocal side length after averaging over the discrete slopes. The estimate is uniform for functions on arbitrary subsets of the lattice.

## 1. A comparison lemma

Fix $s\ge1$. Let $1\le\ell\le M$ be integers and $d\in\mathbb Z^s$ a translation. Write $H=d+[\ell]_0^s$, where $[m]_0=\{0,\ldots,m-1\}$. For $v\in[0,1]^s$ let $K(v,t)$ have uniform compact support in $t$ and be smooth in $t$ and continuously differentiable in $v_1$, with the mixed derivatives bounded. Suppose
$$
                          \int_{\mathbb R}K(v,t)\,dt=0
                          \quad\text{for all }v .
$$
Only finitely many derivative bounds will be used. For a finitely supported function $F$ on $\mathbb Z^s\times\mathbb Z$ define
$$
 \begin{split}
 T_x F(z,y)={1\over\ell^s}\sum_{h\in H}\sum_b F(z+h,b)
 K\left({h-d\over\ell},\,b+{(z+h)\cdot x\over M}-y\right).
 \end{split}                                                       \tag{1}
$$

**Lemma 1.** For $x\in[M]_0^s$ one has
$$
       {1\over M^s}\sum_x\sum_{z,y}|T_xF(z,y)|^2
             \le {C\over\ell}\sum_{a,b}|F(a,b)|^2.                 \tag{2}
$$
Here $C$ depends only on $s$, the support bound and the indicated smoothness bounds. The translation $d$ is unrestricted.

For $|F|\le1$ supported on $[M]_0^s\times[-C_0 M,C_0 M]$, Cauchy–Schwarz gives
$$
            \sum_{x,z,y}|T_xF(z,y)|\le C' M^{2s+1}\ell^{-1/2}.      \tag{3}
$$
Indeed $z$ varies in a translated box of side at most $2M$, and $|y|=O(M)$.

## 2. The lattice frequencies

Put $e(u)=\exp(2\pi\mathrm i u)$ and use the real Fourier transform with kernel $e(-\omega t)$. Write
$$
     W_h(\omega)=\widehat K((h-d)/\ell,\omega),\qquad
     B(\omega)=\min(1,|\omega|)(1+|\omega|)^{-4}.
$$
On each line of $H$ parallel to the first coordinate, the supremum of $|W_h|$ plus the total variation of $W_h$ is at most $C B(\omega)$. At low frequency subtract one from the Fourier kernel using the zero integrals for $K$ and $\partial_{v_1}K$. At high frequency integrate four times by parts. The derivative in $v_1$ controls the sum of differences along the line.

For $\theta\in[-1/2,1/2]$ take the Fourier series in $y$ with kernel $e(\theta y)$. The identity
$$
 \sum_{y\in\mathbb Z} K(v,u-y)e(\theta y)
 =\sum_{k\in\mathbb Z} \widehat K(v,k+\theta)e((k+\theta)u)
$$
follows by taking the Fourier series of the periodization of $K(v,t)e(-\theta t)$. Thus, with $G_\theta(a)=\sum_b F(a,b)e(\theta b)$, the contribution of $\omega=k+\theta$ is
$$
 e(\omega z\cdot x/M)\,
 {1\over\ell^s}\sum_{h\in H}W_h(\omega)e(\omega h\cdot x/M)G_\theta(z+h).
$$
For its squared norm in $z$ discard the first factor of modulus one. The remaining convolution has multiplier
$$
             P_\omega(\xi+\omega x/M),\qquad
 P_\omega(t)={1\over\ell^s}\sum_{h\in H} W_h(\omega)e(t\cdot h).
$$
Here $\xi$ is the torus frequency for $z$, with forward kernel $e(-\xi\cdot z)$. Summation by parts along the first coordinate gives
$$
 |P_\omega(t)|\le C B(\omega)\min\{1,(\ell\|t_1\|)^{-1}\},           \tag{4}
$$
where $\|u\|$ is distance to the nearest integer and the minimum at an integer is one.

## 3. Averaging the multiplier

For $\omega\ne0$, any real $u$ and $0<r\le1$, the number of $j\in[M]_0$ with $\|u+\omega j/M\|\le r$ is at most
$$
                   C(1+|\omega|)(1+rM/|\omega|).
$$
The progression passes within distance one of $O(1+|\omega|)$ integers. Near each such integer the spacing is $|\omega|/M$. Start at $r=1/\ell$ and sum over doubling radii with weights decreasing by a factor four. By (4),
$$
 {1\over M^s}\sum_x|P_\omega(\xi+\omega x/M)|^2
 \le C B(\omega)^2(1+|\omega|)
              \left({1\over M}+{1\over\ell|\omega|}\right)
 \le {C\over\ell}(1+|\omega|)^{-6}.                                \tag{5}
$$
The zero frequency vanishes. Plancherel in $z$ now bounds the norm of the $k$-th contribution, with normalized counting measure in $x$, by
$$
            C\ell^{-1/2}(1+|k+\theta|)^{-3}\|G_\theta\|_2.
$$
Sum these norms over $k$ and integrate the squared result in $\theta$. Plancherel in the last variable gives (2). $\square$

In particular $K$ may be the difference of any two smooth probability densities in the last variable. Their locations may differ by a bounded affine function of $v$ with bounded coefficients. Formula (5) includes the nonzero integer translates of the vertical frequency, which matter when the transverse interval is shorter than one.
