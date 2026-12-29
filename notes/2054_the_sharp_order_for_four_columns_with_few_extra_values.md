# 2054　四列整数平移表在取值数接近平移数时的精确阶

2026-12-29 UTC · 手册第 47.6 节第 2 问 · [四位置几何构造](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) · [单集判据](1743_a_scalar_test_for_the_exponent_of_four_translated_sets.md#main) · [更宽的范围](2056_sharp_exponents_at_full_shift_rate_in_arbitrary_fixed_arity.md#main) · [有限核验](../experiments/handbook_20261223/dense_shifts_and_conditional_block_sums.py) · [English proof](#english)

<a id="main"></a>

## 1　多给 $s$ 个值能多装多少记录

用 [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 的有限表。记录 $x=(A,B,C,Z)$ 取有限秩自由交换群中的值，
$F(x)=B+C+Z-A$ 区分记录。每条记录允许至少 $M$ 个不同的平移 $v$。在全部记录及其允许平移上，四个原位 $X_i$ 和四个移后位置 $X_i-v$ 各有至多 $K$ 个值。八个值集允许不同。以 $S_{\max}(K,M)$ 记最大的记录数。

**定理。** 对整数 $M\ge1$ 和 $0\le s=K-M\le M/20$，
$$
 \frac1{16}K(s+1)^{3/4}
 \ \le\ S_{\max}(K,M)\ \le\ 4K(40s+1)^{3/4}.                       \tag{1}
$$
$s=0$ 时恰为 $M$。下界只需整数。比如 $s=M^{\theta+o(1)}$，$0<\theta\le1$，只要满足上述范围，记录数的最佳主幂就是 $1+3\theta/4$。

## 2　平移后丢掉很少元素的差值

非空有限集 $D$ 的大小为 $n$，记
$$
 E_r(D)=\{t: |D\cap(D+t)|\ge n-r\}.
$$
它关于零对称，含零。由对称差的三角不等式，$E_r+E_u\subset E_{r+u}$。若 $0\le 2r\le n$，则
$$
                         |E_r(D)|\le 4r+1.                           \tag{2}
$$
在自由交换群中取字典序。对 $k$ 个互异的正差，把每个交点计在较小的元素上。第 $i$ 小的元素至多贡献 $\min(k,n-i)$。若有 $n$ 个这样的正差，贡献至少 $n(n-r)$，超过 $n(n-1)/2$。故正差总数 $k<n$，有
$k(n-r)\le kn-k(k+1)/2$，从而 $k=0$ 或 $k\le 2r-1$。负差一样多，得到 (2)。

取 $D$ 为负号列的移后值集，$M\le n\le K$。选定一条参考记录，把每个正号列整体减去该列与 $A$ 在参考记录中的差。此举把 $F$ 整体平移，保持单射。以下用调整后的坐标。对每列 $X_i$，其移后集既与 $D$ 有至少 $M$ 个公共元素，又与 $D+(X_i-A)$ 有至少 $M$ 个公共元素。两批元素都在同一个至多有 $K$ 个元素的集合里。故
$$
 X_i-A\in E:=E_{2s}(D),\qquad |5E|\le |E_{10s}(D)|\le40s+1=:L.         \tag{3}
$$
这里 $5E$ 表示五重和集。最后一步用了 $20s\le M$。

## 3　每次删去一个稠密的局部值集

保留各列仍在使用的值。只要某个正号列中有一个 $a+E$ 含至少 $L^{1/4}$ 个这样的值，就删去该列取这些值的全部记录。若选中的是 $B$ 列，置 $r_i=X_i-A$，则
$$
                F=2B-r_B+r_C+r_Z\in 2a+5E .
$$
另外两列有同样的公式。由单射性，一次至多删去 $L$ 条记录。每次至少消耗某个正号列的 $L^{1/4}$ 个值，至多进行 $3K/L^{1/4}$ 次。

停止时，固定 $A$ 后，每个正号列只有少于 $L^{1/4}$ 个选择，剩余记录数至多 $K L^{3/4}$。相加得到 (1) 的上界。若 $s=0$，(3) 直接迫使调整后的四列相同。

## 4　外层编号与四位数

令 $d=\lfloor(s+1)^{1/4}\rfloor$，$q=\lfloor K/d\rfloor$，$J=3d^4$。取 $0\le e<q$ 及四个独立数字 $0\le a,b,c,z<d$，置
$$
 (A,B,C,Z)=Je(1,1,1,1)+(a,db,d^2c,d^3z),\qquad
 v=Je+j,\quad 0\le j<M .
$$
每个原位最多 $qd$ 个值，每个移后位置都落在 $[-(M-1),d^4-1]$，长度按整数计不超过 $K$。输出
$F=2Je+(d-1-a)+db+d^2c+d^3z-(d-1)$
唯一给出编号和四个数字。$d=1$ 时四个数字都为零。记录数 $qd^4\ge Kd^3/2\ge K(s+1)^{3/4}/16$。若 $s=0$，该构造取到 $M$。

[1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#main) 用 $(4\log K-\log S)/\log M$ 来衡量表的效率。这里的结论只限制这类表，不能据此给一般平面弱网加上新的上界。

---

<a id="english"></a>

# The sharp order for four integer columns when the alphabet barely exceeds the shift count

## 1　The price of $s$ extra values

Consider the finite tables of [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english). A record $x=(A,B,C,Z)$ in a finite-rank free abelian group is identified by $F=B+C+Z-A$. Each record has at least $M$ distinct allowed shifts $v$. Over all records and shifts, each of the eight readings $X_i$ and $X_i-v$ takes at most $K$ values. The eight alphabets may differ. Let $S_{\max}(K,M)$ be the largest number of records.

**Theorem.** For integers $M\ge1$ and $0\le s=K-M\le M/20$,
$$
 \frac1{16}K(s+1)^{3/4}
 \ \le\ S_{\max}(K,M)\ \le\ 4K(40s+1)^{3/4}.                       \tag{1}
$$
At $s=0$ the answer is exactly $M$. The lower bound uses only integers. In particular if $s=M^{\theta+o(1)}$, $0<\theta\le1$, within this range, the optimal exponent for the number of records is $1+3\theta/4$.

## 2　Shifts losing few elements

For a finite nonempty set $D$ of size $n$ let
$$
 E_r(D)=\{t:|D\cap(D+t)|\ge n-r\}.
$$
This set is symmetric and contains zero. The triangle inequality for symmetric difference gives $E_r+E_u\subset E_{r+u}$. For $0\le2r\le n$,
$$
                         |E_r(D)|\le4r+1.                           \tag{2}
$$
Use lexicographic order. Count the pairs for $k$ distinct positive differences at their smaller endpoints. The $i$th smallest element contributes at most $\min(k,n-i)$. If there were $n$ such differences, the total would be at least $n(n-r)>n(n-1)/2$. Thus their full number $k$ is less than $n$ and $k(n-r)\le kn-k(k+1)/2$. Either $k=0$ or $k\le2r-1$. The same count holds for negative differences.

Let $D$ be the shifted alphabet at the negative position, with $M\le n\le K$. Choose a reference record. From each positive column subtract its difference from $A$ in that record. This translates $F$ by a constant. In the adjusted coordinates the shifted alphabet at each positive slot $i$ meets both $D$ and $D+(X_i-A)$ in at least $M$ elements. Both intersections lie in one set of size at most $K$. Hence
$$
 X_i-A\in E:=E_{2s}(D),\qquad |5E|\le |E_{10s}(D)|\le40s+1=:L,         \tag{3}
$$
where $5E$ denotes the fivefold sumset. Here $20s\le M$.

## 3　Removing dense parts of the alphabets

Track the values still used in each column. Whenever a translate $a+E$ contains at least $L^{1/4}$ remaining values in a positive column, delete all records using those values in that column. If it is $B$, put $r_i=X_i-A$. Then
$$
                 F=2B-r_B+r_C+r_Z\in2a+5E .
$$
The same formula holds after permuting the positive slots. Injectivity limits each deletion to $L$ records. Each step consumes at least $L^{1/4}$ values in one positive column, for a total of at most $3K/L^{1/4}$ steps.

Upon termination, for fixed $A$ each positive slot has fewer than $L^{1/4}$ choices. At most $K L^{3/4}$ records remain. This proves the upper bound. For $s=0$, (3) directly makes the four adjusted columns equal.

## 4　An outer index and four digits

Put $d=\lfloor(s+1)^{1/4}\rfloor$, $q=\lfloor K/d\rfloor$ and $J=3d^4$. Take $0\le e<q$ and four independent digits $0\le a,b,c,z<d$. Use
$$
 (A,B,C,Z)=Je(1,1,1,1)+(a,db,d^2c,d^3z),\qquad
 v=Je+j,\quad 0\le j<M .
$$
Each original alphabet has at most $qd$ elements. Every translated reading lies in the integer interval $[-(M-1),d^4-1]$ of size at most $K$. The output
$F=2Je+(d-1-a)+db+d^2c+d^3z-(d-1)$
identifies the index and the digits. At $d=1$ all digits vanish. The number of records is $qd^4\ge Kd^3/2\ge K(s+1)^{3/4}/16$. This gives $M$ records at $s=0$.

The efficiency parameter in [1742](1742_four_ordinary_positions_suffice_for_the_planar_weak_net_lower_bound.md#english) is $(4\log K-\log S)/\log M$. The conclusion restricts a family of constructions for lower bounds. It gives no new general upper bound for weak nets in the plane.
