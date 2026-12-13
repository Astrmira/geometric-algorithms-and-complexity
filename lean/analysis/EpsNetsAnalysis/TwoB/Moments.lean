module

public import EpsNetsAnalysis.TwoB.Half

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [Fintype X] [Fintype V]


def atRow (E : V → Finset X) (x : X) := univ.filter (fun i => x ∈ E i)

/-- 只用超边大小、两列共度、行度上界和整体关联数。 -/
structure Dense (E : V → Finset X) (r : ℕ) : Prop where
  unif : ∀ i, (E i).card = r
  lin : ∀ i j, i ≠ j → (E i ∩ E j).card ≤ 1
  cap : ∀ x, (atRow E x).card ≤ 2^r
  total : 2^r * Fintype.card X ≤ 2*r * Fintype.card V

def deg (E : V → Finset X) (S : Finset X) (x : X) : ℝ :=
  ∑ i ∈ atRow E x, miss (E i) S

def weights (E : V → Finset X) (S : Finset X) (x : X) : ℝ :=
  (1/32) * deg E S x

def gain (w : X → ℝ) : ℝ := ∑ x, (w x - 2 * (w x)^2)

variable {E : V → Finset X} {r : ℕ}

omit [Fintype X] in
theorem weights_nonneg (E : V → Finset X) (S : Finset X) (x : X) : 0 ≤ weights E S x :=
  mul_nonneg (by norm_num) (sum_nonneg fun _ _ => miss_ge _ _)

theorem gain_le (w : X → ℝ) : gain w ≤ Fintype.card X := by
  have h (x : X) (_ : x ∈ univ) : w x - 2*(w x)^2 ≤ 1 := by
    nlinarith [sq_nonneg (w x - 1/4)]
  simpa [gain] using sum_le_card_nsmul univ _ 1 h

omit [Fintype X] in
theorem sum_deg (E : V → Finset X) (S R : Finset X) :
    (∑ x ∈ R, deg E S x) = ∑ i, (E i ∩ R).card * miss (E i) S := by
  simp only [deg,atRow,sum_filter]
  rw [sum_comm]
  refine sum_congr rfl fun i _ => ?_
  rw [← sum_filter, show R.filter (fun x => x ∈ E i) = E i ∩ R by
    ext x; simp [and_comm]]
  simp

theorem Dense.sum_deg (h : Dense E r) (S : Finset X) :
    (∑ x, deg E S x) = ∑ i, (r:ℝ) * miss (E i) S := by
  simp [TwoB.sum_deg, h.unif]

theorem Dense.avg_total (h : Dense E r) :
    (Fintype.card X : ℝ) / 2 ≤ avg (fun S => ∑ x, deg E S x) := by
  simp only [h.sum_deg,avg_sum,avg_mul,avg_miss,h.unif,sum_const,card_univ,nsmul_eq_mul]
  have e : (2:ℝ)^r * Fintype.card X ≤ 2*r * Fintype.card V := by
    exact_mod_cast h.total
  field_simp
  linarith

theorem Dense.pair (h : Dense E r) (i j : V) :
    avg (fun S => miss (E i) S * miss (E j) S) ≤
      (if i = j then 1/(2:ℝ)^r else 0) + 2/(2^r*2^r) := by
  by_cases e : i = j
  · simp only [e,↓reduceIte,avg_pair,union_idempotent,h.unif]
    exact le_add_of_nonneg_right (by positivity)
  · rw [ite_eq_right e,zero_add]
    exact avg_pair_le (h.unif i) (h.unif j) (h.lin i j e)

theorem Dense.avg_sq (h : Dense E r) (x : X) :
    avg (fun S => (deg E S x)^2) ≤ 3 := by
  let I := atRow E x
  have c : (I.card : ℝ) ≤ (2:ℝ)^r := by exact_mod_cast h.cap x
  have one (i : V) (hi : i ∈ I) :
      (∑ j ∈ I, avg (fun S => miss (E i) S * miss (E j) S)) ≤
        1/(2:ℝ)^r + I.card * (2/(2^r*2^r)) := by
    have p := sum_le_sum (s := I) (fun j _ => h.pair i j)
    simpa [sum_add_distrib,hi] using p
  simp only [deg,sq,sum_mul_sum,avg_sum]
  have p := sum_le_sum (s := I) one
  simp only [sum_const, nsmul_eq_mul] at p
  refine le_trans p ?_
  calc
    _ ≤ (2:ℝ)^r * (1/2^r + 2^r * (2/(2^r*2^r))) := by gcongr
    _ = 3 := by field_simp; ring

/-- 二阶矩直接控制总收益，不要求抽样后各点的度数集中。 -/
theorem Dense.avg_gain (h : Dense E r) :
    (Fintype.card X : ℝ) / 128 ≤ avg (fun S => gain (weights E S)) := by
  have a := h.avg_total
  rw [avg_sum] at a
  have b := sum_le_card_nsmul univ _ 3 (fun x _ => h.avg_sq x)
  rw [card_univ,nsmul_eq_mul] at b
  simp only [gain,weights,mul_pow,avg_sum,avg_sub,avg_mul,sum_sub_distrib,← mul_sum]
  linarith

end
end EpsNets3D.TwoB
