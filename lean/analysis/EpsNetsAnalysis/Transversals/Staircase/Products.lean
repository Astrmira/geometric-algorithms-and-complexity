module

public import EpsNetsAnalysis.Transversals.Staircase.Altitude
public import EpsNetsAnalysis.Transversals.Staircase.Interpolation

@[expose] public section

namespace EpsNets3D.Transversals.Staircase
noncomputable section
open scoped Classical
open Finset Real

open scoped RealInnerProductSpace
variable {E G I : Type} [NormedAddCommGroup E] [InnerProductSpace ℝ E]
    [NormedAddCommGroup G] [InnerProductSpace ℝ G]
    {X : I → E} {V : I → G} {w B σ : ℝ} {r n : ℕ}

-- 只要求有界仿射因子的乘积能用给定系数空间表示。
structure Evaluates (X : I → E) (V : I → G) (B : ℝ) : Prop where
  unit : ∀ i, ‖X i‖ ≤ 1
  prod : ∀ (u v : E) (c d : ℝ), ‖u‖ ≤ 1 → ‖v‖ ≤ 1 → |c| ≤ 1 → |d| ≤ 1 →
    ∃ F : G, ‖F‖ ≤ B ∧ ∀ i, ⟪F,V i⟫ = (⟪u,X i⟫ - c) * (⟪v,X i⟫ - d)

def ht (X : I → E) (x a b : I) := altitude (X x) (X a) (X b)

theorem isolate_product (H : Evaluates X V B) (x a b c d : I) :
    ∃ F : G, ‖F‖ ≤ B ∧ ⟪F,V x⟫ = ht X x a b * ht X x c d ∧
      ∀ i, (i = a ∨ i = b ∨ i = c ∨ i = d) → ⟪F,V i⟫ = 0 := by
  obtain ⟨u,hu,ho,he⟩ := normal_witness (X x) (X a) (X b)
  obtain ⟨v,hv,hp,hf⟩ := normal_witness (X x) (X c) (X d)
  have hb (n : E) (hn : ‖n‖ ≤ 1) (i : I) : |⟪n,X i⟫| ≤ 1 :=
    (abs_real_inner_le_norm n (X i)).trans
      ((mul_le_of_le_one_left (norm_nonneg _) hn).trans (H.unit i))
  obtain ⟨F,hF,eq⟩ := H.prod u v ⟪u,X a⟫ ⟪v,X c⟫ hu hv (hb u hu a) (hb v hv c)
  simp only [inner_sub_right] at ho hp he hf
  refine ⟨F,hF,by rw [eq,he,hf]; rfl,?_⟩
  intro i hi
  rw [eq]
  rcases hi with rfl | rfl | rfl | rfl <;> simp [ho,hp]

def Separates (X : I → E) (w : ℝ) (idx : Fin n → I) (k : Fin n) : Prop :=
  ∃ a b c d : I, w^2/6 < ht X (idx k) a b * ht X (idx k) c d ∧
    ∀ i : Fin n, i ≠ k → (idx i = a ∨ idx i = b ∨ idx i = c ∨ idx i = d)

theorem impossible_set [FiniteDimensional ℝ G] (H : Evaluates X V B)
    (hrank : NearSpace V r σ) (idx : Fin n → I) (hr : r < n) (hn : n ≤ 5)
    (hσ : 0 ≤ σ) (hB : 0 ≤ B) (hw : 30*B*σ ≤ w^2)
    (test : ∀ k, Separates X w idx k) : False := by
  apply no_isolators hrank idx hr hn hσ hB hw
  intro k
  obtain ⟨a,b,c,d,htest,hrest⟩ := test k
  obtain ⟨F,hF,he,hz⟩ := isolate_product H (idx k) a b c d
  exact ⟨F,hF,by rw [he]; exact htest,fun i hi => hz _ (hrest i hi)⟩

end
end EpsNets3D.Transversals.Staircase
