package main

import (
	"encoding/json"
	"math/rand"
	"os"
	"sort"
	"testing"
)

func TestColumnIdentity(t *testing.T) {
	// 覆盖行数或顶点数越过 64 位边界时的填充情况。
	for _, n := range []int{8, 17, 64, 65, 80, 129} {
		rng := rand.New(rand.NewSource(4703 + int64(n)))
		h := generate(n, nil, rng)
		cols, _ := columnBasis(n, h, rng)
		for _, v := range cols {
			z := v[words(len(h)):]
			for j, e := range h {
				parity := (bit(z, e[0]) != bit(z, e[1])) != bit(z, e[2])
				if parity != bit(v, j) {
					t.Fatalf("规模 %d 第 %d 行恒等式不一致", n, j)
				}
			}
		}
	}
}

func TestSavedWitnesses(t *testing.T) {
	// 从公开种子重建每张图，逐条超边重新计算见证；标签仅用于事后比较。
	files := []string{"blind_seed12060701.json", "blind_baseline_seed182605917.json", "blind_refined_seed182605917.json", "control_random_start_seed182605917.json"}
	for _, file := range files {
		raw, err := os.ReadFile(file)
		if err != nil {
			t.Fatal(err)
		}
		var samples corpus
		if err := json.Unmarshal(raw, &samples); err != nil {
			t.Fatal(err)
		}
		type stats struct {
			recovered, cover int
			distances        []int
		}
		results := map[int]*stats{}
		for _, r := range samples.Rows {
			if !r.Found {
				if len(r.Witness) > 0 {
					t.Fatal("未检出样本却含见证")
				}
				continue
			}
			n := r.N
			seed := samples.Seed + int64(n)*1000003 + int64(r.Index)*1009
			rng := rand.New(rand.NewSource(seed))
			c := planted(n, rng)
			h := generate(n, c, rng)
			switch r.Model {
			case "均匀":
				h = generate(n, nil, rand.New(rand.NewSource(seed+1)))
			case "保度交换":
				h = rewired(h, rand.New(rand.NewSource(seed+2)))
			case "种植":
			default:
				t.Fatal("未知模型")
			}
			z := make([]bool, n)
			for _, u := range r.Witness {
				if u < 0 || u >= n || z[u] {
					t.Fatal("见证下标无效")
				}
				z[u] = true
			}
			residual, uncovered := 0, 0
			for _, e := range h {
				ones := 0
				for _, u := range e {
					if z[u] {
						ones++
					}
				}
				residual += ones % 2
				if ones == 3 {
					uncovered++
				}
			}
			if residual != r.Residual || len(r.Witness) != r.WitnessWeight || 100*len(r.Witness) < 40*n || 100*len(r.Witness) > 56*n || 10*residual > len(h) {
				t.Fatal("重放后证书不匹配")
			}
			if r.Model != "种植" {
				continue
			}
			if results[n] == nil {
				results[n] = &stats{}
			}
			st := results[n]
			diff := 0
			for j, x := range z {
				if x == c[j] {
					diff++
				}
			}
			st.distances = append(st.distances, diff)
			if diff == 0 {
				st.recovered++
			}
			if uncovered == 0 {
				st.cover++
			}
		}
		if file == "blind_refined_seed182605917.json" {
			for _, n := range []int{80, 128, 192, 256, 384} {
				st := results[n]
				if st == nil {
					continue
				}
				sort.Ints(st.distances)
				t.Logf("规模 %d，检出 %d，原始见证即覆盖 %d，精确还原 %d，汉明误差中间顺序统计量 %d/%d", n, len(st.distances), st.cover, st.recovered, st.distances[(len(st.distances)-1)/2], st.distances[len(st.distances)/2])
			}
		}
	}
}

