// 只用无标签三元超边寻找可直接复核的低残差重向量。
// 算法由随机信息集译码改写。只检查每组基中重量至多二的综合征。
package main

import (
	"encoding/json"
	"flag"
	"fmt"
	"math/bits"
	"math/rand"
	"os"
	"sort"
	"strconv"
	"strings"
	"sync"
)

type edge [3]int
type vector []uint64

const (
	trials  = 32
	density = 4
)

func flip(v vector, i int)     { v[i/64] ^= uint64(1) << uint(i%64) }
func bit(v vector, i int) bool { return (v[i/64]>>uint(i%64))&1 != 0 }
func words(n int) int          { return (n + 63) / 64 }

func randomEdge(n int, rng *rand.Rand) edge {
	a := rng.Intn(n)
	b := rng.Intn(n - 1)
	if b >= a {
		b++
	}
	lo, hi := a, b
	if lo > hi {
		lo, hi = hi, lo
	}
	c := rng.Intn(n - 2)
	if c >= lo {
		c++
	}
	if c >= hi {
		c++
	}
	return edge{a, b, c}
}

func generate(n int, hidden []bool, rng *rand.Rand) []edge {
	// 三点按顶点互异抽样，不同边之间允许重复。权重是似然比乘 13^3。
	weights := [4]int{0, 4225, 325, 3925}
	h := make([]edge, 0, density*n)
	for len(h) < cap(h) {
		e := randomEdge(n, rng)
		if hidden != nil {
			k := 0
			for _, v := range e {
				if hidden[v] {
					k++
				}
			}
			if rng.Intn(4225) >= weights[k] {
				continue
			}
		}
		h = append(h, e)
	}
	return h
}

func planted(n int, rng *rand.Rand) []bool {
	c := make([]bool, n)
	for {
		any := false
		for i := range c {
			c[i] = rng.Intn(25) < 13
			any = any || c[i]
		}
		if any {
			return c
		}
	}
}

func rewired(h []edge, rng *rand.Rand) []edge {
	// 对照保留每个顶点的度；固定次数交换不声称已精确混合。
	out := append([]edge(nil), h...)
	for t := 0; t < 30*len(out); t++ {
		i, j := rng.Intn(len(out)), rng.Intn(len(out))
		if i == j {
			continue
		}
		a, b := rng.Intn(3), rng.Intn(3)
		u, v := out[i][a], out[j][b]
		if u == v {
			continue
		}
		if out[i][(a+1)%3] == v || out[i][(a+2)%3] == v || out[j][(b+1)%3] == u || out[j][(b+2)%3] == u {
			continue
		}
		out[i][a], out[j][b] = v, u
	}
	return out
}

func columnBasis(n int, h []edge, rng *rand.Rand) ([]vector, int) {
	// 列的前段保存 Bz，后段保存 z。行随机化后做列消元。
	bw := words(len(h))
	width := bw + words(n)
	backing := make([]uint64, n*width)
	cols := make([]vector, n)
	for i := range cols {
		cols[i] = backing[i*width : (i+1)*width]
		flip(cols[i][bw:], i)
	}
	for j, e := range h {
		for _, v := range e {
			flip(cols[v], j)
		}
	}
	rows := rng.Perm(len(h))
	for _, v := range rng.Perm(n) {
		rows = append(rows, 64*bw+v)
	}
	rank, graphRank := 0, 0
	for j, row := range rows {
		if rank == n {
			break
		}
		pivot := rank
		for pivot < n && !bit(cols[pivot], row) {
			pivot++
		}
		if pivot == n {
			continue
		}
		cols[rank], cols[pivot] = cols[pivot], cols[rank]
		p := cols[rank]
		for i, v := range cols {
			if i == rank || !bit(v, row) {
				continue
			}
			for k, x := range p {
				v[k] ^= x
			}
		}
		rank++
		if j < len(h) {
			graphRank = rank
		}
	}
	if rank != n {
		panic("扩充单位行后仍未满秩")
	}
	return cols, n - graphRank
}

