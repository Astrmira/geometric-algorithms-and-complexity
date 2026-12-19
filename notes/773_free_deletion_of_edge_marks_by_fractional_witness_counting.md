# 773　给同名证据平分权重，删去纯标记不计费

2026-12-19 · [English proof](#english) · [三态](770_deletion_certificates_for_posts_with_unknown_sources.md#main) · [恢复内墙](772_selective_direct_walls_inside_a_merged_band.md#main) · [保留整列](633_preserving_a_long_column_and_charging_both_extended_blue_ends.md#keep)

<a id="main"></a>

## 1　为什么要免掉一类删除

按 772 恢复内墙时有一个细节。保住一只子带的两条侧墙，还不能保证这只子带出现在小表中。删去纯标记后，原先付不起的截点可能付得起，于是两条墙之间新开了切口。若子带有许多端线，要给每一条端线找到原来另一岸的位置，这些切口不能按整带只计一次。

下面修改 770 的一般引理。固定 $A$，设 $T$ 的真集、纯标记集分别为 $B,G$，$S=B\cup G$。给定 $S$，各项独立上色，成为真的概率 $\beta_i\ge\beta>0$。仍用 $0<g<1$ 及 770 的名单 $\mathcal B$，证据下端 $P$ 的支撑大小至多 $a$，允许按名字要求 $P$ 保留必要状态。定义
$$
  h_v^0(T)=\min\left\{
      \#\{i\in B:U_i<1\}:
      P\le U\le T,\quad
      v\in\mathcal B(V)\ \text{对所有 }P\le V\le U
                 \right\}.                                        \tag{1}
$$
下端始终受上述限制。空最小值为无穷。也就是**删纯标记免费，减一张真面仍计一份**。

**定理 1。** 令 $\mathbf 1_B$ 为只有这些真面、没有纯标记的表。给定此表，独立把每张真面改为 $0,g,1$ 中的一种，各概率至少 $\delta>0$，得 $T'$。 则对整数 $j\ge0$，
$$
       \boxed{\displaystyle
       \mathbb E\#\{v:h_v^0(T)\le j\}
           \le \beta^{-a}\delta^{-2a-j}\mathbb E|\mathcal B(T')| .} \tag{2}
$$
还同时有以下三条。

1. 放回 $J$ 成真后，费用至多增加 $|J|$。若严格降低，新表任一最优下端的支撑都用到了 $J$。
2. 任意减表，只要保留一份最优下端的支撑及其原状态，费用就不增加。
3. 只删纯标记时，每个名字的费用都不降，即使一份下端都没有保。

第二、三条合用，给出所需记录保持原值、其他记录不能新生效的性质。

<a id="divide"></a>

## 2　所有可能的下端只用一份质量

固定 $S,v,j$。对 $X\subseteq S$ 列一族下端 $\mathcal W_X$。对支撑 $D\subseteq S$ 的合法 $P$，令
$$
       U_i=P_i\ (i\in D),\qquad
       U_i={\bf1}_{i\in X\setminus E}\ (i\notin D).
$$
只要存在 $E\subseteq X\setminus D,\ |E|\le j$，使整个 $[P,U]$ 都有名字 $v$，就把 $P$ 列入。不限制 $D$ 中哪些项在 $X$ 内。一个下端只列一次，记 $d(X)=|\mathcal W_X|$。

若 $h_v^0(T)\le j$，则 $d(B)>0$。确实在证据支撑内把上端压到下端，支撑外只保留没有被改动的真面。原区间缩小。这个名单有两条重要性质，
$$
    X\subseteq Y\ \Longrightarrow\ \mathcal W_Y\subseteq\mathcal W_X,
    \qquad P\in\mathcal W_X\ \Longrightarrow\
                    P\in\mathcal W_{X\cup D}.                     \tag{3}
$$
前一条把 $E$ 与小集合取交即可。后一条因支撑内的上端与 $X$ 无关。

设 $\mu$ 为给定 $S$ 后真集的分布。把每个 $d(X)>0$ 的 $X$ 的质量平均分成 $d(X)$ 份。按 $P$ 把一份送往 $Y=X\cup D$。由 (3)，能送到 $Y$ 的下端必在 $\mathcal W_Y$，且每份质量至多 $\mu(X)/d(Y)$。固定一个能送到的 $P$，必有 $D\subseteq Y$，故
$$
        \sum_{X:\,X\cup D=Y}\mu(X)
              =\mu(Y)\prod_{i\in D}\beta_i^{-1}
              \le \beta^{-a}\mu(Y).
$$
零概率的颜色也符合等式。相加时分母 $d(Y)$ 消掉全部来源数。每个实收质量的 $Y$ 都有一个支撑已包含在 $Y$ 内的 $P$。这份证据在纯真表 $\mathbf 1_Y$ 中至多改动 $a+j$ 项就可取得上端。故以 770 的原费用 $h_v$ 计，
$$
     \Pr(h_v^0(T)\le j\mid S)
          \le\beta^{-a}\Pr(h_v(\mathbf 1_B)\le j+a\mid S).
$$
再用 770 式 (2)，即得 (2)。这里没有对每种来源分别作并集界。

<a id="mono"></a>

## 3　检查放回与减少

旧证据在放回后仍可用，每一项新增真面至多多付一。反过来，若放回后的一份最优下端没有用到 $J$，把上端和旧表取逐项最小。未放回的项原费用不变，放回的项原来不是真面，无须支付。故费用不会严格降低。

一般减少时保留下端，把上端和小表取逐项最小。所有仍是真的项至多付原来的费用。若只删纯标记，任何小表证据在大表中也可直接使用，真集没变，故大表费用至多等于小表的。这就证明三条性质。$\square$

<a id="walls"></a>

## 4　用于恢复内墙

在 771、772 中一律可改用 (1)。770 第 3 节的几种表及其固定次数的独立抽薄，给定入样集都有统一正的真色概率。式 (2) 的末表只从真集中再独立上色，也满足 770 末段所用的期望条件。可取 $\delta=1/3$，余量参数仍选 $0<\lambda<1/4$。于是 770 式 (3)、772 的定理及其小表长度估计完全保持。为用 765、769，在新表上只须列出所选的**一个**最优下端。

特别地，固定真面及所有余量，只减少 $G$。竖列秩不变，固定直接带由本边和 $A$ 给出。凡小表可用的名字在大表也可用，位置、高度和方向均相同。若保住某只 620 原带，在它内部**不可能新增恢复墙**。若还保留两端墙各一份生效见证的下端，或原来就是带的外侧，则中间的整只子带不变。此结论只在原带已被保住时使用。整只原带的保留用 617 第 5 节，不必把串内各条墙的支撑都保留。

<a id="english"></a>

## English proof

### 1. Deleting ghosts at zero cost

In 772, retaining the two walls of a subband does not yet ensure that they stay adjacent. Deleting ghosts could make other posts affordable and open new cuts between them. A single band may have many terminals for which one needs the position of the far side.

Fix $A$. Write $B,G$ for the true and ghost sets of $T$ and $S=B\cup G$. Given $S$, colors are independent with true probabilities $\beta_i\ge\beta>0$. Use $0<g<1$ and the list $\mathcal B$ of 770. Admissible lower certificates $P$ have support size at most $a$ and can be required to keep specified states for each name. Define
$$
  h_v^0(T)=\min\left\{
      \#\{i\in B:U_i<1\}:
      P\le U\le T,\quad
      v\in\mathcal B(V)\ \text{for all }P\le V\le U
                 \right\}.                                        \tag{1}
$$
Minimize over admissible lower certificates and take an empty minimum to be infinite. Only decreases of true labels cost a unit.

**Theorem 1.** Let $\mathbf 1_B$ contain the true set alone. Given this table, independently recolor its ones to $0,g,1$ with each probability at least $\delta>0$, giving $T'$. For every integer $j\ge0$,
$$
       \mathbb E\#\{v:h_v^0(T)\le j\}
           \le \beta^{-a}\delta^{-2a-j}\mathbb E|\mathcal B(T')|.  \tag{2}
$$
The following three properties hold together.

1. Restoring $J$ to true increases cost by at most $|J|$. If cost drops strictly, every new optimal lower certificate uses a member of $J$.
2. Under any decrease retaining the old states on the support of one optimal lower certificate, cost cannot increase.
3. When deleting only ghosts, no cost can drop, even without retaining a certificate.

Thus under ghost deletion one can preserve desired records at their old costs while preventing any new activation.

### 2. A single unit of mass for all lower certificates

Fix $S,v,j$. For $X\subseteq S$ build a family $\mathcal W_X$. For an admissible $P$ supported on $D\subseteq S$ set
$$
       U_i=P_i\ (i\in D),\qquad
       U_i={\bf1}_{i\in X\setminus E}\ (i\notin D).
$$
Include $P$ if some $E\subseteq X\setminus D$ of size at most $j$ makes $v$ present throughout $[P,U]$. There is no restriction on which members of $D$ are in $X$. Count each $P$ once and put $d(X)=|\mathcal W_X|$.

If $h_v^0(T)\le j$ then $d(B)>0$. Lower the upper certificate to the lower one on its support, keeping only unmodified true labels outside. This shrinks the interval. Two properties are essential,
$$
    X\subseteq Y\ \Longrightarrow\ \mathcal W_Y\subseteq\mathcal W_X,
    \qquad P\in\mathcal W_X\ \Longrightarrow\
                    P\in\mathcal W_{X\cup D}.                     \tag{3}
$$
For the first intersect $E$ with the smaller set. For the second the upper endpoint on the support is independent of $X$.

Write $\mu$ for the conditional law of the true set given $S$. Split the mass of each $X$ with $d(X)>0$ equally among its $d(X)$ certificates. Send the share for $P$ to $Y=X\cup D$. By (3) every incoming certificate belongs to $\mathcal W_Y$ and its share is at most $\mu(X)/d(Y)$. A fixed incoming $P$ has $D\subseteq Y$, giving
$$
        \sum_{X:\,X\cup D=Y}\mu(X)
              =\mu(Y)\prod_{i\in D}\beta_i^{-1}
              \le \beta^{-a}\mu(Y).
$$
This also holds when some colors have zero probability. Summation cancels the multiplicity against $d(Y)$. Each recipient of positive mass has a certificate $P$ supported inside $Y$. Its upper endpoint differs from $\mathbf 1_Y$ at at most $a+j$ positions. With the original cost of 770,
$$
     \Pr(h_v^0(T)\le j\mid S)
          \le\beta^{-a}\Pr(h_v(\mathbf 1_B)\le j+a\mid S).
$$
Apply 770 (2) to finish (2).

### 3. Insertions and deletions

An old certificate still works after restoration, at an extra cost of at most one per new true label. Conversely, if a new optimal lower certificate avoids $J$, take the coordinatewise minimum of the upper endpoint and the old table. Outside $J$ the costs stay unchanged. Members of $J$ were previously nontrue and cost nothing there. Thus a strict drop is impossible in this case.

For a general decrease preserving the lower endpoint, take the minimum of the upper endpoint and the smaller table. Each remaining true item costs at most as much as before. For a decrease deleting only ghosts, any smaller certificate is available unchanged on the larger table with the same true set. This proves all three assertions. $\square$

### 4. Restored walls

Use (1) throughout 771 and 772. The distributions of 770 Section 3 and any fixed number of their stated independent thinnings have true probabilities bounded below conditional on membership. The last table in (2) is an independent recoloring of a true set and meets the same expected size condition at the end of 770. We can take $\delta=1/3$ and still use $0<\lambda<1/4$. This proves 770 (3) and all bounds of 772 including those on reduced lists. For 765 and 769 report only one optimal lower certificate on the new table.

In particular fix the true faces and all reserves, and delete only ghosts. Vertical ranks stay the same and a fixed direct belt depends only on its edge and $A$. Every smaller active name was already active at that position, height and orientation. Inside a preserved original band of 620 there can be **no newly restored wall**. Retain a lower certificate for one activating witness on each of the two desired sides unless it is an original outer side. The entire intervening subband stays unchanged. Preservation of the original band uses 617 Section 5 and needs no support list for all internal cuts.