func TestRefinementBasin(t *testing.T) {
	// 此为带已知标签的诊断，完全独立于盲测；只接纳隐藏向量本身可过阈值的图。
	n := 384
	fractions := []int{5, 10, 15, 20, 25, 30}
	totals := make([]int, len(fractions))
	accepted, drawn := 0, 0
	for accepted < 80 {
		drawn++
		rng := rand.New(rand.NewSource(8304700 + int64(drawn)*881))
		c := planted(n, rng)
		h := generate(n, c, rng)
		z := make(vector, words(n))
		var zeros, ones []int
		for j, x := range c {
			if x {
				zeros = append(zeros, j)
			} else {
				ones = append(ones, j)
				flip(z, j)
			}
		}
		w, r := verifyWitness(h, z)
		lo, hi, lim := (40*n+99)/100, 56*n/100, len(h)/10
		if w < lo || w > hi || r > lim {
			continue
		}
		accepted++
		inc := make([][]int, n)
		for j, e := range h {
			for _, v := range e {
				inc[v] = append(inc[v], j)
			}
		}
		for i, f := range fractions {
			trial := append(vector(nil), z...)
			pairs := (f*n + 100) / 200
			ps, qs := rng.Perm(len(ones)), rng.Perm(len(zeros))
			for j := 0; j < pairs; j++ {
				flip(trial, ones[ps[j]])
				flip(trial, zeros[qs[j]])
			}
			if refineWitness(n, h, inc, trial, lo, hi, lim) {
				wt, res := verifyWitness(h, trial)
				if wt < lo || wt > hi || res > lim {
					t.Fatal("诊断见证校验失败")
				}
				totals[i]++
			}
		}
	}
	t.Logf("从 %d 张图中纳入 %d 张，置换扰动百分比 %v，单次纠错检出 %v", drawn, accepted, fractions, totals)
}

// 在完成独立盲测后重放候选生成。真值只对已经由图筛选出的候选做事后打分。
func TestBlindStartDistances(t *testing.T) {
	raw, err := os.ReadFile("blind_refined_seed182605917.json")
	if err != nil {
		t.Fatal(err)
	}
	var data corpus
	if err := json.Unmarshal(raw, &data); err != nil {
		t.Fatal(err)
	}
	type key struct {
		n        int
		detected bool
	}
	distances := map[key][]int{}
	for _, r := range data.Rows {
		n := r.N
		if r.Model != "种植" || (n != 256 && n != 384) {
			continue
		}
		seed := data.Seed + int64(n)*1000003 + int64(r.Index)*1009
		rng := rand.New(rand.NewSource(seed))
		c := planted(n, rng)
		h := generate(n, c, rng)
		bw := words(len(h))
		zero := make(vector, bw+words(n))
		rng = rand.New(rand.NewSource(seed + 10))
		best := n
		for bidx := 0; bidx < trials; bidx++ {
			cols, _ := columnBasis(n, h, rng)
			// 即使图已检出也走完 32 组基，只比较按残差筛选的四个起点。
			starts := make([]seedPair, 0, 4)
			cutoff := len(h) * 2 / 5
			for i, a := range cols {
				for j := -1; j < i; j++ {
					b := zero
					if j >= 0 {
						b = cols[j]
					}
					ok, _, s := candidate(a, b, bw, (40*n+99)/100, 56*n/100, cutoff)
					if !ok {
						continue
					}
					entry := seedPair{i, j, s}
					if len(starts) < 4 {
						starts = append(starts, entry)
					} else {
						starts[len(starts)-1] = entry
					}
					for k := len(starts) - 1; k > 0 && starts[k].score < starts[k-1].score; k-- {
						starts[k], starts[k-1] = starts[k-1], starts[k]
					}
					if len(starts) == 4 {
						cutoff = starts[3].score - 1
					}
				}
			}
			for _, s := range starts {
				z := combine(cols, s.i, s.j, bw, n)
				diff := 0
				for j, x := range c {
					if x == bit(z, j) {
						diff++
					}
				}
				if diff < best {
					best = diff
				}
			}
		}
		k := key{n, r.Found}
		distances[k] = append(distances[k], best)
	}
	for _, n := range []int{256, 384} {
		for _, hit := range []bool{true, false} {
			ds := distances[key{n, hit}]
			sort.Ints(ds)
			if len(ds) > 0 {
				t.Logf("规模 %d，盲测检出 %t，图数 %d，最接近种植补集的保留初值误差数：最小 %d，中间 %d/%d，最大 %d", n, hit, len(ds), ds[0], ds[(len(ds)-1)/2], ds[len(ds)/2], ds[len(ds)-1])
			}
		}
	}
}
