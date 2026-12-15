module

public import EpsNetsAnalysis.Transversals.Remaining.DrawSub
public import EpsNetsAnalysis.Transversals.Remaining.DrawPlaneLimit
public import EpsNetsAnalysis.Transversals.Remaining.DrawDefect
public import EpsNetsAnalysis.Transversals.Remaining.DrawCut

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open Prob Nav Terminal FreeSites Filter Topology
variable {A B C I J : Type} [Fintype A] [Fintype B] [Fintype C] [Fintype I]
  {R : I → J → Prop} {p : Law I}

open MeasureTheory
variable {v : Cloud I} {b : Frame v} {μ : Measure ℝ}

omit [Fintype I] in
theorem points_num {w : I → Space 3} {x : A → I} (j : Function.Injective x) :
    (points w (support x)).card = (points (w ∘ x) univ).card := by
  rw [points_same j,card_image_of_injective _ j]

omit [Fintype I] in
theorem points_max (w : I → Space 3) (x : A → I) :
    (points w (support x)).card ≤ Fintype.card A :=
  (card_le_card (points_sub ..)).trans (card_image_le.trans (by simp))

theorem Samples.height_all (h : Samples v b p μ) (gp : Regular v) (eu : Euler3) :
    ∀ m : ℕ, 4 ≤ m → Tendsto (fun n => fixedHeights (divided p n) (v n) m)
      rising (𝓝 (vertices μ m)) := by
  intro m l
  let g (n : ℕ) (x : Fin m → Copies I n) := 2 + facets (b n) x 0/2
  have u : Tendsto (fun n => (iid (divided p n) (Fin m)).avg (g n)) rising
      (𝓝 (vertices μ m)) := by
    have d (n) : (iid (divided p n) (Fin m)).avg (g n) =
        (iid (divided p n) (Fin 3)).avg
          (fun x => hull m (halfmass (divided p n) (b n) x).val) := by
      simp only [g,hull,div_eq_mul_inv,Law.avg_add,Law.avg_const,Law.avg_right,
        facets_avg,Fintype.card_fin]
    exact (h _ (ct_hull m)).congr' (Eventually.of_forall fun n => (d n).symm)
  let f (n : ℕ) (x : Fin m → Copies I n) := ((points (v n) (support x)).card:ℝ)
  have a (n) (x : Fin m → Copies I n) (z : Function.Injective x) : f n x = g n x := by
    have q := eu (v n ∘ x) (general_tuple (gp n) z) (by simp;omega) ((b n).map x)
      1 le_rfl (by simp;omega)
    unfold f g
    rw [points_num z,← ways_one,q]
    simp [cardTriangle,recompute]
  have r (n) (x : Fin m → Copies I n) :
      |f n x - g n x| ≤ (m:ℝ)+2+m.choose 3 := by
    have t : 0 ≤ f n x := Nat.cast_nonneg _
    have w : f n x ≤ (m:ℝ) := by
      have r : (points (v n) (support x)).card ≤ m :=
        by simpa using points_max (v n) x
      unfold f;exact_mod_cast r
    have e := facets_bounds (b n) x 0
    rw [Fintype.card_fin] at e
    unfold g
    rw [abs_le]
    constructor <;> linarith [Nat.cast_nonneg (α:=ℝ) m,Nat.cast_nonneg (α:=ℝ) (m.choose 3)]
  refine (transfer p (M:=(m:ℝ)+2+m.choose 3) (f:=f) (g:=g) (by positivity) a r u).congr' (Eventually.of_forall fun n => ?_)
  exact sample_product (divided p n) m (fun S => ((points (v n) S).card:ℝ))

theorem Samples.height (h : Samples v b p μ) (gp : Regular v) (eu : Euler3) :
    Heights v p μ := fun m hm _ => h.height_all gp eu m (by omega)

end
end EpsNets3D.Transversals.Records
