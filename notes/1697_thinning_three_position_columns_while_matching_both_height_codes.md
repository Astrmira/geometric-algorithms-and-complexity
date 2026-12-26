# 1697　同时抽取三个正号列，在两种高度码上作匹配

2026-12-26 UTC · 手册第 2 问 · [有限表](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) · [双输出](1510_the_exact_entropy_problem_for_a_common_translation_in_four_position_tables.md#entropy) · [数值应用](1698_multiple_decompositions_of_one_sum_in_the_planar_weak_net_lower_bound.md#main) · [English proof](#english)

<a id="main"></a>

## 1　允许同一总和有多种拆法

在整数上取有理有限律 $(X,U)$，写
$$
 X=(A,X_1,X_2,X_3),\quad F=\sum_i X_i-A,\quad I=F-A,\quad
 j=\min(H(F),H(I)),\qquad d=H(X)-j .
$$
熵以二为底。令 $D$ 为独立公平比特，记
$$
 \begin{aligned}
 E&=\sum H(X_i), &Y&=\sum H(X_i-U), &Q&=\sum H(2X_i+D-U),\\
 p&=\max(H(A-U),H(2A-U))-H(A),&
 h&=H(U\mid X), &v&=(2p+E-d-Y)/3 .
 \end{aligned}
$$

**定理。** 若 $Q\le3+Y,\ p,v\ge0,\ h+v>0$，则对于
$$
                  \beta>\frac{H(A)+E-H(X)+2p}{h+v}                  \tag{1}
$$
存在 [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) 的有限表，满足 $SM^\beta>K^4$。特别地，$A=0$ 时 $j=H(\sum_iX_i)$，可以把 1505 判据的原位熵和 $E$ 换成 $E-H(X\mid F)$，同时按完整拆法计算条件平移熵 $h$。

## 2　抽取与匹配

取六段各长 $n$，$n$ 为联合分母的偶数倍，$N=6n$。在每段取所有频数准确的 $X$ 词，分别按三正号列的六种排列放入槽位。每个长词给一条从 $F$ 词到 $I$ 词的边，允许重边。由多项式系数，总边数为 $2^{NH(X)+O(\log N)}$。令 $L$ 为 $F,I$ 中任一个，令 $T$ 为正号槽位子集。给定 $L$ 词及 $T$ 中的列词，兼容的边数至多
$$
       2^{N(H(X)-H(L)-c_L(T))+O(\log N)},\quad
 c_L(T)=\tfrac16\sum_{\sigma\in S_3}H((X_{\sigma(i)})_{i\in T}\mid L).
$$
这是在每种指定子词字母上分别排列剩余分量。条件熵的链式法则给出
$$
                   c_L(T)\ge \tfrac{|T|}3(H(X)-H(L)).                \tag{2}
$$
事实上按原变量次序展开每个子集的条件熵，用所有在前的列作条件只会减小各项。每列出现的比例为 $|T|/3$，且由两种码中的任一种和全部正号列均可恢复 $A$。

对每个正号槽位里的每个完整列词独立保留，概率 $s=2^{-Nd/3}$。仅当三个列词均保留时留下该边。记留下的边数为 $B$，则 $\mu=\mathbb E B=2^{Nj+O(\log N)}$。记 $C$ 为留下的有序边对中共用任一端点的数目，包括对角。给定第一条边留下，按公共端点一侧 $L$ 及两边列词相同的准确位置集 $T$ 计第二条边。其条件期望至多
$$
         2^{N(H(X)-H(L)-c_L(T))+O(\log N)} s^{3-|T|}
                      \le 2^{O(\log N)}
$$
因为 $H(X)-H(L)\le d$。故 $\mathbb E C\le\mu N^{O(1)}$。还要同时控制列词数。记 $B_i$ 为槽位 $i$ 保留的词数，有 $\mathbb E B_i\le 2^{N(E-d)/3+O(\log N)}$。按 $B/\mu$ 加权抽取结果，在新分布下 $\mathbb E(C/B)\le N^{O(1)}$、$\mathbb E(1/B)\le1/\mu$，且 $\mathbb E B_i$ 至多为原期望加一。最后一点可由先均匀指定第一条边再条件于其保留看出。因 $E\ge d$，用 Markov 不等式同时得到
$$
   B\gtrsim\mu,\qquad C/B\le N^{O(1)},\qquad B_i\le2^{N(E-d)/3+O(\log N)} .
$$
随机排列留下的边，选先于其所有冲突边的边。所得为匹配，期望大小至少 $B^2/C$，由倒数和不等式即得。故可取 $2^{Nj+O(\log N)}$ 条边，使两种码各自单射，每个正号原列的费用降至 $(E-d)/3$。这里 $d\le E$ 也可直接由给定任一输出后只须再给三个正号列看出。

## 3　加入时刻

每条匹配边配所有条件于 $X$ 频数准确的 $D$ 词，再配所有条件于 $(X,D)$ 频数准确的 $U$ 词，逐段操作。逐位取
$$
 a=2A,\quad t=0,\qquad (b,c,z)=(2X_i,2X_k+D,2X_l),\qquad v_{\rm shift}=2U ,
$$
其中 $(i,k,l)$ 是所在段的排列。两码成为 $2F+D,2I+D$。以 $N$ 为单位，略去 $O(\log N/N)$，记录数与每记录平移数的对数为 $j+1,h$。各列的对数预算如下，已把两个平方项计入。
$$
 \begin{array}{c|cc}
       &\text{原位}&\text{移后}\\ \hline
 a&H(A)&H(A)+p\\
 b,z&(E-d)/3&Y/3\\
 c&(E-d)/3+1&Y/3+1
 \end{array}
$$
确实，$c$ 的原位和其倍数都由抽取的词和比特决定，$2c-2U=2(2X_k+D-U)$ 的费用由 $Q$ 控制。抽取前的联合频数仍给所有移后值数上界。

按 [1505 第 3、4 节](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) 拼接三个特殊列块，大小参数为 $\lceil 2^{Np/3}\rceil$，再拼接长度参数 $\lceil 2^{Nv}\rceil$ 的自由平移块。前者使 $a$ 的移后减原位预算下降 $p$，三个正号列各下降 $2p/3$，总原位预算减记录数对数的余量增 $2p$。后者增加 $v$ 的平移对数及三个正号列各 $v$ 的移后费用。零参数可跳过相应块。两端遂平衡。各列补私人整数至同一预算，余量不变。因此
$$
 4\log K-\log S=N(H(A)+E-H(X)+2p)+o(N),\qquad \log M=N(h+v)+o(N).
$$
取充分大的有限 $n$ 即证。$\square$

<a id="english"></a>

# Thinning three position columns while matching both height codes

Use a finitely supported rational integer law on $(X,U)$, with $X=(A,X_1,X_2,X_3)$, $F=\sum X_i-A$, $I=F-A$. Use base two and put
$$
 j=\min(H(F),H(I)),\quad d=H(X)-j,\quad E=\sum H(X_i),\quad
 Y=\sum H(X_i-U),\quad Q=\sum H(2X_i+D-U),
$$
where $D$ is an independent fair bit. Set $p=\max(H(A-U),H(2A-U))-H(A)$, $h=H(U\mid X)$, $v=(2p+E-d-Y)/3$.

**Theorem.** If $Q\le3+Y$, $p,v\ge0$ and $h+v>0$, then for any $\beta$ satisfying (1) there is a [finite table](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) with $SM^\beta>K^4$.

**Proof.** Take six blocks of length $n$ divisible by twice the joint denominator, one for each permutation of the three positive columns. Take all $X$ words of the prescribed type in each block. Each concatenation gives an edge from the $F$ word to the $I$ word, with multiplicities. Write $N=6n$. There are $2^{NH(X)+O(\log N)}$ edges by multinomial counts. Given the word on side $L\in\{F,I\}$ and the column words at positions $T\subseteq\{1,2,3\}$, counting the remaining letters of each conditional type gives at most
$$
 2^{N(H(X)-H(L)-c_L(T))+O(\log N)}
$$
choices, with $c_L(T)$ as in Section 2. Expand each subset entropy in the original variable order. Conditioning each term on all preceding columns can only reduce it. Each variable occurs in fraction $|T|/3$ of the subsets and the full positive tuple together with $L$ determines $A$. This proves (2).

Independently retain each whole word in each positive column with probability $s=2^{-Nd/3}$. An edge survives when all three words do. Write $B$ for the surviving edge count and $C$ for the number of ordered pairs of surviving edges sharing at least one endpoint, including the diagonal. Then $\mu=\mathbb E B=2^{Nj+O(\log N)}$. Given survival of a first edge, group conflicting edges by the shared endpoint side $L$ and the exact set $T$ of shared column words. The conditional expected count per group is at most
$$
    2^{N(H(X)-H(L)-c_L(T))+O(\log N)}s^{3-|T|}\le N^{O(1)}
$$
by (2) and $H(X)-H(L)\le d$. Thus $\mathbb E C\le\mu N^{O(1)}$. For each positive column the expected number of retained words is at most $2^{N(E-d)/3+O(\log N)}$.

Bias the law by $B/\mu$, equivalently choose a uniform initial edge and condition on its survival. Each expected word count increases by at most one, while the expectations of $C/B$ and $1/B$ are at most $N^{O(1)}$ and $1/\mu$. Since $d\le E$, simultaneous Markov bounds give $B\gtrsim\mu$, $C/B\le N^{O(1)}$ and each word count at most $2^{N(E-d)/3+O(\log N)}$. In a random ordering of surviving edges keep those preceding all their distinct neighbors. This matching has expected size at least $B^2/C$ by Cauchy–Schwarz. We can therefore keep $2^{Nj+O(\log N)}$ edges with both output words individually injective.

For each such edge use every $D$ word of the conditional type given $X$, then every $U$ word of the conditional type given $(X,D)$, separately in every block. With $(i,k,l)$ its permutation, take
$$
 (a,b,c,z,t)=(2A,2X_i,2X_k+D,2X_l,0),\qquad v_{\rm shift}=2U .
$$
The codes $2F+D,2I+D$ remain separately injective. The log record and shift counts per letter are $j+1,h$ up to $o(1)$. The original and shifted costs are those in Section 3. Indeed the retained $c$ word and bit determine its double, and the shifted double costs at most $Q/3\le1+Y/3$. All shifted counts still obey the original type bounds.

Append the three special-column blocks of [1505](1505_an_entropy_criterion_for_translating_four_position_tables.md#main) with size $\lceil2^{Np/3}\rceil$. These reduce the shifted minus original costs by $p$ on $a$ and $2p/3$ on the other three columns, adding $2p$ to the excess original cost over the log record count. The free-shift block with parameter $\lceil2^{Nv}\rceil$ adds $v$ to the log shift count and to each positive shifted cost. Blocks with zero rate can be omitted. This balances the two ends. Padding the four columns to equal size by private integers preserves the excess, now $H(A)+E-H(X)+2p$ per letter. The log shift count per letter is $h+v+o(1)$, proving the claim. $\square$
