module

public import EpsNetsAnalysis.Transversals.Remaining.DrawCollision

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

def errorRate (A : Type) [Fintype A] (n : ℕ) := (Fintype.card A : ℝ)^2 * (1/((n:ℝ)+1))

theorem goes_down (A : Type) [Fintype A] : Tendsto (errorRate A) rising (𝓝 0) := by
  have e : Tendsto (fun n : ℕ => (1:ℝ) / ((n:ℝ)+1)) atTop (𝓝 0) :=
    tendsto_one_div_add_atTop_nhds_zero_nat
  unfold errorRate
  simpa only [mul_zero] using ((e.mono_left rising_le).const_mul ((Fintype.card A:ℝ)^2))

variable [DecidableEq A]

theorem under_good (p : Law I) (n : ℕ) (M : ℝ) {f g : (A → Copies I n) → ℝ}
    (a : ∀ x, Function.Injective x → f x ≤ g x) (b : ∀ x, f x - g x ≤ M) (e : 0 ≤ M) :
    (iid (divided p n) A).avg f ≤ (iid (divided p n) A).avg g + M*errorRate A n := by
  let d := iid (divided p n) A
  have h (x : A → Copies I n) : f x ≤ g x + M*flag (¬Function.Injective x) := by
    by_cases z : Function.Injective x
    · simpa [flag,z] using a x z
    · simp [flag,z]
      linarith [b x]
  have k := d.avg_le h
  rw [Law.avg_add,Law.avg_mul] at k
  exact k.trans (add_le_add_right (mul_le_mul_of_nonneg_left (bad_injection p n A) e) _)

theorem transfer (p : Law I) {f g : ∀ n : ℕ, (A → Copies I n) → ℝ}
    {M : ℝ} (e : 0 ≤ M)
    (a : ∀ n x, Function.Injective x → f n x = g n x)
    (b : ∀ n x, |f n x - g n x| ≤ M) {z : ℝ}
    (h : Tendsto (fun n => (iid (divided p n) A).avg (g n)) rising (𝓝 z)) :
    Tendsto (fun n => (iid (divided p n) A).avg (f n)) rising (𝓝 z) := by
  have u := (goes_down A).const_mul M
  rw [mul_zero] at u
  have L := h.sub u
  have H := h.add u
  rw [sub_zero] at L
  rw [add_zero] at H
  refine L.squeeze H (fun n => ?_) (fun n => ?_)
  · apply sub_le_iff_le_add.mpr
    exact under_good p n _ (fun x t => (a n x t).symm.le)
      (fun x => by linarith [(abs_le.mp (b n x)).1]) e
  · exact under_good p n _ (fun x t => (a n x t).le) (fun x => (abs_le.mp (b n x)).2) e

end
end EpsNets3D.Transversals.Records
