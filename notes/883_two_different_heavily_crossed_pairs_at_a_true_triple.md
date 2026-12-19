# 883　真三重交旁有两对不同的重交线时，计数接近按横穿数反比下降

2026-12-19 · [English proof](#english) · [带内横穿](879_localizing_filled_direct_walls_after_two_colour_sampling.md#main) · [到原边的路径](881_a_vertex_star_and_the_number_of_distinct_plates_on_an_escape_path.md#main) · [只看位置的必要性](879_localizing_filled_direct_walls_after_two_colour_sampling.md#pairs)

<a id="main"></a>

## 1　允许越过一批中间三重交

固定 879 的 $L,R$，真面三重交数记为 $m_R$。在每一条真实相交段上只列两类记号。

1. 与第三张 $R$ 面相遇的点，称为结点。
2. 879 的带内横穿，按实际观察原边计一次。与结点不重合。

从一个结点 $y$ 沿一对定义面的交线向某一头走，到第 $s$ 个**其他**结点或交段尽头为止，取所经横穿的个数。沿这条线往两头所得两数取大，记为这一对在 $y$ 处的数。$s\ge1$ 为整数。原交段的端点只沿向内的一头读，仍在遇第 $s$ 个结点时停。

**定理 1。** 令 $J_{t,s}$ 为有至少两个**不同定义对**的数均达到 $t$ 的结点数。另记 $D_{t,s}$ 为读数达到 $t$ 的原交段端点数。对任意整数 $t,s\ge1$ 有
$$
   \boxed{\displaystyle
   \mathbb E[J_{t,s}+D_{t,s}\mid L,R]\le
       C_{\theta_0}\left(\frac{s u^2\mathcal A(2+t+s)}t+
                          \frac{m_R}{(2+t+s)^2}\right).}          \tag{1}
$$
特别在 $s=1$ 时，只看三重交分段后紧邻的射线即可。同一对在两头各很大仍只算一个方向族，不能用它充当第二对。

<a id="proof"></a>

## 2　沿交线搬运两张面

**证明。** 用深度 $k$，先不指定大小。把要数的每一端点给一条合格读段，每个要数的结点给两条，分属不同定义对。每对的一点至多在 $2s+2$ 条读段上，因每一头只有最近的 $s$ 个结点和至多一个原端能读到它。读段全无近横穿时，按 879 只损失至多 $(2s+2)E_k/t$ 个对象。

每条余下的读段选一个近横穿 $x$，沿交线走回读段起点 $y$。若未能在同一开室内到达，就付给第一次离开处的活跃对区间端。每对的室内区间合计按 540 有 $O((1+k)\sum_C s_C^2)$ 条，故再损失 $O(s B_k)$ 个对象。到达原端的两张面已经在同一室活跃，每对最多给两个原端，合计 $O(B_k)$。

剩余结点的两条读段都到达 $y$ 所在的开室，故三张面全在该室活跃。选其中任一条，从 $y$ 走到 $x$，再沿同列竖段走到观察原边。第一段除三张定义面外至多遇 $s-1$ 张其他真面，第二段的开部不遇 $A$。本边所属的面与竖线只在原边处相遇。若中途离开室，可以提前停。因此这些结点都在 881 的 $Y_{s-1}$ 中。**用的是整个存在事件的计数**，没有在给定某条被选中的路后再假设其定义面颜色独立。

合计的条件期望至多
$$
      C_{\theta_0}\left(
        s u^2\mathcal A(c^k)/t+s B_k+
                         m_R^{1-\eta}(s^3 B_k)^\eta\right).       \tag{2}
$$
取 $H=2+t+s$，$k=\lceil(8+4/\eta)\log_2 H\rceil$。有
$s^3 B_k\le C u^2 H^{-4/\eta}$。末项按加权算术几何平均不等式至多 $C(m_R+u^2)H^{-4}$，而 $\mathcal A(c^k)=O(\mathcal A(H))$。得到 (1)。$\square$

<a id="score"></a>

## 3　一个同时检验任意窗口的分值

在每个结点上令 $w_s$ 为三对读数的第二大值，在每个原端上令 $w_s$ 为唯一读数。固定 $\lambda>0$，置
$$
                     W(y)=\sup_{s\ge1}\frac{w_s(y)}{s^{1+\lambda}} .
$$
对任意 $0\le\delta<1$，有
$$
                 \mathbb E\left[\sum_y(1+W(y))^\delta\ \middle|\ L,R\right]
                           =O_{\theta_0,\lambda,\delta}(u^2+m_R). \tag{3}
$$
事实上若 $W(y)\ge x\ge1$，某个 $s$ 取到最大值，向上取整为 $S=2^j<2s$，有 $w_S(y)\ge x(S/2)^{1+\lambda}$。代入 (1)，$t$ 向上取整。用 $\mathcal A(z)=O(1+\log(2+z))$，对 $j\ge0$ 求和，所得尾界为
$$
           O_{\theta_0,\lambda}\big(u^2(1+\log(2+x))/x +m_R/x^2\big).
$$
再对 $x$ 作二进求和即得。原端和结点总数为 $O(u^2+m_R)$。在 618 取外期望，(3) 为 $O(r^2+m(r/n)^3)$。

(3) 不需要事前固定窗口。它留下了单一重定义对上的混合切断，以及并非从真实结点或原端发出的人工停止。

<a id="english"></a>

## English proof

Condition on $L,R$ as in 879. Mark each real pair segment by the true triple points of $R$ and the filled direct crossings of 879. For each defining pair of a triple point $y$ count crossings in either direction from $y$ up to the $s$-th other triple point or the segment end, whichever comes first. Use the larger of the two counts. At a physical segment end use its single inward direction. Write $J_{t,s}$ for the number of triples with at least two **different pairs** reaching $t$, and $D_{t,s}$ for the number of physical ends reaching $t$. Then
$$
    \mathbb E[J_{t,s}+D_{t,s}\mid L,R]\le
       C_{\theta_0}\left(su^2\mathcal A(2+t+s)/t+m_R/(2+t+s)^2\right).
$$

Choose one qualifying interval per end and two from distinct pairs per qualifying triple. A position on a pair belongs to at most $2s+2$ of its intervals, by counting the possible starts in either direction. Intervals without a near crossing lose at most $(2s+2)E_k/t$ objects. From a chosen near crossing $x$ on each remaining interval walk back to its start $y$. Every failure to reach the start in the same leaf uses a first endpoint on a line of a pair active there. All such endpoints cost $O((1+k)\sum_C s_C^2)$ by 540, so we lose $O(sB_k)$ more objects. Physical ends reached inside a leaf cost at most two per active pair.

At a remaining triple both walks reach the same open leaf, making all three labels active. From $y$ go to one chosen $x$, then vertically to the observing edge. The first part meets at most $s-1$ other labels, and the open vertical interval meets no member of $A$. The owner of the observing edge meets its vertical line only at the target. Stop earlier upon leaving the leaf. Thus the triple belongs to the existential set $Y_{s-1}$ of 881. There is no conditioning on the particular path chosen. The conditional expected total is bounded by
$$
       C_{\theta_0}\left(su^2\mathcal A(c^k)/t+sB_k+
                                  m_R^{1-\eta}(s^3B_k)^\eta\right).
$$
Take $H=2+t+s$ and $k=\lceil(8+4/\eta)\log_2 H\rceil$. Then $s^3B_k\le C u^2H^{-4/\eta}$, and the last term costs $O((m_R+u^2)H^{-4})$. The fixed-power comparison for $\mathcal A$ gives the result.

Let $w_s$ be the second largest pair count at a triple, or the single count at an end. For fixed $\lambda>0$ set $W(y)=\sup_{s\ge1}w_s(y)/s^{1+\lambda}$. If $W\ge x\ge1$, round a maximizing $s$ up to $S=2^j<2s$. Then $w_S\ge x(S/2)^{1+\lambda}$. Apply the bound at the ceiling of this threshold and sum over $j\ge0$, using $\mathcal A(z)=O(1+\log(2+z))$. The expected tail is $O_{\theta_0,\lambda}(u^2(1+\log(2+x))/x+m_R/x^2)$. Summing over dyadic $x$ gives conditional expected sum of $(1+W(y))^\delta$ bounded by $O_{\theta_0,\lambda,\delta}(u^2+m_R)$ for every $0\le\delta<1$. Under 618 the expectation is $O(r^2+m(r/n)^3)$. A single heavily crossed pair through a triple or an artificial interior stop is outside this two-pair count.
