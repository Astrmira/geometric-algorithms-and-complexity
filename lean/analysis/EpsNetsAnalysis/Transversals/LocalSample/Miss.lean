module

public import EpsNetsAnalysis.Transversals.LocalSample.Exponential
public import EpsNetsAnalysis.Transversals.Shallow.Relative

@[expose] public section

namespace EpsNets3D.Transversals.LocalSample
noncomputable section
open scoped Classical
open Finset

open Prob Shallow Real
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {d m n : ℕ} {A : I → Test d} {s t u K δ : ℝ} {U : Finset I} {H : Finset (Finset I)}


def Miss (P : Law I) (H : Finset (Finset I)) (s : ℝ) (x : Word I m) : Prop :=
  ∃ S ∈ H, s ≤ mass P S ∧ panel x S = ∅

theorem miss_pool (P : Law I) (H : Finset (Finset I)) (hm : 0 < m) (hs : 0 < s) :
    (iid m P).pr (Miss P H s) * exp (m*s/64) ≤
      (both P m).avg (fun z => ((H.image (panel (pool z))).card:ℝ)) := by
  rcases H.eq_empty_or_nonempty with rfl|⟨V,hV⟩
  · simp [Miss,Law.pr]
  have w (x : Word I m) : ∃ S ∈ H, Miss P H s x → s ≤ mass P S ∧ panel x S = ∅ := by
    by_cases e : Miss P H s x
    · obtain ⟨S,t,v⟩ := e
      exact ⟨S,t,fun _ => v⟩
    exact ⟨V,hV,fun u => False.elim (e u)⟩
  choose f a h using w
  let g := fun z : Pair I m => value (1/16) (f z.1) z
  have mid : (iid m P).pr (Miss P H s) * exp (m*s/64) ≤ (both P m).avg g := by
    rw [Law.pr,←Law.avg_right,both_avg]
    apply Law.avg_le
    intro x
    by_cases b : Miss P H s x
    · rw [ite_eq_left b,one_mul]
      obtain ⟨v,q⟩ := h x b
      rw [show (m:ℝ)*s/64 = (1/2:ℝ)^2*m/(16*(1/s)) by field_simp; ring]
      apply mean_fails P x (f x) (by norm_num) (by norm_num) (by norm_num) (by positivity)
      · simpa using v
      rw [q,card_empty,Nat.cast_zero]
      exact div_pos (mul_pos (by norm_num) (by positivity)) (by positivity)
    rw [ite_eq_right b,zero_mul]
    exact sum_nonneg fun _ _ => mul_nonneg (Law.nonneg ..) (exp_pos _).le
  rw [symmetrize] at mid
  exact mid.trans (Law.avg_le _ fun z =>
    expected_pool (s:=1/16) (by norm_num) (by norm_num) H f a z)


end
end EpsNets3D.Transversals.LocalSample
