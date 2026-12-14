module

public import EpsNetsAnalysis.Transversals.Navigation.Core
public import Mathlib.MeasureTheory.Integral.Bochner.Basic

@[expose] public section
namespace EpsNets3D.Transversals.IntervalCheck
noncomputable section
open Finset

def basis (d i : ℕ) (x : ℝ) := x^i * (1-x)^(d-i) * d.choose i

def value (d : ℕ) (c : ℕ → ℝ) (x : ℝ) :=
  ∑ i ∈ range (d+1), basis d i x * c i

theorem norm (d : ℕ) (x : ℝ) : ∑ i ∈ range (d+1), basis d i x = 1 := by
  unfold basis
  rw [← add_pow,add_sub_cancel,one_pow]

theorem upper {d : ℕ} {x b : ℝ} {c : ℕ → ℝ} (hx : 0 ≤ x) (hy : x ≤ 1)
    (hc : ∀ i ≤ d, c i ≤ b) : value d c x ≤ b := by
  have nn : 0 ≤ 1-x := by linarith
  calc
    _ ≤ ∑ i ∈ range (d+1), basis d i x*b := by
      refine sum_le_sum fun i hi => ?_
      exact mul_le_mul_of_nonneg_left (hc i (Nat.le_of_lt_succ (mem_range.mp hi)))
        (by unfold basis; positivity)
    _ = _ := by rw [← sum_mul,norm,one_mul]

-- n 为偶数，最后一个闭区间必须包含 1/2。上界 b 对全部单元相同。
structure Grid (n d : ℕ) (Y : ℝ → ℝ) (b : ℝ) : Prop where
  positive : 0 < n
  even : 2*(n/2) = n
  cells : ∀ i : ℕ, i < n/2 → ∃ c : ℕ → ℝ, (∀ j ≤ d, c j ≤ b) ∧
    ∀ x : ℝ, 0 ≤ x → x ≤ 1 → Y ((i+x)/n) = value d c x

theorem interval {n d : ℕ} {Y : ℝ → ℝ} {b x : ℝ} (cert : Grid n d Y b)
    (lo : 0 ≤ x) (hi : x ≤ 1/2) : Y x ≤ b := by
  have hn := cert.positive
  have he := cert.even
  have h : 0 < (n:ℝ) := by positivity
  have half : 2*↑(n/2:ℕ) = (n:ℝ) := by exact_mod_cast he
  have max : ↑n*x ≤ (↑(n/2:ℕ):ℝ) := by nlinarith
  let k := ⌊(n:ℝ)*x⌋₊
  have low : (k:ℝ) ≤ n*x := Nat.floor_le (by positivity)
  have high : (n:ℝ)*x < k+1 := Nat.lt_floor_add_one _
  let i := min k (n/2-1)
  have li : i < n/2 := by unfold i; omega
  have p : (i:ℝ) ≤ k := by exact_mod_cast min_le_left k (n/2-1)
  have u : i = k ∨ i+1 = n/2 := by unfold i; omega
  have low' : 0 ≤ (n:ℝ)*x-i := by linarith
  have high' : (n:ℝ)*x-i ≤ 1 := by
    rcases u with e|e
    · rw [e]; linarith
    · have f : (i:ℝ)+1 = ↑(n/2:ℕ) := by exact_mod_cast e
      linarith
  obtain ⟨c,cb,expansion⟩ := cert.cells i li
  have a := expansion _ low' high'
  rw [add_sub_cancel, mul_div_cancel_left₀ _ h.ne'] at a
  exact a.le.trans (upper low' high' cb)


open MeasureTheory

-- 以概率测度直接积分。允许连续的侧质量分布，各项只需可积。
theorem impossible {n d : ℕ} {Y : ℝ → ℝ} {b : ℝ}
    (cert : Grid n d Y b) (neg : b < 0)
    {Ω : Type} [MeasurableSpace Ω] (μ : Measure Ω) [IsProbabilityMeasure μ]
    (X : Ω → ℝ) (support : ∀ x, 0 ≤ X x ∧ X x ≤ 1/2)
    {J : Type} (S : Finset J) (w : J → ℝ) (ramp : J → Ω → ℝ) (initial : Ω → ℝ)
    (hi : Integrable initial μ) (hi' : ∀ j ∈ S, Integrable (ramp j) μ)
    (pos : ∀ j ∈ S, 0 ≤ w j) (valid : ∀ j ∈ S, 0 ≤ ∫ x, ramp j x ∂μ)
    (expect : ∀ x, Y (X x) = initial x + ∑ j ∈ S, w j * ramp j x)
    (cost : 0 ≤ ∫ x, initial x ∂μ) : False := by
  let f := fun j x => w j * ramp j x
  have int (j) (hj : j ∈ S) : Integrable (f j) μ := (hi' j hj).const_mul _
  have hs := integrable_finsetSum S int
  have le : ∫ x, initial x + ∑ j ∈ S, f j x ∂μ ≤ ∫ _ : Ω, b ∂μ := by
    apply integral_mono (hi.add hs) (integrable_const _)
    intro x
    change initial x + ∑ j ∈ S, w j * ramp j x ≤ b
    rw [← expect]
    exact interval cert (support x).1 (support x).2
  rw [integral_add hi hs,integral_finsetSum S int,integral_const] at le
  have p : 0 ≤ ∑ j ∈ S, ∫ x, f j x ∂μ := by
    refine sum_nonneg fun j hj => ?_
    unfold f
    rw [integral_const_mul]
    exact mul_nonneg (pos j hj) (valid j hj)
  simp only [probReal_univ,one_smul] at le
  exact neg.not_ge ((add_nonneg cost p).trans le)

end
end EpsNets3D.Transversals.IntervalCheck
