module

public import EpsNetsAnalysis.Transversals.Budget16.Finite
public import EpsNetsAnalysis.Transversals.Column16.Finite
public import EpsNetsAnalysis.Transversals.Precision16.Linear

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

open Fusion16

/-- 在全部点数上取上确界时，有限二进制样本的下界仍以实际吻数为预算。 -/
theorem explicit (p : 1 ≤ k) (q : k ≤ h) (e : 20*h+2 ≤ d) :
    (h:ℝ)*(k+3)/8 ≤ worst d (kappa d) := by
  obtain ⟨P,i,v,_,_,z⟩ := Dyadic16.source p q e
  let _ : Nonempty (Dyadic16.Rows h k) := Fintype.card_pos_iff.mp (Dyadic16.positive (p.trans q) p)
  exact z.trans (le_csSup (bounded d _) (member i v (single_le v)))

theorem prescribed (p : 1 ≤ k) :
    (k:ℝ)*(k+3)/8 ≤ worst (20*k+2) (kappa (20*k+2)) :=
  explicit p le_rfl le_rfl

theorem column {l : ℕ} (m : 1 ≤ h) (p : 1 ≤ k) (a : 0 < l)
    (b : (h:ℝ)*(k+1)*2^k/4 ≤ (Real.sqrt ((4:ℝ)/3))^l) (u : 2*h+4+l ≤ d) :
    (h:ℝ)*(k+1)/8 ≤ worst d (kappa d) := by
  obtain ⟨X,i,v,_,_,z⟩ := Column16.finite m p a b u
  let _ : Nonempty (Column16.Rows h k) := Fintype.card_pos_iff.mp (Column16.positive m p)
  exact z.trans (le_csSup (bounded d _) (member i v (single_le v)))

/-- 使逐坐标的线性位数界、站点数和真实的单源覆盖费用出现在同一结论中。 -/
theorem linear_bits {δ : ℝ} (g : 0 < δ) :
    ∃ (B : ℕ) (T : ℝ), 8 ≤ T ∧ ∀ {d : ℕ} {w : ℝ},T ≤ d → T ≤ w →
      ∃ (V : Type) (_ : Fintype V) (X : V → Space d), Nonempty V ∧
        Fintype.card V ≤ 2^(2*d^2) ∧ Function.Injective X ∧ Valid X ∧
        (∀ v j,∃ z : ℤ,X v j = z ∧ z.natAbs < 2^(B*d)) ∧
        lp (Eucl X) ≤ w ∧ (1-δ)*leading d (min (kappa d) w) ≤ gap (Eucl X) ∧
        gap (Eucl X) ∈ sourceValues d (Fintype.card V+1) w := by
  obtain ⟨B,T,c,t⟩ := Precision16.linear g
  refine ⟨B+1,T,c,?_⟩
  intro d w e f
  obtain ⟨V,o,X,m,h,i,v,s,p,q⟩ := t e f
  obtain ⟨P,u,_,_,j,z⟩ := insert_source i v
  have r : 0 < d := Nat.cast_pos (α:=ℝ) |>.mp (by linarith)
  exact ⟨V,o,X,m,h,i,v,Precision16.bits r s,p,q,P,0,u,z.le.trans p,by rw [gap,j,z,gap]⟩

end
end EpsNets3D.Transversals.Budget16
