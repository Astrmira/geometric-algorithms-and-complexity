# 518　同组记录若跨面重现，先前的中心弦必须退出

2026-12-18 · [English proof](#english) · [内区的连续串](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record) · [端点分组](510_linear_lower_envelopes_of_parabola_chords.md#packing)

<a id="main"></a>

## 1　用两次后继防止误判

在 517 中固定左半段的一个方向。设 $2\le f''\le 2M$，$K=256M^2$。每条内部记录有接触横坐标 $t$、中间标号 $j$ 和相邻换线
$$
               k\xrightarrow{\ y\ }j\xrightarrow{\ x\ }i,
                \qquad d=y-a_j .
$$
对每个 $j$，将作为中间标号的记录按 $t$ 递增排列，删去最后两条或全部不足两条的记录。对剩下的记录保留其在原表中的序号奇偶性。按 [510 引理 2](510_linear_lower_envelopes_of_parabola_chords.md#packing) 给 $(a_j,a_k)$ 分组，再按奇偶性分开。只有 $O(n)$ 组，删除的记录也只有 $O(n)$ 条。

**定理 1。** 同组两条剩余记录按接触次序 $t_1<t_2$ 书写，其中心弦 $j_1,j_2$ 必不同，且
$$
              b_{j_1}<t_2,\qquad
              s_{j_2}>(K-1)s_{j_1}.                               \tag{1}
$$
同组没有两条记录取相同的 $t$。因而只要 $t-a_j\le 100d$，这一类内部记录在整个内区合计 $O(n)$ 条，包含全部 $t\le y$ 的记录。右半段反射后同理。

<a id="reuse"></a>

## 2　同一中心标号的时间次序

若同一 $j$ 有两条记录，先后接触 $t<t'$，用撇号指后一次，则
$$
            y<y',\qquad x<x',\qquad a_{k'}>t,\qquad b_i<t'.       \tag{2}
$$

证明时用完整支撑。$k$ 在 $t'$ 仍在场，因为 $a_k<t<t'<b_j<b_k$。故在后一次 $j$ 获胜处已越过 $k$ 与 $j$ 的横穿，给出 $y'\ge y$。同样，$i'$ 在 $t$ 就已在场，给出 $x\le x'$。两个等号都将使同一横穿的下方角属于两个不同面，故不成立。若 $k'$ 在 $t$ 已在场，它在 $y$ 处严格低于 $j$，矛盾。若 $i$ 在 $t'$ 仍在场，它在 $x'$ 处严格低于 $j$，也矛盾。这就证明 (2)。

由 [517 式 (2)](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#record) 得 $s_i>256d$，故
$$
                   b_i\ge x+s_i/2>y+128d.
$$
如果在原表中再往后数两次，第二个后继的进入位置 $Y$ 必满足
$$
                        Y>t'>b_i>y+128d .                          \tag{3}
$$
这里 $t'$ 是第一个后继的接触位置。只看一个后继时，进入位置和接触位置可以相距很远。

<a id="two"></a>

## 3　排除同时在场

假设两条同组记录的中心弦在两个接触位置都在场。包括同一面的情形。按进入横坐标写 $y<\bar y$，以横线标记后者。两个进入若重合于同一个点，则同一下方角只给一条记录。不同换线恰好同横坐标时，两个中心都在场迫使它们的高度也相同，仍是同一点。

按分组和 517 的估计，正如 [510 式 (7)](510_linear_lower_envelopes_of_parabola_chords.md#repeat)，
$$
        |a_j-a_{\bar j}|\le d/100,\quad 0.9d<\bar d<1.1d,\quad
                         0<\bar y-y<d/4 .                         \tag{4}
$$
若同一中心，组内序号同奇偶，(2)、(3) 已矛盾。故两支撑不同。在 $y$ 有 $\ell_j\le\ell_{\bar j}$，在 $\bar y$ 有 $\ell_{\bar j}\le\ell_j$。于是 $\bar y$ 右边严格有 $\ell_{\bar j}<\ell_j$。两弦在 $y$ 都在左半段，由 [510 式 (8)](510_linear_lower_envelopes_of_parabola_chords.md#repeat) 得 $s_j\le3M s_{\bar j}$。

取 $j$ 的第二个后继，记接触时刻为 $T$。由其出边 $j\to i_*$ 和 (3)，
$$
         a_{\bar j}<t<T<b_{i_*}<a_j+s_j/K
                \le a_{\bar j}+d/100+3M s_{\bar j}/K < b_{\bar j}.
$$
这里 $t$ 指 $y$ 对应的接触位置，首个不等式来自同时在场。因此 $\bar j$ 在 $T$ 仍在场，而 (3)、(4) 使这个后继的进入位置 $Y>\bar y$。这和 $\ell_{\bar j}<\ell_j$ 矛盾。整个比较允许两个接触位置和两个进入位置的先后次序相反。

回到 $t_1<t_2$。两条中心弦的左端点都小于两个接触位置，因为 $t>a_k\ge a_j+127d/128$ 和 (4)。第二条在 $t_1$ 一定在场，第一条必须在 $t_2$ 之前结束。这证明 (1) 的第一式。由
$$
      a_{j_1}+s_{j_1}<t_2<a_{j_2}+s_{j_2}/K,\qquad
              |a_{j_1}-a_{j_2}|\le d_1/100\le M s_{j_1}/(100K^2)
$$
得第二式。又 $s_{j_1}\ge K^2 d_1/M$，故 $t_2-a_{j_2}>100d_2$，定理得证。$\square$

<a id="nested"></a>

## 4　出现多次的组有怎样的时间窗

令 $A(t)=\max_{j\in S(t)}a_j$。对任意 $t<t'$，若 $A(t')<t$，则取得 $A(t')$ 的弦在 $t$ 也在场，所以 $A(t')\le A(t)$。于是各开区间 $(A(t),t)$ 两两不交或包含。由 (2)，同一中心弦的历次记录对应的区间两两不交。

每条记录满足 $a_k\le A(t)< y$。由 (1)、(4)，同组从第二次起的记录，其区间 $(A(t),t)$ 严格逐层包含先前从第二次起的区间，因为下一次的 $A$ 至多为下一次的 $y$，而上一次接触已在全部这些进入位置右边。这里既有中心弦的互斥，又有同组记录的嵌套。

当前还缺的是这些嵌套次数在全部组上的一次量上界。定理控制的是靠近接触位置的部分，不能由长度比任意大就推断每组只有常数次。

<a id="english"></a>

## English proof

### Expiration is necessary for a repeated group

Fix the left-half orientation in [517](517_face_by_face_reduction_of_the_inner_zone_to_decreasing_chord_lengths.md#english), with $2\le f''\le 2M$ and $K=256M^2$. A record in the face of contact $t$ consists of consecutive ceiling switches $k\to j\to i$ at $y<x$. Set $d=y-a_j$. Order the records centered at each $j$ by contact, erase its last two records (or all if fewer), and keep the parity of the original rank. Group by the pair $(a_j,a_k)$ using [510, Lemma 2](510_linear_lower_envelopes_of_parabola_chords.md#packing) and by parity. Both the number of groups and the erasures are $O(n)$.

**Theorem.** Two remaining records in one group have distinct contacts and centers. In contact order $t_1<t_2$ they satisfy
$$
                       b_{j_1}<t_2,\qquad s_{j_2}>(K-1)s_{j_1}.
$$
In particular records with $t-a_j\le100d$ cost $O(n)$ over the entire inner zone, including all cases $t\le y$. Reflect for right halves.

**Repeated center.** For two records centered at $j$, write primes for the later contact. Then
$$
                  y<y',\qquad x<x',\qquad a_{k'}>t,\quad b_i<t'.
$$
Indeed $k$ is active at $t'$ since $b_k>b_j$, and $i'$ is active at $t$ since $a_{i'}<a_j$. Comparing complete lines gives $y'\ge y$ and $x\le x'$. Equality would charge the same lower sector of a crossing to distinct faces. If $k'$ were active at $t$ it would be strictly lower than $j$ at $y$. If $i$ were active at $t'$ it would be strictly lower than $j$ at $x'$. By 517 we have $s_i>256d$, hence $b_i\ge x+s_i/2>y+128d$. The second successor in the original list enters at $Y>t'>b_i>y+128d$.

**Simultaneous activity.** Suppose both centers were active at both contacts, including the possibility of equal contacts. Order by entry $y<\bar y$ with bars denoting the later entry. Equal abscissas would imply equal heights by simultaneous activity, hence the same crossing and lower sector. The grouping and 517 give
$$
         |a_j-a_{\bar j}|\le d/100,\qquad
           0.9d<\bar d<1.1d,\qquad 0<\bar y-y<d/4 .
$$
A shared center is excluded by parity and the second-successor bound. At $y$ we have $\ell_j\le\ell_{\bar j}$ and at $\bar y$ the reverse inequality. Thus $\ell_{\bar j}<\ell_j$ everywhere to the right of $\bar y$. Both chords are in their left halves at $y$. As in [510, (8)](510_linear_lower_envelopes_of_parabola_chords.md#repeat), $s_j\le3M s_{\bar j}$.

Take the second successor of $j$, with contact $T$ and outgoing switch $j\to i_*$. We have
$$
        a_{\bar j}<t<T<b_{i_*}<a_j+s_j/K
                \le a_{\bar j}+d/100+3M s_{\bar j}/K < b_{\bar j}.
$$
Thus $\bar j$ is active at $T$ whereas the entry $Y$ is beyond $\bar y$. This contradicts the strict comparison there. The argument allows the contact order to differ from the entry order.

In contact order $t_1<t_2$ both centers start before both contacts by the grouping and $t>a_k\ge a_j+127d/128$. The second center is active at $t_1$, so the first must have expired before $t_2$. Use $b_{j_1}<t_2<a_{j_2}+s_{j_2}/K$ and $|a_{j_1}-a_{j_2}|\le d_1/100\le M s_{j_1}/(100K^2)$ to obtain the length ratio. Also $t_2-a_{j_2}>100 d_2$, proving the theorem.

**Nesting.** Write $A(t)=\max_{j\in S(t)}a_j$ for nonempty active sets. If $t<t'$ and $A(t')<t$, the chord starting at $A(t')$ is active at $t$, so $A(t')\le A(t)$. The open intervals $(A(t),t)$ are laminar. Those for a fixed center are disjoint by the repeated-center estimate. In a fixed group, from its second record on they are strictly nested in increasing contact order, since $a_k\le A(t)<y$ and all these contacts lie beyond all the entries of the group. Bounding the total nesting over all groups remains necessary for this approach.
