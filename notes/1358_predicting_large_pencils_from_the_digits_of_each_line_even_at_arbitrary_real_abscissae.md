# 1358　从单条线预测大线束的横坐标，允许任意实横坐标和错位

2026-12-24 UTC · 手册第 2 问 · [按位构造](1348_binary_switches_produce_dense_pencils_at_many_lacunary_abscissae.md#switch) · [平滑下界](1357_a_smooth_digit_distribution_lowers_the_cost_of_simultaneous_binary_switches.md#main) · [English proof](#english)

<a id="main"></a>

## 1　完整数位族的反向估计

给定正整数 $h,U$，整数 $B\ge 2^{10(U+1)}$。在每个位置 $j=0,\ldots,h-1$ 取变量符号 $B^j2^{v_j}x$ 或常数符号 $B^j2^{v_j}$，$0\le v_j<U$。把这些项相加，允许任取所成直线族的子集。记 $\sigma_j=1$ 表示变量，$\sigma_j=0$ 表示常数。每线给出一个数
$$
              \widehat\lambda=-\frac{2}{h}\sum_j (2\sigma_j-1)v_j .
                                                                     \tag{1}
$$
令 $\varphi=(1+\sqrt5)/2$。

**定理。** 给 $a\ge1$，每线排除与
$$
       [\,\widehat\lambda-2-4aU/\sqrt h,\
          \widehat\lambda+2+4aU/\sqrt h\,]
$$
有交的全部单位半开区间 $[k,k+1)$ 所对应的整数 $k$。表长至多 $6+8aU/\sqrt h$。任意 $x>0$、任意 $y$ 处，未排除 $\lfloor\log_2 x\rfloor$ 的共点线数至多
$$
                   \max\{\varphi^h,\ 2^h/a^2\}.                      \tag{2}
$$

取 $a=2$，当 $h$ 充分大时余量小于 $2^{h-1}$。结合 1357，在 $U/\sqrt h$ 足够大时，使完整字表的最大余量严格小于 $2^{h-1}$ 所需横表长度为 $\Theta(U/\sqrt h)$。下界可只用前 $U'=\lceil64L\sqrt h\rceil\le U$ 个指数。这个结论限于上述数位族和严格共点，未对任意直线族或正高区间给出这个表长。

<a id="offset"></a>

## 2　任意实横坐标的数位错位

写 $x=B^p t$，$p\in\mathbb Z$，$B^{-1/2}\le t<B^{1/2}$。输出的数位 $l$ 可收到常数位 $l$ 的贡献和变量位 $l-p$ 的贡献。系数均非负。除以 $B^l$ 后，更低位置合计至多
$$
               \frac{2^U(1+t)}{B-1}<\frac{\min(1,t)}{16}.           \tag{3}
$$
故给定较高位置的全部数值后，同一 $y$ 允许的本位系数在长小于式 (3) 右端的区间内。

先设 $p>0$。从 $i=h-1$ 到 0 依次读输出位置 $l=i+p$。若来自 $l$ 的常数项存在，其类型必已由先前对位置 $l$ 的变量项的有无决定，指数到这一步才读。尚未读取的这种常数项称为待定项。当前变量位置 $i$ 读到零时将产生一份待定项。若没有旧待定项参与，当前系数只能为 $0$ 或 $t2^v$，至多一种可能。

若旧待定项参与，系数形如 $c+b$，其中 $c$ 为正的二次幂，$b=0$ 或 $t$ 乘正的二次幂。至多两种可能，其中至多一种有 $b=0$。事实上同一个 $c$ 或同一个 $b$ 时另一项唯一。若有三种，排序成 $c_1<c_2<c_3$，必有 $b_1>b_2>b_3$。因 $c_3-2c_2+c_1\ge1$ 而 $b_1-2b_2+b_3\ge0$，三个和的二阶差至少一，违反 (3)。

在树中剩余 $n$ 次读取、已有 $r$ 份待定项时，完成数至多 $\varphi^{n+r}$。无旧项参与时只有一个孩子，至多增加一份待定项。有旧项参与时消耗一份，至多两个孩子，至多一个补回一份，故子界之和至多
$$
                 \varphi^{n+r-2}(1+\varphi)=\varphi^{n+r}.
$$
末尾只读常数项，各自至多一种可能。根给出 $\varphi^h$。当 $p<0$，交换变量、常数，并把 $(x,y)$ 换成 $(1/x,y/x)$。临界等号 $t^{-1}=\sqrt B$ 仍满足 (3)，同证。

<a id="same"></a>

## 3　同位时预测横坐标

当 $p=0$，读 $j=h-1,\ldots,0$。每一前缀下给定下一位类型，其指数由 (3) 唯一决定。因此线束中的每条线对应一个不同类型串。若整个线束只有一条线则 (2) 已足够。否则在首次类型分叉处，两个允许贡献 $2^v x,2^w$ 之差小于 $\min(1,x)/16$，故 $\lambda=\log_2 x$ 满足 $|\lambda|\le U$。

对每一有后继的前缀，任选一种允许本位的贡献，令 $z_j$ 为其二进对数。无后继时令 $z_j=0$。则 $|z_j-\lambda/2|\le2U$，且每条真实路径上
$$
                    |v_j+\sigma_j\lambda-z_j|\le1
$$
由 (3) 得到。现在均匀取**所有**长度 $h$ 的类型串，不要求它真有路径。因为 $z_j$ 只依赖此前的位，随机变量
$$
               T=\sum_j (2\sigma_j-1)(z_j-\lambda/2)
$$
各项两两正交，故 $\mathbb E T^2\le4hU^2$。而真实路径满足
$$
                     |\widehat\lambda-\lambda+2T/h|\le 2 .
$$
未排除者必有 $|T|>2aU\sqrt h$，其在全体类型串中的占比至多 $1/a^2$。这证明 (2)。$\square$

同样的条件期望计算给出 $\mathbb E e^{sT}\le e^{2s^2hU^2}$，逐步使用 $\cosh v\le e^{v^2/2}$ 即可。故 (2) 的第二项还可换为 $2^{h+1}e^{-a^2/2}$。

<a id="english"></a>

## English proof

At each position $j$ a word contributes $B^j2^{v_j}$ or $B^j2^{v_j}x$, $0\le v_j<U$, with $B\ge2^{10(U+1)}$. Write $\sigma_j=1$ for variable digits. Predict $\log_2x$ by (1) and exclude all unit bins meeting the interval of radius $2+4aU/\sqrt h$ about it, $a\ge1$. This uses at most $6+8aU/\sqrt h$ bins. At any real $x>0$ the residual concurrence is bounded by (2).

Write $x=B^pt$ with $B^{-1/2}\le t<B^{1/2}$. Below any digit the entire remaining contribution in units of that digit is less than $\min(1,t)/16$. For $p>0$ read output positions $i+p$ for $i=h-1,\ldots,0$. A zero variable contribution from position $i$ leaves a pending constant at $i$. Whether a constant contributes at $i+p$ is known before that step. Without a pending constant there is at most one possibility. With one there are at most two sums $c+b$ where $c$ is a power of two and $b$ is zero or $t$ times a power of two. Three sums would have distinct increasing $c$ and strictly decreasing $b$, so their second difference would be at least one, impossible by the tail bound. At most one sum has $b=0$. With $n$ reads left and $r$ pending constants the number of completions is at most $\varphi^{n+r}$ by induction, since a step consuming a constant has at most two children and at most one restores a constant. The remaining constant-only digits are forced. For $p<0$ interchange the two types and invert the abscissa.

For $p=0$ each type string allows at most one word in the pencil. A first branching implies $|\lambda|=|\log_2 x|\le U$. At each viable prefix fix the logarithm $z_j$ of an allowed next contribution, using zero at dead prefixes. Then $|z_j-\lambda/2|\le2U$ and on every true path $|v_j+\sigma_j\lambda-z_j|\le1$. For a uniform type string on the entire cube, the terms of $T=\sum_j(2\sigma_j-1)(z_j-\lambda/2)$ are orthogonal since $z_j$ uses only the earlier types. Thus $\mathbb E T^2\le4hU^2$. Each true path has $|\widehat\lambda-\lambda+2T/h|\le2$. A survivor requires $|T|>2aU\sqrt h$, giving the second term of (2). The second moment can also be replaced by the exponential moment bound at the end of Section 3. Combined with 1357 this gives the order $U/\sqrt h$ to reduce the full alphabet below half the binary cube for large $h$ and sufficiently large $U/\sqrt h$. $\square$
