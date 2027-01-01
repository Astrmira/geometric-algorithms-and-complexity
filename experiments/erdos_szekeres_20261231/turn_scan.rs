//! 穷举四点条件下的转向字矩阵。所有运算都在素域内。
use std::env;
const N: usize = 9;
const L: usize = 1 << (N - 1);
const P: u32 = 1000003;
type Row = [u32; L];
type Signs = [[[usize; N]; N]; N];
fn mul(x: u32, y: u32) -> u32 {
    ((x as u64 * y as u64) % P as u64) as u32
}

#[derive(Clone, Copy)]
struct State {
    words: [usize; 2 * L],
    rows: [Row; N],
    first: usize,
    second: usize,
    chi: usize,
}
impl State {
    fn extend(&mut self, j: usize, d: &Signs, weight: &[[u32; N]; N]) {
        // 第 j 行由以前的所有顶点子集递推。每个子集再接 j 后恰是一条路径。
        let row = &mut self.rows[j];
        *row = [0; L];
        row[0] = 1;
        let mut caps = [1; N];
        let mut cups = [1; N];
        let mut value = [1; L];
        for set in 1..1usize << j {
            let i = usize::BITS as usize - 1 - set.leading_zeros() as usize;
            let rest = set ^ (1 << i);
            let code = if rest == 0 {
                1
            } else {
                let k = usize::BITS as usize - 1 - rest.leading_zeros() as usize;
                2 * self.words[set] + d[k][i][j]
            };
            self.words[set | (1 << j)] = code;
            // 路径的旧权从去掉第一个顶点的同末点路径得到。
            let x = set.trailing_zeros() as usize;
            let tail = set ^ (1 << x);
            let y = if tail == 0 {
                j
            } else {
                tail.trailing_zeros() as usize
            };
            value[set] = mul(weight[x][y], value[tail]);
            let z = row[code] + value[set];
            row[code] = if z >= P { z - P } else { z };
            let length = set.count_ones() as usize;
            if code.is_power_of_two() {
                caps[x] = caps[x].max(length);
            }
            if (code + 1).is_power_of_two() {
                cups[x] = cups[x].max(length);
            }
        }
        for i in 0..j {
            self.first = self.first.max(cups[i]);
            self.second = self.second.max(caps[i]);
            self.chi = self.chi.max(cups[i] + caps[i]);
        }
    }
    fn full(&self, n: usize) -> bool {
        let mut v = [[0u32; L]; N];
        let mut m = 0;
        // 低位代表一条短路径。首个一是单边的占位。
        for w in 0..1usize << (self.chi - 1) {
            if w != 0
                && (w.count_ones() as usize > self.first
                    || (usize::BITS - w.leading_zeros() - w.count_ones()) as usize >= self.second)
            {
                continue;
            }
            for i in 0..n {
                v[i][m] = self.rows[i][w];
            }
            m += 1;
        }
        let mut h = 0;
        for j in 0..m {
            let Some(p) = (h..n).find(|&i| v[i][j] != 0) else {
                continue;
            };
            v.swap(p, h);
            for i in h + 1..n {
                let a = v[i][j];
                if a == 0 {
                    continue;
                }
                let b = v[h][j];
                for t in j + 1..m {
                    v[i][t] = (mul(v[i][t], b) + P - mul(v[h][t], a)) % P;
                }
            }
            h += 1;
            if h == n {
                return true;
            }
        }
        false
    }
}

fn weights(seed: u64) -> [[u32; N]; N] {
    let mut w = [[0; N]; N];
    let mut t = seed;
    for j in 1..N {
        for i in 0..j {
            t ^= t << 13;
            t ^= t >> 7;
            t ^= t << 17;
            w[i][j] = 1 + (t % (P as u64 - 1)) as u32;
        }
    }
    w
}
fn empty() -> State {
    State {
        words: [0; 2 * L],
        rows: [[0; L]; N],
        first: 0,
        second: 0,
        chi: 1,
    }
}

