module

public import EpsNetsAnalysis.Transversals.Remaining.CubicGreedy
public import EpsNetsAnalysis.Transversals.Remaining.FixedGirth

@[expose] public section
namespace EpsNets3D.Transversals.LongGap
open Finset
open scoped Classical
noncomputable section

variable {g h : ℕ} {V E : Type} [Fintype V] [Fintype E]

def raised (n h : ℕ) := max h ((n+3)/4)

theorem adjust (G : Cubic V E) (l : ∀ e, G.left e ≠ G.right e)
    (u : Has G h) : Has G (raised (Fintype.card V) h) := by
  rcases le_total ((Fintype.card V+3)/4) h with a|b
  · rwa [raised,max_eq_left a]
  obtain ⟨x,k,d⟩ := greedy G l
  rw [raised,max_eq_right b]
  exact ⟨x,k,by omega⟩

theorem linear_gap (G : Cubic V E) (t : 4 ≤ g) (y : 0 < h) (d : h ≤ Fintype.card V)
    (l : ∀ e, G.left e ≠ G.right e) :
    let h' := raised (Fintype.card V) h
    let m := totalPer g*h'
    let w := targetPer g*h'
    0 < m ∧ m ≤ totalPer g*Fintype.card V ∧
      Fintype.card (Vars V E h' g) = m ∧ Fintype.card (Checks V E h' g) = m ∧
      massRatio g * m = w ∧
      ∃ A : Tri (Vars V E h' g) (Checks V E h' g), Uniform A g ∧
        baseline g * m ≤ minimum A w ∧
        (Has G h → (minimum A w:ℚ) ≤ easyRatio g * m) ∧
        (cubicNo G h → hardRatio g * m ≤ minimum A w) := by
  intro h' m w
  have b : h ≤ h' := le_max_left _ _
  obtain ⟨_,_,_,_,_,_,p,u,v,e,A,z,f,i,j⟩ :=
    fixed_girth G t (y.trans_le b) (by unfold h' raised;omega)
  refine ⟨p,Nat.mul_le_mul_left _ (by unfold h' raised;omega),u,v,e,A,z,f,fun q =>
    i (adjust G l q),?_⟩
  rintro ⟨k,r,a⟩
  exact j ⟨k,r,by omega⟩

end
end EpsNets3D.Transversals.LongGap
