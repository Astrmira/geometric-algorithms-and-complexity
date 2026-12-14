module

public import EpsNetsAnalysis.Transversals.Shell.Few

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


theorem regular (dim : 4 ≤ d) (e : 0 < b) (m : X.card ≤ 2^P₀)
    (r : Cross.Regime N D L M K W w h) (u : X.card ≤ N)
    (c : ShortWindows.slack (length b) P₀ D ≤ h)
    (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Strict P (G j))
    (v : ∀ i ∈ range L,ShortWindows.Placement X (Y₁ i) G A₀ g X₀ Y₀ o times B D)
    (y : ∀ i ∈ range L,∀ j ∈ Y₁ i,2^i/w ≤ (A₀ j).card ∧ ((G j).card:ℝ) ≤ 2*2^i ∧
      ∀ p ∈ A₀ j,Aligned X (G j) Y g b (z₀ j) (o j) (a₀ j) ι σ τ (times j p) p ∧
        ¬event X Y b ι σ K (times j p) p) :
    TimeGrid.Budget G Y₁ L M (ShortWindows.lateFee d b w*X.card*D^2) := by
  apply ShortWindows.late (z:=g) (z':=fun x => -Y x) r u e m c dim s (mesh X Y g σ τ b ι)
  intro i t
  refine ⟨A₀,times,B,X₀,Y₀,g,o,v i t,?_⟩
  intro j m
  obtain ⟨q,a,b⟩ := y _ t _ m
  exact ⟨q,a,walk e (fun _ l => ((v i t).place _ m _ l).2.1)
    (fun _ l => (b _ l).1) (fun _ l => (b _ l).2)⟩

end
end EpsNets3D.Transversals.Shell