type result struct {
	Found    bool
	Trial    int
	Residual int
	Nullity  int
	Ones     int
	Witness  vector
}

func candidate(a, b vector, bw, lo, hi, threshold int) (bool, int, int) {
	w := 0
	for j := bw; j < len(a); j++ {
		w += bits.OnesCount64(a[j] ^ b[j])
	}
	if w < lo || w > hi {
		return false, 0, 0
	}
	s := 0
	for j := 0; j < bw; j++ {
		s += bits.OnesCount64(a[j] ^ b[j])
		if s > threshold {
			return false, 0, 0
		}
	}
	return true, w, s
}

func verifyWitness(h []edge, z vector) (int, int) {
	w, r := 0, 0
	for _, x := range z {
		w += bits.OnesCount64(x)
	}
	for _, e := range h {
		parity := (bit(z, e[0]) != bit(z, e[1])) != bit(z, e[2])
		if parity {
			r++
		}
	}
	return w, r
}

type seedPair struct{ i, j, score int }

func combine(cols []vector, i, j, bw, n int) vector {
	z := append(vector(nil), cols[i][bw:bw+words(n)]...)
	if j >= 0 {
		for k := range z {
			z[k] ^= cols[j][bw+k]
		}
	}
	return z
}

func refineWitness(n int, h []edge, incident [][]int, z vector, lo, hi, limit int) bool {
	// 逐边罚分：奇残差记一分，完全漏盖的三元组再罚四分。
	cost := [4]int{0, 1, 0, 5}
	count := make([]int, len(h))
	gain := make([]int, n)
	weight, res := verifyWitness(h, z)
	for i, e := range h {
		for _, v := range e {
			if bit(z, v) {
				count[i]++
			}
		}
	}
	for round := 0; round < n; round++ {
		if res <= limit {
			return true
		}
		for i := range gain {
			gain[i] = 0
		}
		for i, e := range h {
			k := count[i]
			for _, v := range e {
				if bit(z, v) {
					gain[v] += cost[k] - cost[k-1]
				} else {
					gain[v] += cost[k] - cost[k+1]
				}
			}
		}
		best, g := -1, 0
		for v, a := range gain {
			if a <= g || (weight == lo && bit(z, v)) || (weight == hi && !bit(z, v)) {
				continue
			}
			best, g = v, a
		}
		if best < 0 {
			return false
		}
		step := 1
		if bit(z, best) {
			step = -1
		}
		weight += step
		flip(z, best)
		for _, i := range incident[best] {
			res -= count[i] % 2
			count[i] += step
			res += count[i] % 2
		}
	}
	return res <= limit
}

