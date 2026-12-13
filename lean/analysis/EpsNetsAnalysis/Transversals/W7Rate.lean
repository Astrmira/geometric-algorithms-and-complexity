module

public import EpsNetsAnalysis.Transversals.W7

@[expose] public section

namespace EpsNets3D.Transversals
noncomputable section
open scoped Classical
open Finset

/-- 第六章 W7 的精确常数，四次根写成两次平方根。 -/
def sampleRate (r θ : ℝ) (m : ℕ) :=
  (3*(r/(4*(1-θ)))) * Real.sqrt (Real.sqrt 24) * Real.exp (1-m*θ/(4*r))

variable {s m : ℕ} {r θ : ℝ}

theorem rate_pos (rp : 0 < r) (hθ : θ < 1) (m : ℕ) : 0 < sampleRate r θ m := by
  have := sub_pos.mpr hθ
  unfold sampleRate
  positivity

theorem rate_power (rp : 0 < r) (θ : ℝ) (s m : ℕ) :
    sampleRate r θ m ^ (4*s) =
      (3^(4*s)*24^s) * ((r/(4*(1-θ)))^(4*s) * (Real.exp (4-m*θ/r))^s) := by
  have four : Real.sqrt (Real.sqrt 24) ^ 4 = 24 := by
    rw [show 4 = 2*2 by rfl,pow_mul,Real.sq_sqrt (Real.sqrt_nonneg _),
      Real.sq_sqrt (by norm_num)]
  have exponential : Real.exp (1-m*θ/(4*r)) ^ 4 = Real.exp (4-m*θ/r) := by
    rw [← Real.exp_nat_mul]
    push_cast
    congr 1
    field_simp
  unfold sampleRate
  simp only [pow_mul,mul_pow,four,exponential]
  ring

theorem rate_arithmetic (sp : 0 < s) (rp : 0 < r) (hθ : θ < 1)
    {V P : ℝ} (hp : 0 ≤ P)
    (bound : V * (Nat.factorial (4*s) : ℝ) ≤ 3^(4*s)*24^s)
    (low : P * ((1/r - θ/r)^4)^s ≤ Real.exp (-(s*(θ/r)))^m * V) :
    P ≤ (sampleRate r θ m / s)^(4*s) := by
  have fp : (0:ℝ) < Nat.factorial (4*s) := by exact_mod_cast Nat.factorial_pos _
  have fac : ((4:ℝ)*s)^(4*s) ≤ Real.exp (4*s) * (Nat.factorial (4*s) : ℝ) := by
    have h := Real.pow_div_factorial_le_exp ((4*s:ℕ):ℝ) (Nat.cast_nonneg _) (4*s)
    rw [div_le_iff₀ fp] at h
    push_cast at h
    exact h
  let c := r/(4*(1-θ))
  have gap := sub_pos.mpr hθ
  have hc : 0 < c := by unfold c;positivity
  have eq : (1/r - θ/r) * ((4:ℝ)*s) * c = s := by unfold c;field_simp
  rw [div_pow,le_div_iff₀ (by positivity),rate_power rp]
  calc
    _ = P * ((1/r - θ/r)^4)^s * ((4:ℝ)*s)^(4*s) * c^(4*s) := by
      rw [← pow_mul,mul_assoc P,mul_assoc P,← mul_pow,← mul_pow,eq]
    _ ≤ (Real.exp (-(s*(θ/r)))^m * V) *
        (Real.exp (4*s) * (Nat.factorial (4*s) : ℝ)) * c^(4*s) :=
      mul_le_mul_of_nonneg_right (mul_le_mul low fac (by positivity)
        ((by positivity : 0 ≤ P * ((1/r - θ/r)^4)^s).trans low)) (by positivity)
    _ = (V * (Nat.factorial (4*s) : ℝ)) *
        (c^(4*s) * (Real.exp (4-m*θ/r))^s) := by
      have e : Real.exp (4*s) * Real.exp (-(s*(θ/r)))^m =
          (Real.exp (4-m*θ/r))^s := by
        rw [← Real.exp_nat_mul,← Real.exp_add,← Real.exp_nat_mul]
        congr 1
        ring
      rw [← e]
      ring
    _ ≤ _ := mul_le_mul_of_nonneg_right bound (by positivity)

