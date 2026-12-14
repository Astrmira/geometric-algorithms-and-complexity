module

public import EpsNetsAnalysis.Transversals.Budget16.Conclusions

@[expose] public section

namespace EpsNets3D.Transversals.Budget16
noncomputable section
open scoped Classical
open Finset

open Real Nav Shared Navigation16
variable {I J V : Type} {n k h d : ℕ} {x w : ℝ}

/-- 一个含源点的整数样本，站点总数、精度、预算与间隙均针对同一个 P。 -/
def Witness (d B : ℕ) (w g : ℝ) : Prop :=
  ∃ (n : ℕ) (P : Fin (n+1) → Space d), 1 ≤ n ∧ n ≤ 2^(2*d^2) ∧
    Function.Injective P ∧ P 0 = 0 ∧
    (∀ i j,∃ z : ℤ, P i j = z ∧ z.natAbs < 2^(B*d)) ∧
    lp (fromSite P 0) ≤ w ∧ g ≤ gap (fromSite P 0)

theorem indexed {δ : ℝ} (q : 0 < δ) :
    ∃ (B : ℕ) (T : ℝ), 8 ≤ T ∧ ∀ {d : ℕ} {w : ℝ},T ≤ d → T ≤ w →
      Witness d B w ((1-δ)*leading d (min (kappa d) w)) := by
  obtain ⟨B,T,b,h⟩ := linear_bits q
  refine ⟨B,T,b,?_⟩
  intro d w a c
  obtain ⟨V,o,X,m,k,i,v,z,p,y,_⟩ := h a c
  obtain ⟨P,u,r,s,j,l⟩ := insert_source i v
  refine ⟨Fintype.card V,P,Fintype.card_pos,k,u,r,?_,l.le.trans p,?_⟩
  · intro x t
    cases x using Fin.cases with
    | zero =>
      refine ⟨0,?_,?_⟩
      · simp [r]
      · simp
    | succ f =>
      obtain ⟨i,e⟩ := s f
      rw [e]
      exact z i t
  · rwa [gap,j,l]

/-- 允许方向间距离恰为一。只使用构型规模，不要求把这些实数方向编码成整数坐标。 -/
theorem from_code :
    ∃ (B : ℕ) (T : ℝ), 8 ≤ T ∧ ∀ {d : ℕ} {A : Finset (Space d)},
      Spherical A → T ≤ d → T ≤ A.card →
      Witness d B A.card (binaryRate d A.card) := by
  obtain ⟨B,T,b,h⟩ := indexed (by norm_num : (0:ℝ)<1/4)
  refine ⟨B,T,b,?_⟩
  intro d A s a c
  have z : (A.card:ℝ) ≤ kappa d := Nat.cast_le.mpr s.le
  have e := h a c
  rw [min_eq_right z] at e
  obtain ⟨n,P,g,j,i,r,p,f,k⟩ := e
  exact ⟨n,P,g,j,i,r,p,f,(binary_bound (by linarith : 1 ≤ (A.card:ℝ))).trans k⟩


end
end EpsNets3D.Transversals.Budget16
