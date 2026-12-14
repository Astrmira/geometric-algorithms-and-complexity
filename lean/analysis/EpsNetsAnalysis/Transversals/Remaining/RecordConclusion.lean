module

public import EpsNetsAnalysis.Transversals.Remaining.RecordReduce

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

open Prob Nav Terminal

variable {I J : Type} [Fintype I] {p : Law I} {R : I → J → Prop}

variable [Fintype J] {q : ℝ}

theorem Spatial.small (s : Spatial R) (h : Rich R p q) (b : opt R ≤ 5) :
    (opt R:ℝ)*q < 122/25 := by
  by_cases n : opt R = 0
  · rw [n];norm_num
  have x : (opt R:ℝ) ≤ 5 := by exact_mod_cast b
  have y : 0 ≤ (opt R:ℝ) := by positivity
  by_cases a : q ≤ 3/4
  · nlinarith [mul_le_mul_of_nonneg_left a y]
  have d : (opt R:ℝ) ≤ 4 := by exact_mod_cast s.four h (lt_of_not_ge a)
  linarith [mul_le_mul_of_nonneg_left (h.one (Nat.pos_of_ne_zero n)) y]

theorem Spatial.first (s : Spatial R) (samp : Sampling R false) : FirstBound R := by
  intro p hi q _ b
  by_cases j : opt R ≤ 5
  · linarith [s.small b j]
  have lo : 6 ≤ opt R := by omega
  by_contra! g
  have e : threshold false (opt R) ≤ q := by
    simp only [threshold,Bool.false_eq_true,ite_false]
    rw [div_le_iff₀ (by have hp : (0:ℝ) < opt R := Nat.cast_pos.mpr (show 0 < opt R by omega); positivity)]
    linarith
  have u := b.mono e
  exact sample_excluded false lo hi (samp lo hi p u) (preliminary (threshold_pos false (by omega)) u)

theorem Spatial.refined (s : Spatial R) (hi : opt R ≤ 12) (samp : Sampling R true)
    (res : ∀ S, Sampling (subtable R S) false) (b : Rich R p q) : (opt R:ℝ)*q < 122/25 := by
  by_cases j : opt R ≤ 5
  · exact s.small b j
  have lo : 6 ≤ opt R := by omega
  by_contra! g
  have e : threshold true (opt R) ≤ q := by
    simp only [threshold,ite_true]
    rw [div_le_iff₀ (by have hp : (0:ℝ) < opt R := Nat.cast_pos.mpr (show 0 < opt R by omega); positivity)]
    linarith
  have u := b.mono e
  have x := threshold_pos true (show 0 < opt R by omega)
  have fst (S : Finset I) : FirstBound (subtable R S) := (s.residual S).first (res S)
  exact sample_excluded true lo hi (samp lo hi p u) (completion (u.solvable x) hi x u fst)

theorem Spatial.upper [Nonempty J] (s : Spatial R) (hi : opt R ≤ 12) (ok : Solvable R)
    (samp : Sampling R true) (res : ∀ S, Sampling (subtable R S) false) :
    gap R < 122/25 := by
  obtain ⟨w,f,h⟩ := ok.optimal
  have x := zero_lt_one.trans_le ok.one
  let d : Law I := ⟨fun i => w i / lp R,fun i => div_nonneg (f.lo _) x.le,
    by rw [← sum_div,h,div_self x.ne']⟩
  have g : Rich R d (1 / lp R) := by
    intro j
    change 1 / lp R ≤ ∑ i ∈ univ.filter (fun i => R i j), w i / lp R
    rw [← sum_div]
    exact div_le_div_of_nonneg_right (f.hit j) x.le
  simpa [gap,div_eq_mul_inv] using s.refined hi samp res g

end
end EpsNets3D.Transversals.Records
