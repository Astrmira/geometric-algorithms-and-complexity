# 972　同一直线上的两次分离读取具有有界互信息

2026-12-23 · [实关联与两侧测度](968_parabolic_flag_boxes_force_atomic_conditional_motions.md#main) · [English proof](#english)

<a id="main"></a>

## 1　不预设面积密度

给有界实坐标中的关联概率测度 $\lambda$，点 $P=(x,y)$，直线 $L=(s,b)$，几乎处处 $y=sx+b$。记边缘律为 $\mu,\nu$，给定 $L$ 的点律为 $\mu_L$，给定 $P$ 的线律为 $\nu_P$。假定存在常数 $C\ge1$ 使一切可测矩形满足
$$
            \lambda(A\times B)\le C(\mu(A)\nu(B))^{2/3}.            \tag{1}
$$
所有对数取二进。对任一有界实向量，将各分量按 $2^{-j}$ 的半开网格记录，记为下标 $j$。写 $p_j=H(P_j),\,q_j=H(L_j)$。

**定理 1。** 设在给定 $L$ 后可联合取 $P^1,P^2$，两项各有条件律 $\mu_L$，联合律相对于 $\mu_L\otimes\mu_L$ 的密度至多 $D$，且 $|x^1-x^2|\ge h>0$ 几乎必然。设给定 $P$ 时对两条线也能这样做，分开的是斜率。则
$$
 \begin{aligned}
       |p_j-q_j|&=O(1),\\
        I(P^1_j;P^2_j)+ I(L^1_j;L^2_j)&=O(1).
 \end{aligned}                                                     \tag{2}
$$
常数只用 $C,D,h$ 和原坐标界。特别地，点对的联合律相对于 $\mu\otimes\mu$ 绝对连续，线对相对于 $\nu\otimes\nu$ 绝对连续。点对与线对可分别取，不要求来自同一份联合读取。任意具有上述条件的取法都适用。

<a id="posterior"></a>

## 2　条件概率能增大多少

先看任意有限可测点分划 $\mathcal P$。对一格 $A$，写 $a=\mu(A)>0$，$u(L)=\mu_L(A)$。置 $B_t=\{u\ge t\sqrt a\}$。由 (1)
$$
    t\sqrt a\,\nu(B_t)\le\lambda(A\times B_t)
                                  \le C(a\nu(B_t))^{2/3}.
$$
故 $\nu(B_t)\le C^3 a^{1/2} t^{-3}$。再代回 (1)，得
$$
        \Pr\{u(L)\ge t\sqrt a\mid P\in A\}\le C^3 t^{-2}.           \tag{3}
$$
对 $\log^+(u/\sqrt a)$ 积分，得
$$
         H(\mathcal P(P)\mid L)\ge
                  \tfrac12 H(\mathcal P(P))-O_C(1).                \tag{4}
$$
这里是给定实际直线，不是给定一个有限精度方向。误差与分划大小无关。线侧也有同式。

<a id="pair"></a>

## 3　给定两点就能读回直线

设 $Z=(P^1_j,P^2_j)$。给定 $Z$，直线 $L_j$ 至多有常数种可能。确实当网格够细时，求斜率和截距的公式在 $|x^1-x^2|\ge h$ 上的误差至多 $O_h(2^{-j})$，粗网格直接用原坐标界。因此 $H(L_j\mid Z)=O(1)$。给定实际直线 $L$，点对的条件互信息至多 $\log D$，因为每对格子的条件概率至多是两条件概率之积的 $D$ 倍。于是
$$
 \begin{aligned}
 H(Z)&\ge H(L_j)+H(Z\mid L_j)-O(1)\\
     &\ge q_j+H(Z\mid L)-O(1)\\
     &\ge q_j+2 H(P_j\mid L)-O(1)
      \ \ge\ q_j+p_j-O(1).
 \end{aligned}
$$
所以 $0\le I(P^1_j;P^2_j)\le p_j-q_j+O(1)$。两条斜率分开的线确定交点，相同论证给出 $0\le I(L^1_j;L^2_j)\le q_j-p_j+O(1)$。相加即得 (2)。

最后只说明绝对连续性，免去对连续熵的约定。对任意一批同级对格的并，若其联合概率为 $a$、独立概率为 $b$，则由二类合并的对数和不等式
$$
          a\log(1/b)-1\le I(P^1_j;P^2_j).
$$
故独立概率很小时联合概率一致很小。若独立概率为零的 Borel 集有正联合质量，取其中一块有正质量的紧集，再取包含它而独立概率任意小的开集。充分细时碰到紧集的全部对格都在该开集内，矛盾。线侧同理。$\square$

<a id="trim"></a>

## 4　无原子就可以先取正质量部分

**引理 2。** 若 (1) 成立且 $x,s$ 在边缘律下均无原子，则能把 $\lambda$ 限制到两侧的可测子集再归一化，使 (1) 仍以有限常数成立，且对某个 $h>0$，几乎每条线的条件点律在任何长 $h$ 的横区间上质量都小于 $1/6$，点端的条件斜率律也有相同性质。两侧条件律仍无原子。

**证明。** 原条件 $x\mid L$ 无原子。否则可用可数个原子选择函数之一得到 $x=g(L)$ 在正质量边上成立。对 $x$ 作每格质量至多 $\eta$ 的分划，(1) 及柯西使相等边的质量至多 $C\eta^{1/6}$，矛盾。原子选择见 968 第 3 节末。$s\mid P$ 同理。

取 $h$ 充分小，先去掉条件律在某个长 $2h$ 的开区间内质量超过 $1/40$ 的端点，两侧被删端点的原边缘质量和小于 $1/8$。可只试有理起点的开区间，因无原子和有界性可用支配收敛。再交替去掉仍有的条件邻居质量小于原来 $1/4$ 的顶点集，取可数次后的交。新增删除对每端只损失至多 $1/4$ 的原边质量，按被删端点的原边缘质量积分即可。保有正质量。极限中几乎每个保留端点的邻居原条件质量至少 $1/4$，由测度从上连续。重新归一化后在长 $h$ 的闭区间上质量至多 $1/10$。新边缘律在保留处支配旧边缘律的 $1/4$，故 (1) 改一个常数仍成立。$\square$

在引理所得表中，沿一条线按条件 $x$ 分成六个等概率区间。均匀取起始编号 $k$，独立在 $k,k+2,k+4$ 三块内按条件分布各取一点，下标模六。任意两点之间有至少一整块，故横距大于 $h$。每个单边缘正确，任意两项的条件联合密度比至多六，三项至多三十六。线侧可用相对于某一给定线的编号加三的区间选另一条线。分位数可测，零质量分界不影响选择。

<a id="english"></a>

## English proof

Let a bounded real incidence law satisfy (1) with respect to its marginals. Given a line, draw two points with the correct individual conditional laws, uniformly bounded joint density relative to their conditional product, and fixed positive abscissa separation. Suppose the dual choice is possible as well. Both resulting pairs are absolutely continuous relative to the corresponding products, with bounded mutual information at every dyadic mesh.

For a point cell of mass $a$, consider lines giving it conditional probability at least $t\sqrt a$. Their mass is at most $C^3\sqrt a/t^3$ by (1). Substitution gives (3) under conditioning on the cell. Integrating the positive logarithmic excess gives (4) for any finite point partition, even conditioning on the exact line. A separated point pair at mesh $2^{-j}$ determines the line at the same mesh up to bounded ambiguity. Its conditional mutual information given the exact line is at most $\log D$. The chain rule now gives joint entropy at least $q_j+p_j-O(1)$. The reverse argument with the two slopes gives (2). Merging any union of mesh boxes against its complement shows uniform absolute continuity on such unions and hence on Borel sets by regularity.

If $x,s$ have nonatomic marginals, then the conditional laws $x\mid L$ and $s\mid P$ are nonatomic. A conditional atom would equate an atomless observable with one determined on the other side, contrary to (1) summed over a fine partition of that observable. Discard a small mass of endpoints whose conditional law has mass above $1/40$ in an interval of length $2h$. Repeatedly discard endpoints retaining less than a quarter of their initial conditional mass. At most a further quarter of the total mass per side is lost. On the remainder the bound (1) persists and all intervals of length $h$ have conditional mass at most $1/10$. The rotating six-quantile choice above gives separated pairs and even triples.
