module

public import EpsNetsAnalysis.Transversals.Shell.SpecialCost
public import EpsNetsAnalysis.Transversals.ShortWindows.Few

@[expose] public section

namespace EpsNets3D.Transversals.Shell
noncomputable section
open scoped Classical
open Finset

open Real Ladder
variable {I J : Type} {X A : Finset I} {x y z t a : ℝ}
  {l r ξ δ ι : ℤ} {b i j n m D : ℕ} {s σ τ : Bool}
  {g Y : I → ℝ}

variable {S : Finset I} {p q : I} {f : I → ℕ}

variable {K W h L₀ : ℝ}

variable {k : Key} {K₀ : ℝ}

open CurveOrder Shallow
variable {G A₀ : J → Finset I} {X₀ Y₀ : I → ℝ} {times : J → I → ℕ}
  {o a₀ : J → ℝ} {z₀ : J → ℤ} {B : J → Branch b} {T : Finset J}
  {d P₀ L N : ℕ} {P : I → Test d} {M W₀ w : ℝ} {Y₁ : ℕ → Finset J}

variable [Fintype I] [DecidableEq I] [DecidableEq J]


def windowFee (d b L : ℕ) (M w h u : ℝ) :=
  M*(L*(2*w*u*h*ShortWindows.rate d b))

theorem few (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (p₀ : 0 < D) (l : 0 < w) (h₀ : 0 < h)
    (c : ShortWindows.slack (length b) P₀ D ≤ h)
    (u : 0 < W₀)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧
      (((A₀ j).image (times j)).card:ℝ) ≤ W₀) :
    TimeGrid.Budget G Y₁ L M (windowFee d b L M w h W₀*X.card) := by
  apply TimeGrid.Budget.constant (C:=2*w*W₀*h*(ShortWindows.rate d b*X.card))
  · exact fun i t => ShortWindows.few_times
      ((v i t).windows p₀ e m dim (s i t) c) l u h₀ (y i t)
  exact le_of_eq (by unfold windowFee;ring)

theorem irregular (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (p₀ : 0 < D) (l : 0 < w) (h₀ : 0 < h)
    (c : ShortWindows.slack (length b) P₀ D ≤ h)
    (u : 0 < K₀) (a : log X.card ≤ D)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ∀ p ∈ A₀ j,
      small X Y σ (rough b ι) (deep b ι) K₀ (a₀ j) (times j p)) :
    TimeGrid.Budget G Y₁ L M
      (windowFee d b L M w h (Drops.allowance 6 D K₀)*X.card) := by
  apply few dim e m p₀ l h₀ c (by unfold Drops.allowance;positivity) s v
  intro i r j t
  refine ⟨(y i r j t).1,?_⟩
  apply losses (a:=a₀ j) (σ:=σ) (Y:=Y) u (Nat.cast_nonneg D) a (clock b ι)
  intro n z
  obtain ⟨p,g,rfl⟩ := mem_image.mp z
  exact (y i r j t).2 p g

end
end EpsNets3D.Transversals.Shell
