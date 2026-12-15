module

public import EpsNetsAnalysis.Transversals.TimeGrid.Count
public import EpsNetsAnalysis.Transversals.TimeGrid.Schedule

@[expose] public section

namespace EpsNets3D.Transversals.TimeGrid
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {a b c i j k l m n p r s t D B L T : ℕ}
  {M K W δ u v : ℝ} {F G Q : ℕ → ℕ → ℝ}

variable {A Y Z : Finset I} {f : I → ℕ} {R : I → ℕ → ℕ → ℝ}
  {w h z e : ℝ} {x y : I}


/-- 对一个固定的点族先选出每个门槛的例外集合，之后才由查询决定时刻和标记。 -/
def Split (X : Finset I) (R : I → ℕ → ℕ → ℝ) (D L : ℕ)
    (M K W : ℝ) (levels : ℕ → ℝ) (E : ℕ → Finset I) [DecidableEq I] :=
  (∀ i,E i ⊆ X) ∧
  M*(∑ i ∈ range L,((E i).card:ℝ)) ≤ 266*X.card*D ∧
  ∀ i ∈ range L,∀ (A : Finset I),A ⊆ X → ∀ (f : I → ℕ),
    Marks R f A D K W (levels i) → ∀ (w h : ℝ),0 ≤ w → 0 ≤ h → M*h ≤ W →
    Sparse f A w h → M*(A \ E i).card ≤ 261*w*D

variable [DecidableEq I] {levels : ℕ → ℝ}

theorem time (sch : Schedule D n k m T M K W δ) (w : W ≤ D)
    (g : Spaced levels L) (y : ∀ i ∈ range L,levels i ≤ D)
    (u : ∀ x ∈ X,Surface (R x) K) :
    ∃ E,Split X R D L M K W levels E := by
  have a (x) (v : x ∈ X) : Increment (low M K R x) K M :=
    ((u x v).costs sch.cap sch.base).1
  have b (x) (v : x ∈ X) : Increment (high M K R x) K M :=
    ((u x v).costs sch.cap sch.base).2
  have d : 0 ≤ δ := by rw [sch.tol];positivity
  obtain ⟨r,B,l,c,t⟩ := choose_scale a b sch.branches sch.positive d
    (sch.slack.trans sch.size) sch.layers sch.total (sch.sum X.card)
  obtain ⟨v,e,q⟩ := sch.step l
  refine ⟨fun i => outliers X R r n B M K δ (levels i),fun _ => filter_subset ..,
    v.charged g e c (sch.normalize t),?_⟩
  intro i j A s f h w₀ t d b y₀ r₀
  exact h.clean v r₀ s d b y₀ w q c (y i j)

end
end EpsNets3D.Transversals.TimeGrid
