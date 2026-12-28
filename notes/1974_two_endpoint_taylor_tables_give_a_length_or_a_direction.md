# 1974　用两端的偏导量出一步的长度，或同时量出它的方向

2026-12-28 UTC · 手册第 47.6 节第 2 问 · [单点的偏导比较](1372_reading_a_hidden_coordinate_from_a_polynomial_and_its_first_derivatives.md#main) · [有限核验](../experiments/handbook_20261223/endpoint_steps_and_pure_derivatives.py) · [English proof](#english)

<a id="main"></a>

## 1　只用一个实多项式

给一个次数至多 $D\ge1$ 的实多项式 $P$ 和实平面两点 $a,b$，写
$$
                b-a=(u,v),\qquad uv\ne0 .
$$
令 $\operatorname{sgn}0=0$。假设 $P(a),P(b)$ 的符号不同。记
$$
       c_{ij}(z)=\partial_1^i\partial_2^j P(z)/(i!j!),
           \qquad z=a,b,\qquad i+j\le D.
$$
固定 $0<\epsilon<1/2$。

**定理。** 至少发生一种情形。

1. $|u|$ 或 $|v|$ 在 $C_{D,\epsilon}$ 倍内等于两份非零 $|c_{ij}|$ 的比。分子分母的总阶相差一，可取分母的多重指标由分子的多重指标在相应坐标上增加一。允许两处不同。
2. 存在 $1\le n\le D$ 及非零实数 $A$，使两端均有
$$
       \left| u^i v^{n-i} c_{i,n-i}(z)
                     -(-1)^i\binom ni A\right|\le\epsilon |A|
                  \quad (z=a,b,\ 0\le i\le n).                     \tag{1}
$$
特别地，只在 $a$ 处取一对相邻系数，或只在 $b$ 处取同一对，都可在因子 $(1+\epsilon)/(1-\epsilon)$ 内得到 $|u/v|$，读数为
$$
                     \left|\frac{n c_{0,n}(z)}{c_{1,n-1}(z)}\right|. \tag{2}
$$

这项结论允许两端的多项式值一处正好为零。它只用两张各自在本端展开的系数表，无须事先知道哪个方向上的偏导不会相消。

<a id="proof"></a>

## 2　从最高的有效阶向下一次

令 $A_\alpha(z)=u^{\alpha_1}v^{\alpha_2}c_{\alpha_1,\alpha_2}(z)$，$M_j$ 为两端所有 $j$ 阶 $A_\alpha$ 的模的最大值。符号不同给出
$$
                   M_0\le |P(b)-P(a)|
                        \le (D+1)^2\max_{j\ge1}M_j .
$$
取 $L$ 充分大，仅依赖 $D,\epsilon$。在 $1\le j\le D$ 上最大化 $L^jM_j$，得到 $n$。写 $T=M_n>0$。于是
$$
              M_{n-1}\le (D+1)^2 L T,\qquad
                       M_j\le L^{n-j}T\quad(j>n).                   \tag{3}
$$
对 $|\alpha|=n$，Taylor 公式给出
$$
                    |A_\alpha(b)-A_\alpha(a)|\le C_D T/L.          \tag{4}
$$
对 $|\alpha|=n-1$ 同样有
$$
 A_\alpha(b)-A_\alpha(a)
   =(\alpha_1+1)A_{\alpha+(1,0)}(a)
     +(\alpha_2+1)A_{\alpha+(0,1)}(a)+O_D(T/L).                   \tag{5}
$$
这些界只用二项式展开，$u,v$ 的大小已经全部约掉。

置 $b_i=A_{(i,n-i)}(a)$。若某个 $0\le i<n$ 使
$$
                   |(i+1)b_{i+1}+(n-i)b_i|>\delta T,             \tag{6}
$$
其中 $\delta>0$ 只依赖 $D,\epsilon$，则选足够大的 $L$，由 (5) 在某一端有 $|A_{(i,n-i-1)}|\ge\delta T/4$。而 $|b_{i+1}|,|b_i|$ 中至少一项不低于 $\delta T/(2D)$。由 (3) 两项也有固定倍上界。取相应未缩放系数的模之比，就得到第 1 项。

若 (6) 处处不成立，从 $b_0$ 递推有
$$
                 b_i=(-1)^i\binom ni b_0+O_D(\delta T).
$$
由 (4) 左式在某处至少为 $T/2$，此处指其模。先取 $\delta$ 充分小，再取 $L$ 充分大，得 $|b_0|\ge 2^{-D-2}T$。将两处误差都压到 $\epsilon 2^{-D-3}T$ 以内便可取 $A=b_0$。这证明 (1) 和 (2)。$\square$

<a id="sharp"></a>

## 3　为什么必须保留方向这一项

取 $P(X,Y)=Y-X^2$，两端
$$
              a=(1,1+\eta),\qquad b=(1+t,(1+t)^2-\eta),
                            \qquad \eta=t^4,\quad t\downarrow0 .
$$
非零系数的模或为 $\eta$ 或在 $[1,4]$。它们的任意两项之比都不能在固定倍数内量出 $t$ 或 $2t+t^2-2\eta$。一阶项的方向比却趋于真实的方向比。这个例子只排除从这两张表直接取比的加强，未限制使用更多资料的办法。

---

<a id="english"></a>

# Two endpoint Taylor tables give a step length or give its direction at both ends

## 1. Statement

Let $P$ be a real polynomial of degree at most $D\ge1$ in two variables, and let $b-a=(u,v)$ with $uv\ne0$. Assume $P(a)$ and $P(b)$ have different signs, with zero a separate sign. Write
$$
              c_{ij}(z)=\partial_1^i\partial_2^jP(z)/(i!j!)
                          \quad (z=a,b,\ i+j\le D).
$$
Fix $0<\epsilon<1/2$.

**Theorem.** At least one of the following holds.

1. One of $|u|,|v|$ is within a factor $C_{D,\epsilon}$ of the ratio of two nonzero absolute coefficients. The denominator index is the numerator index increased by one in the corresponding variable. The endpoints can differ.
2. There exist $1\le n\le D$ and $A\ne0$ such that
$$
       |u^i v^{n-i}c_{i,n-i}(z)-(-1)^i\binom ni A|\le\epsilon |A|
                  \quad (z=a,b,\ 0\le i\le n).
$$
In particular $|n c_{0,n}(z)/c_{1,n-1}(z)|$ estimates $|u/v|$ to a factor $(1+\epsilon)/(1-\epsilon)$ at either endpoint separately.

## 2. Comparing consecutive orders

Let $A_\alpha(z)=u^{\alpha_1}v^{\alpha_2}c_{\alpha_1,\alpha_2}(z)$ and let $M_j$ be the largest absolute scaled coefficient at order $j$ at either end. Different signs give $M_0\le |P(b)-P(a)|\le(D+1)^2\max_{j\ge1}M_j$. Maximize $L^jM_j$ over $1\le j\le D$, with $L$ large in terms of $D,\epsilon$, obtaining $n$ and $T=M_n>0$. Then $M_{n-1}\le (D+1)^2 L T$ and $M_j\le L^{n-j} T$ for $j>n$. Taylor expansion gives $A_\alpha(b)=A_\alpha(a)+O_D(T/L)$ at order $n$. At order $n-1$ it gives
$$
 A_\alpha(b)-A_\alpha(a)=(\alpha_1+1)A_{\alpha+(1,0)}(a)
                         +(\alpha_2+1)A_{\alpha+(0,1)}(a)+O_D(T/L).
$$
Write $b_i=A_{(i,n-i)}(a)$. If $|(i+1)b_{i+1}+(n-i)b_i|>\delta T$ for some $i<n$, the coefficient indexed by $(i,n-i-1)$ has scaled modulus at least $\delta T/4$ at one endpoint for large $L$. At least one of the two order $n$ terms has modulus at least $\delta T/(2D)$. Both have bounded multiples of $T$ as upper bounds. Dividing the unscaled moduli gives case 1.

Otherwise $b_i=(-1)^i\binom ni b_0+O_D(\delta T)$ by recursion. At least one $|b_i|$ is at least $T/2$ by the order $n$ comparison. Taking $\delta$ small and then $L$ large gives $|b_0|\ge2^{-D-2}T$. Making both errors at most $\epsilon 2^{-D-3}T$ proves case 2 with $A=b_0$. $\square$

## 3. Necessity of the direction alternative

Take $P(X,Y)=Y-X^2$, $a=(1,1+\eta)$ and $b=(1+t,(1+t)^2-\eta)$ with $\eta=t^4$, $t\downarrow0$. Each nonzero absolute coefficient is $\eta$ or lies in $[1,4]$. No ratio of two such numbers estimates $t$ or $2t+t^2-2\eta$ within a fixed factor. The first-order direction ratio converges to the actual ratio. This concerns the two Taylor tables alone.