func detect(n int, h []edge, seed int64, refine, randomOnly bool) result {
	rng := rand.New(rand.NewSource(seed))
	lo, hi, lim := (40*n+99)/100, 56*n/100, len(h)/10
	bw := words(len(h))
	zero := make(vector, bw+words(n))
	ans := result{Trial: trials, Residual: -1}
	if lo > hi {
		ans.Nullity = -1
		return ans
	}
	incident := make([][]int, n)
	if refine || randomOnly {
		for i, e := range h {
			for _, v := range e {
				incident[v] = append(incident[v], i)
			}
		}
	}
	if randomOnly {
		// 同预算消融：跳过代数候选，直接从均匀重向量开始纠错。
		_, ans.Nullity = columnBasis(n, h, rand.New(rand.NewSource(seed+5003)))
		for t := 1; t <= trials; t++ {
			for s := 0; s < 4; s++ {
				z := make(vector, words(n))
				for _, v := range rng.Perm(n)[:(48*n+50)/100] {
					flip(z, v)
				}
				if refineWitness(n, h, incident, z, lo, hi, lim) {
					wt, r := verifyWitness(h, z)
					if wt < lo || wt > hi || r > lim {
						panic("随机初值见证复验失败")
					}
					return result{true, t, r, ans.Nullity, wt, z}
				}
			}
		}
		return ans
	}
	for t := 1; t <= trials; t++ {
		cols, nullity := columnBasis(n, h, rng)
		ans.Nullity = nullity
		starts := make([]seedPair, 0, 4)
		cutoff := lim
		if refine {
			cutoff = len(h) * 2 / 5
		}
		for i, a := range cols {
			for j := -1; j < i; j++ {
				b := zero
				if j >= 0 {
					b = cols[j]
				}
				ok, w, s := candidate(a, b, bw, lo, hi, cutoff)
				if !ok {
					continue
				}
				if s > lim {
					entry := seedPair{i, j, s}
					if len(starts) < cap(starts) {
						starts = append(starts, entry)
					} else {
						starts[len(starts)-1] = entry
					}
					for k := len(starts) - 1; k > 0 && starts[k].score < starts[k-1].score; k-- {
						starts[k], starts[k-1] = starts[k-1], starts[k]
					}
					if len(starts) == cap(starts) {
						cutoff = starts[len(starts)-1].score - 1
					}
					continue
				}
				z := combine(cols, i, j, bw, n)
				wt, r := verifyWitness(h, z)
				if wt != w || r != s || wt < lo || wt > hi || r > lim {
					panic("盲测见证的逐边复验失败")
				}
				return result{true, t, s, nullity, w, z}
			}
		}
		for _, p := range starts {
			z := combine(cols, p.i, p.j, bw, n)
			if !refineWitness(n, h, incident, z, lo, hi, lim) {
				continue
			}
			wt, r := verifyWitness(h, z)
			if wt < lo || wt > hi || r > lim {
				panic("局部纠错见证复验失败")
			}
			return result{true, t, r, nullity, wt, z}
		}
	}
	return ans
}

type record struct {
	N              int    `json:"n"`
	Index          int    `json:"样本"`
	Model          string `json:"模型"`
	Found          bool   `json:"检出"`
	Attempt        int    `json:"已用基数"`
	Kernel         int    `json:"核维数"`
	Residual       int    `json:"见证残差"`
	WitnessWeight  int    `json:"见证重量"`
	HiddenWeight   int    `json:"隐藏补集重量"`
	HiddenResidual int    `json:"隐藏补集残差"`
	Oracle         bool   `json:"真实补集通过阈值"`
	Witness        []int  `json:"见证顶点,omitempty"`
}

func one(n, idx int, base int64, degreeControl, refine, randomOnly bool) []record {
	// 各模型与检测器使用独立种子。检测器从不接触生成器的标签。
	seed := base + int64(n)*1000003 + int64(idx)*1009
	prng := rand.New(rand.NewSource(seed))
	c := planted(n, prng)
	h := generate(n, c, prng)
	null := generate(n, nil, rand.New(rand.NewSource(seed+1)))
	graphs := [][]edge{h, null}
	names := []string{"种植", "均匀"}
	if degreeControl {
		graphs = append(graphs, rewired(h, rand.New(rand.NewSource(seed+2))))
		names = append(names, "保度交换")
		degrees := make([]int, n)
		for _, e := range h {
			for _, v := range e {
				degrees[v]++
			}
		}
		for _, e := range graphs[2] {
			for _, v := range e {
				degrees[v]--
			}
		}
		for _, d := range degrees {
			if d != 0 {
				panic("交换对照顶点度不一致")
			}
		}
	}
	out := make([]record, 0, len(graphs))
	for k, g := range graphs {
		d := detect(n, g, seed+10+int64(k), refine, randomOnly)
		row := record{N: n, Index: idx, Model: names[k], Found: d.Found, Attempt: d.Trial, Kernel: d.Nullity, Residual: d.Residual, WitnessWeight: d.Ones, HiddenWeight: -1, HiddenResidual: -1}
		if k == 0 {
			z := make(vector, words(n))
			for i, v := range c {
				if !v {
					flip(z, i)
				}
			}
			row.HiddenWeight, row.HiddenResidual = verifyWitness(g, z)
			row.Oracle = row.HiddenWeight >= (40*n+99)/100 && row.HiddenWeight <= 56*n/100 && row.HiddenResidual <= len(g)/10
		}
		if d.Found {
			for i := 0; i < n; i++ {
				if bit(d.Witness, i) {
					row.Witness = append(row.Witness, i)
				}
			}
		}
		out = append(out, row)
	}
	return out
}