variable {A : Family} {S : Finset Point} {w : Point → ℝ}

/-- 独立有放回抽样的尾概率。即便遗漏事件非空，零权点也不影响概率。 -/
theorem W7_tail (va : Valid A) (hw : ∀ y ∈ S, 0 ≤ w y) (hm : (∑ x ∈ S, w x) = 1)
    (rp : 0 < r) (cover : ∀ Q ∈ A, 1/r ≤ mass S w Q)
    (hp : 0 < θ) (hθ : θ < 1) (sp : 0 < s) (m : ℕ) :
    draws S w m (miss_event A s) ≤ (sampleRate r θ m / s)^(4*s) := by
  have pos : 0 < θ/r := div_pos hp rp
  have small := div_le_div_of_nonneg_right hθ.le rp.le
  exact rate_arithmetic sp rp hθ
    (draws_nonneg S w hw _ _ fun U => by unfold miss_event; split <;> norm_num)
    (partition_bound S w hw hm (θ/r) pos s sp) (weighted_tail va hw hm cover pos small s m)

/-- 小于一的失败概率给出一个逐点权重都为正的有序样本。 -/
theorem draw_witness (hw : ∀ y ∈ S, 0 ≤ w y) (hm : (∑ x ∈ S, w x) = 1)
    (h : draws S w m (miss_event A s) < 1) :
    ∃ x : Fin m → ↥S, (∀ i, 0 < w (x i)) ∧
      packing (residual A (univ.image (sites x))) < s := by
  by_contra! bad
  apply h.not_ge
  rw [draws_expansion,← weights_total (I := Fin m) hm]
  refine sum_le_sum fun x _ => ?_
  by_cases pos : ∀ i, 0 < w (x i)
  · change weight w x ≤ weight w x * miss_event A s (univ.image (sites x))
    rw [miss_event,ite_eq_left (bad x pos),mul_one]
  push Not at pos
  obtain ⟨i,hi⟩ := pos
  have z : (∏ j, w (x j)) = 0 :=
    prod_eq_zero (mem_univ i) (le_antisymm hi (hw _ (x i).property))
  rw [weight,z,zero_mul]

/-- W7 对每个实数 0 < θ < 1、每个自然数 m 均成立。 -/
theorem W7 (va : Valid A) (hw : ∀ y ∈ S, 0 ≤ w y) (hm : (∑ x ∈ S, w x) = 1)
    (rp : 0 < r) (cover : ∀ Q ∈ A, 1/r ≤ mass S w Q)
    (hp : 0 < θ) (hθ : θ < 1) (m : ℕ) :
    ∃ x : Fin m → ↥S, (∀ i, 0 < w (x i)) ∧
      (packing (residual A (univ.image (sites x))) : ℝ) ≤ sampleRate r θ m := by
  let s := ⌊sampleRate r θ m⌋₊+1
  have sp : 0 < s := Nat.succ_pos _
  have e : sampleRate r θ m < (s:ℝ) := by
    unfold s
    rw [Nat.cast_succ]
    exact Nat.lt_floor_add_one _
  have v := rate_pos rp hθ m
  have h := W7_tail va hw hm rp cover hp hθ sp m
  have u : sampleRate r θ m / s < 1 := (div_lt_one (by positivity)).mpr e
  have f : (sampleRate r θ m / s)^(4*s) < 1 :=
    pow_lt_one₀ (by positivity) u (by omega)
  obtain ⟨x,hx,hv⟩ := draw_witness hw hm (h.trans_lt f)
  exact ⟨x,hx,(Nat.cast_le.mpr (Nat.le_of_lt_succ hv)).trans (Nat.floor_le v.le)⟩

end
end EpsNets3D.Transversals
