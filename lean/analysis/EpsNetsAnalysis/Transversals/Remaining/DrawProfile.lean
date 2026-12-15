module

public import EpsNetsAnalysis.Transversals.Remaining.DrawSeparate
public import EpsNetsAnalysis.Transversals.Remaining.DrawHeight

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open MeasureTheory

def profile (t s : ℕ) (x : ℝ) :=
  (2 + (facet (s+t) (s-1) x + facet (s+t) (s-2) x)/2) / ((s+t).choose s:ℝ)

theorem ct_profile (t s : ℕ) : Continuous (profile t s) :=
  (continuous_const.add (((ct_facet _ _).add (ct_facet _ _)).div_const _)).div_const _

theorem profile_eq (p : Law I) {v : I → Space 3} (b : Selector v) (t s : ℕ) :
    (iid p (Fin (s+t))).avg (fun x =>
      (2 + (facets b x (s-1)+facets b x (s-2))/2)/((s+t).choose s:ℝ)) =
    (iid p (Fin 3)).avg (fun y => profile t s (halfmass p b y).val) := by
  simp only [profile,div_eq_mul_inv,Law.avg_add,Law.avg_const,Law.avg_right,
    facets_avg,Fintype.card_fin]

variable {v : Cloud I} {b : Frame v} {μ : Measure ℝ}

theorem Samples.sep (h : Samples v b p μ) (gp : Regular v) (eu : Euler3)
    (t s : ℕ) (ht : 2 ≤ t) (hs : 3 ≤ s) :
    Tendsto (fun n => separation (divided p n) (v n) t s) rising (𝓝 (avg μ (profile t s))) := by
  let m := s+t
  let d : ℝ := (m.choose s:ℝ)
  have pos : 0 < d := Nat.cast_pos.mpr (Nat.choose_pos (by unfold m;omega))
  let f (n) (x : Fin m → Copies I n) := countCuts (v n ∘ x) s /d
  let g (n) (x : Fin m → Copies I n) :=
    (2 + (facets (b n) x (s-1)+facets (b n) x (s-2))/2)/d
  have u : Tendsto (fun n => (iid (divided p n) (Fin m)).avg (g n)) rising
      (𝓝 (avg μ (profile t s))) :=
    (h _ (ct_profile t s)).congr' (Eventually.of_forall fun n =>
      (profile_eq (divided p n) (b n) t s).symm)
  have a (n) (x : Fin m → Copies I n) (z : Function.Injective x) : f n x = g n x := by
    have q := eu (v n ∘ x) (general_tuple (gp n) z) (by simp [m];omega) ((b n).map x)
      s (by omega) (by simp [m];omega)
    unfold f g
    rw [q]
    simp [cardTriangle,recompute,show s ≠ 1 by omega]
  have r (n) (x : Fin m → Copies I n) :
      |f n x - g n x| ≤ (d+2+2*m.choose 3)/d := by
    have c := count_range (v n ∘ x) s
    have l := facets_bounds (b n) x (s-1)
    have w := facets_bounds (b n) x (s-2)
    rw [Fintype.card_fin] at c l w
    unfold f g
    rw [← sub_div,abs_div,abs_of_pos pos]
    apply div_le_div_of_nonneg_right _ pos.le
    rw [abs_le]
    unfold d
    constructor <;> linarith [Nat.cast_nonneg (α:=ℝ) (m.choose s),Nat.cast_nonneg (α:=ℝ) (m.choose 3)]
  refine (transfer p (M:=(d+2+2*m.choose 3)/d) (f:=f) (g:=g)
    (by positivity) a r u).congr' (Eventually.of_forall fun n => ?_)
  simp only [f,div_eq_mul_inv,Law.avg_right]
  rw [cut_mean (divided p n) (v n) (s:=s) (t:=t) (Fintype.card_fin m)]
  change d * _ * d⁻¹ = _
  field_simp

end
end EpsNets3D.Transversals.Records