type corpus struct {
	RandomOnly bool     `json:"仅随机初值"`
	Refine     bool     `json:"局部纠错"`
	Seed       int64    `json:"基础种子"`
	Bases      int      `json:"每图最大基数"`
	Density    int      `json:"每点边数"`
	Rows       []record `json:"样本"`
}

func main() {
	sizes := flag.String("n", "48,80,128,192,256", "顶点数，逗号分隔")
	count := flag.Int("samples", 40, "每个规模的独立图对数")
	workers := flag.Int("workers", 4, "并行工作数")
	base := flag.Int64("seed", 12060701, "盲测基础种子")
	degree := flag.Bool("degree", true, "额外生成保度交换对照")
	refine := flag.Bool("refine", false, "用最多四个低残差候选进行逐边局部纠错")
	randomOnly := flag.Bool("random-only", false, "只用随机初值进行等预算局部纠错")
	output := flag.String("out", "", "输出逐图结果 JSON")
	flag.Parse()
	if *count < 1 || *workers < 1 {
		panic("样本数和工作数须为正数")
	}
	type task struct{ n, i int }
	todo := make(chan task)
	done := make(chan []record)
	var wg sync.WaitGroup
	for w := 0; w < *workers; w++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for t := range todo {
				done <- one(t.n, t.i, *base, *degree, *refine, *randomOnly)
			}
		}()
	}
	go func() {
		for _, s := range strings.Split(*sizes, ",") {
			n, err := strconv.Atoi(s)
			if err != nil || n < 3 {
				panic("顶点数无效")
			}
			for i := 0; i < *count; i++ {
				todo <- task{n, i}
			}
		}
		close(todo)
		wg.Wait()
		close(done)
	}()
	data := corpus{Seed: *base, Bases: trials, Density: density, Refine: *refine || *randomOnly, RandomOnly: *randomOnly}
	for rs := range done {
		data.Rows = append(data.Rows, rs...)
	}
	sort.Slice(data.Rows, func(i, j int) bool {
		a, b := data.Rows[i], data.Rows[j]
		if a.N != b.N {
			return a.N < b.N
		}
		if a.Index != b.Index {
			return a.Index < b.Index
		}
		return a.Model < b.Model
	})
	type tally struct{ total, found, oracle, full int }
	totals := map[string]tally{}
	keys := []string{}
	for _, r := range data.Rows {
		k := fmt.Sprintf("%04d %s", r.N, r.Model)
		t, seen := totals[k]
		if !seen {
			keys = append(keys, k)
		}
		t.total++
		if r.Found {
			t.found++
		}
		if r.Oracle {
			t.oracle++
		}
		if r.Kernel == 0 {
			t.full++
		}
		totals[k] = t
	}
	sort.Strings(keys)
	for _, k := range keys {
		t := totals[k]
		fmt.Printf("%s：检出 %d/%d，真实见证通过 %d，满秩 %d\n", k, t.found, t.total, t.oracle, t.full)
	}
	if *output != "" {
		f, err := os.Create(*output)
		if err != nil {
			panic(err)
		}
		if err := json.NewEncoder(f).Encode(data); err != nil {
			panic(err)
		}
		if err := f.Close(); err != nil {
			panic(err)
		}
	}
}
