# 487　逐层平衡横坐标分散门槛，给出深度递推的显式系数

2026-12-18 · [English proof](#english) · [原分层定理](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main) · [单层交换](486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#main)

<a id="main"></a>

## 1　每层可以改变方向、原点和门槛

平面点表有 $n$ 个标号。按 [368](368_planar_weak_nets_for_lacunary_abscissae_and_their_hierarchies.md#main) 在每个非叶节点任选非恒定仿射函数 $x$，把 $x=0$ 单列，其余按正负和 $|x|$ 的二进档分为孩子。叶子中的标号共线。允许重合。写 $L=\log R,\ a=\log 2$，设树深至多 $d$，$1\le d=o(L/\log L)$。令
$$
             c_0=0,\qquad
             c_j=\frac{c_{j-1}+\sqrt{c_{j-1}^2+4}}2 .
$$

**定理 1。** 平面一般凸集在此点表上有大小至多
$$
       \boxed{R\exp\left(c_d\sqrt{(\log 2)\log R}
                              +O(d\log\log R)\right)}             \tag{1}
$$
的弱 $1/R$ 网。前两项 $c_1=1$，$c_2=(1+\sqrt5)/2$，一般有 $c_d^2=2d-\tfrac12\log d+O(1)$。这些系数来自此处的递推，未断言是最优弱网系数。

特别地，互异正横坐标依次至少翻倍时可取 $d=1$。若每个横坐标为至多 $d$ 个互异整数次幂 $2^i$ 的和，也可用 (1)，每层从当前值中减去最高位。纵坐标任意。

<a id="proof"></a>

## 2　门槛的选取

由 $c_j-c_{j-1}=1/c_j$，
$$
          c_j^2-c_{j-1}^2=2-1/c_j^2,\qquad j\le c_j^2\le2j .
$$
先求和得 $c_j^2=2j+O(\log(2j))$，再用 $1/c_j^2=1/(2j)+O(\log(2j)/j^2)$ 求和即可得到所列渐近式。

取
$$
 L'=L+3\sqrt{dL}+30d\log L,\quad
 W=\sqrt{aL'},\quad
 w_j=W/c_j,\quad A_j=e^{w_j}(L')^{14}\qquad(1\le j\le d).
$$
对剩余 $j$ 层的节点使用 $w_j$。有 $L'\sim L$ 及 $8\le w_j\le L'$ 对充分大的 $R$ 一致成立。令
$$
                k_j=\left\lceil\frac{n}{R\prod_{l=j+1}^d 3A_l}
                       \right\rceil,\qquad 0\le j\le d.
$$
空积为一。由于 $\sum_{l=1}^d w_l=c_d W$，有
$$
   \log\left(3R\prod_{l=1}^d 3A_l\right)
        = L+c_d W+d\log(3(L')^{14})+\log 3\le L'.
$$
因此在每个节点可用同一外部参数 $e^{L'}$。

若某节点有 $N\ge k_j$ 个标号且未到叶子，在正负侧分别以 $K=\lceil k_j/3\rceil$ 项为门槛应用 486，不足 $K$ 项的侧略过。任一含至少 $k_j$ 个标号的凸集，在三侧之一至少含 $K$ 个。若已被当前网击中则完成。否则在零侧可全部交给一个孩子，在非零侧必有一档多于 $K/A_j$ 项。两种情形都有一个孩子含至少 $k_{j-1}$ 项。叶子沿直线按重数每 $k_j$ 项取一点。提前到达叶子也用当前门槛。

<a id="cost"></a>

## 3　求和时只付一次当前层的指数

同深度节点的标号互不相交。当前剩余 $j\ge1$ 层，486 给出的该层总成本至多
$$
   O\left(R\prod_{l=j+1}^d(3A_l)\cdot (L')^{16}\exp(aL'/w_j)\right).
$$
其指数中
$$
            \sum_{l=j+1}^d w_l+aL'/w_j=(c_d-c_j)W+c_jW=c_dW .
$$
最后叶子层也只有 $\sum w_l=c_dW$。因此总成本至多 $R\exp(c_dW+O(d\log L))$。由 $c_d=O(\sqrt d)$ 及 $L'-L=O(\sqrt{dL}+d\log L)$，将 $W$ 换成 $\sqrt{aL}$ 只需 $O(d\log L)$ 的指数余项。证毕。$\square$

固定 $W$，只比较这项逐层上界的主指数，若剩余 $j-1$ 层需 $c_{j-1}W$，本层选择 $w$ 后要控制 $\max(W^2/w,w+c_{j-1}W)$。两项相等恰好给出 $w=W/c_j$。这解释了前述系数。此优化没有消去对树深的假设。

[随附核验程序](../experiments/verify_sparse_direction_counts.py)以有理数区间复核 480 的混合差分，以整数核对 482 的数位交换，另查 483 的区间分组及 485 的相交对计数。它涵盖两群实际左右次序颠倒的情形。有限核验不替代证明。

<a id="english"></a>

## English proof

At each internal node of a partition tree choose a nonconstant affine coordinate, giving its zero set one child and grouping the rest by sign and dyadic bin of the absolute value. Every leaf is collinear. Let $L=\log R$, $a=\log 2$, and assume depth $1\le d=o(L/\log L)$. Put
$$
 c_0=0,\qquad c_j=(c_{j-1}+\sqrt{c_{j-1}^2+4})/2.
$$
There is a weak $1/R$ net for convex sets of size
$$
                R\exp\left(c_d\sqrt{(\log 2)\log R}
                                      +O(d\log\log R)\right).
$$
In particular the coefficient for positive abscissae with successive distinct values at least doubling is one. Sums of at most $d$ distinct powers of two also qualify, by subtracting the leading term after each split. The ordinates are unrestricted. These are coefficients of the upper bound.

Indeed $c_j-c_{j-1}=1/c_j$, so $c_j^2-c_{j-1}^2=2-1/c_j^2$ and $j\le c_j^2\le 2j$. Summing first gives $c_j^2=2j+O(\log(2j))$, then summing again with the resulting reciprocal estimate gives $c_d^2=2d-\frac12\log d+O(1)$. The first two coefficients are $1$ and $(1+\sqrt5)/2$.

Set $L'=L+3\sqrt{dL}+30d\log L$, $W=\sqrt{aL'}$, $w_j=W/c_j$ and $A_j=e^{w_j}(L')^{14}$. For $j$ remaining levels use
$$
               k_j=\left\lceil n\Big/\left(R\prod_{l=j+1}^d 3A_l\right)
                    \right\rceil.
$$
Uniformly $8\le w_j\le L'$ for sufficiently large $R$. Since $\sum w_j=c_dW$ and $L'\sim L$, we have $\log(3R\prod_{l=1}^d 3A_l)\le L'$. Thus the common external parameter $e^{L'}$ suffices in [486](486_the_leading_exponent_for_weak_nets_with_dispersed_abscissae.md#english).

At an internal node with $N\ge k_j$ labels apply 486 separately to the two nonzero sides with threshold $K=\lceil k_j/3\rceil$ and parameter $w_j$, skipping sides smaller than $K$. A convex set containing at least $k_j$ labels has at least $K$ on one of the three sides. If missed, either the zero side contains that many or a nonzero bin has more than $K/A_j$ labels. One child thus has at least $k_{j-1}$. At any leaf take every $k_j$-th label in linear order with multiplicity.

Labels at each depth are disjoint. A level with $j\ge1$ remaining steps costs at most
$$
 O\left(R\prod_{l=j+1}^d(3A_l)\,(L')^{16}\exp(aL'/w_j)\right).
$$
The main exponent is $\sum_{l=j+1}^d w_l+aL'/w_j=(c_d-c_j)W+c_jW=c_dW$. The final leaves have the same main exponent. Summing and replacing $W$ by $\sqrt{aL}$ changes the exponent by $O(d\log L)$. For fixed $W$ the choice $w=W/c_j$ balances $\max(W^2/w,w+c_{j-1}W)$ at this step. The optimization retains the depth condition. $\square$

[The accompanying checks](../experiments/verify_sparse_direction_counts.py) use rational enclosures for the mixed difference in 480 and integers for the digit exchanges in 482. They also check the grouping in 483 in both spatial orders and the conflict count in 485. These finite checks supplement the proofs.
