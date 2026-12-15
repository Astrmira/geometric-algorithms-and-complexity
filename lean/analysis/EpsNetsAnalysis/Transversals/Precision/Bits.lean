module

public import EpsNetsAnalysis.Transversals.Slice.Geometric
public import EpsNetsAnalysis.Transversals.Precision.Lower

@[expose] public section

namespace EpsNets3D.Transversals.Precision
noncomputable section
open scoped Classical
open Finset

open Real Filter Topology BinaryGrid
variable {α ρ : Type} {b m n N d q k L : ℕ} {s t u x y : ℝ}


/-- 对两种几何模型分别给出仅限数据和仅限查询的上界。 -/
theorem upper_either (h : 1 ≤ b) (T : 1 ≤ t) :
    (∀ P : Finset (ℝ × ℝ),P.Nonempty →
      ((∀ x ∈ P,ShortPair b x) → Slice.Cheap Oval.test b P t) ∧
      Slice.Cheap (Fit Oval.test (ovalBits b)) b P t) ∧
    (∀ P : Finset (ℝ × ℝ × ℝ),P.Nonempty →
      ((∀ x ∈ P,onParabola b x) → Slice.Cheap ContinuousBall3.contains b P t) ∧
      ((∀ x ∈ P,cylinder x) → Slice.Cheap (Fit ContinuousBall3.contains (ballBits b)) b P t)) :=
  ⟨fun _ n => ⟨Slice.oval_data h T n,Slice.oval_tests h T n⟩,
   fun _ n => ⟨Slice.ball_data h T n,Slice.ball_tests h T n⟩⟩

/-- 同时限制两侧时，在同一份样本上给出上下界。上界可放宽为只限制一侧。 -/
def TightAt {α ρ : Type} (R : ρ → α → Prop) (data : α → Prop) (N b : ℕ) (t : ℝ) :=
  ∃ P : Finset α,P.card=N ∧ (∀ x ∈ P,data x) ∧ Slice.Cheap R b P t ∧
    ∀ S,StrongNetAtLeast R (1/t) P S → scale N b t/1024 ≤ (S.card:ℝ)

theorem bits (p : 0 < N) (h : logarithmic N b) (T : 1 ≤ t) :
    TightAt (Fit Oval.test (ovalBits b)) (ShortPair b) N b t ∧
    TightAt (Fit ContinuousBall3.contains (ballBits b)) (onParabola b) N b t := by
  have e : 1 ≤ b := by unfold logarithmic at h; omega
  obtain ⟨⟨P,c,v,q⟩,⟨Q,d,y,r⟩⟩ := lower_both p h T
  exact ⟨⟨P,c,v,Slice.oval_tests e T (card_pos.mp (by omega)),q⟩,
    ⟨Q,d,y,Slice.ball_tests e T (card_pos.mp (by omega)) (fun x w => (y x w).1),r⟩⟩


end
end EpsNets3D.Transversals.Precision
