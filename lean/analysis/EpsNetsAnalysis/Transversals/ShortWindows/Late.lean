module

public import EpsNetsAnalysis.Transversals.ShortWindows.Net
public import EpsNetsAnalysis.Transversals.Cross.Integrated

@[expose] public section

namespace EpsNets3D.Transversals.ShortWindows
noncomputable section
open scoped Classical
open Finset

open Real Occurrences
variable {I J : Type} {D L i j a b d s p : ℕ} {x y w t h r : ℝ}
  {X A : Finset I} {Y : Finset J} {S : J → Finset I}

open CurveOrder Shallow
variable {g t₀ : I → ℝ} {F : J → Finset I} {times : J → I → ℕ}
  {origin : J → ℝ} {B : J → Branch b} {X₀ Y₀ : I → ℝ} {P : I → Test d} {u : I} {c : J}


variable [DecidableEq I] [DecidableEq J] [Fintype I]
  {α β γ ζ : Type} {R : ℕ → I → α} {H : ℕ → I → β}
  {U : ℕ → I → γ} {V : ℕ → I → ζ} {z z' : I → ℝ}
  {q K M W : ℝ} {N : ℕ} {Y₁ : ℕ → Finset J}

def lateFee (d b : ℕ) (q : ℝ) := Cross.rate d q (rate d b)

/-- 由任意平移的二进刻度及枝的单调性提供短窗网，再直接使用分区积分估计。 -/
theorem late (r : Cross.Regime N D L M K W q h) (m : X.card ≤ N) (e : 0 < b)
    (a : X.card ≤ 2^p) (l : slack (length b) p D ≤ h)
    (dim : 4 ≤ d) (s : ∀ i ∈ range L,∀ j ∈ Y₁ i,Shallow.Strict P (S j))
    (u : Cross.Mesh X R H U V)
    (data : ∀ i ∈ range L,∃ (A : J → Finset I) (f : J → I → ℕ) (B : J → Branch b)
      (X₀ Y₀ g : I → ℝ) (o : J → ℝ),Placement X (Y₁ i) S A g X₀ Y₀ o f B D ∧
        ∀ j ∈ Y₁ i,2^i/q ≤ (A j).card ∧ ((S j).card:ℝ) ≤ 2*2^i ∧
          Cross.Walk X R H U V z z' D K (f j) (A j) (S j)) :
    TimeGrid.Budget S Y₁ L M (lateFee d b q*X.card*D^2) := by
  have y : 0 < D := by exact_mod_cast r.nonempty
  apply Cross.integrated (z:=z) (z':=z') r m dim s (rate_pos d b).le u
  intro i m
  obtain ⟨A,f,B,X₀,Y₀,g,o,c,t⟩ := data i m
  exact ⟨A,f,c.windows y e a dim (s i m) l,t⟩

end
end EpsNets3D.Transversals.ShortWindows