fn pair(i: usize, j: usize) -> usize {
    j * (j - 1) / 2 + i
}
struct Scan {
    d: Signs,
    weight: [[u32; N]; N],
    count: [[u64; N + 1]; N + 1],
    repeats: [u64; N + 1],
    limit: usize,
}
impl Scan {
    fn visit(&mut self, j: usize, state: &State) {
        if j == self.limit {
            return;
        }
        let h = j * (j.saturating_sub(1)) / 2;
        let mut down = [0u64; N * N];
        let mut up = down;
        for t in 0..h {
            down[t] = 1 << t;
        }
        // 对旧三点 i<k<l，新增的三个符号应与旧符号组成单调列。
        for l in 2..j {
            for k in 1..l {
                for i in 0..k {
                    let (mut a, b, mut c) = (pair(i, k), pair(i, l), pair(k, l));
                    if self.d[i][k][l] == 1 {
                        std::mem::swap(&mut a, &mut c);
                    }
                    down[b] |= 1 << a;
                    down[c] |= 1 << b;
                }
            }
        }
        for a in 0..h {
            for b in 0..h {
                if down[b] >> a & 1 != 0 {
                    down[b] |= down[a];
                }
            }
        }
        for a in 0..h {
            for b in 0..h {
                if down[b] >> a & 1 != 0 {
                    up[a] |= 1 << b;
                }
            }
        }
        // 第一个非平凡符号取零。整体取反只交换两种转向和行。
        self.fill(
            j,
            state,
            &down,
            &up,
            if j == 2 { 0 } else { (1 << h) - 1 },
            0,
        )
    }
    fn fill(
        &mut self,
        j: usize,
        state: &State,
        down: &[u64; N * N],
        up: &[u64; N * N],
        free: u64,
        ones: u64,
    ) {
        if free != 0 {
            let a = free.trailing_zeros() as usize;
            self.fill(j, state, down, up, free & !down[a], ones);
            self.fill(j, state, down, up, free & !up[a], ones | up[a]);
            return;
        }
        for k in 1..j {
            for i in 0..k {
                self.d[i][k][j] = (ones >> pair(i, k) & 1) as usize;
            }
        }
        let mut s = *state;
        s.extend(j, &self.d, &self.weight);
        let n = j + 1;
        self.count[n][s.chi] += 1;
        if !s.full(n) {
            self.repeats[n] += 1;
            let mut ok = false;
            for r in 2..=8 {
                let mut t = empty();
                let w = weights(17 * r + 73);
                for l in 0..n {
                    t.extend(l, &self.d, &w);
                }
                if t.full(n) {
                    ok = true;
                    break;
                }
            }
            if !ok {
                for i in 0..n {
                    for j in i + 1..n {
                        for k in j + 1..n {
                            print!("{}", self.d[i][j][k]);
                        }
                    }
                }
                panic!("未能给出满秩证书，点数 {}，最大凸子集 {}", n, s.chi)
            }
        }
        self.visit(n, &s)
    }
}
fn scan_all() {
    let limit = env::args()
        .nth(1)
        .map(|s| s.parse::<usize>().unwrap())
        .unwrap_or(8);
    assert!((1..=N).contains(&limit));
    let mut scan = Scan {
        d: [[[0; N]; N]; N],
        weight: weights(90),
        count: [[0; N + 1]; N + 1],
        repeats: [0; N + 1],
        limit,
    };
    scan.visit(0, &empty());
    for i in 1..=limit {
        println!(
            "点数 {}，按凸子集上限分类 {:?}，合计 {}，更换权重 {} 次",
            i,
            &scan.count[i][1..=i],
            scan.count[i].iter().sum::<u64>(),
            scan.repeats[i]
        )
    }
}
fn main() {
    std::thread::Builder::new()
        .stack_size(32 * 1024 * 1024)
        .spawn(scan_all)
        .unwrap()
        .join()
        .unwrap()
}
