module

public import EpsNetsAnalysis.Transversals.NoSimplex.Missing

@[expose] public section

namespace EpsNets3D.Transversals.NoSimplex
noncomputable section
open scoped Classical
open Finset

open Polyhedral Copies LiftFive Module
variable {I J : Type} [Fintype I] {A : Rail I} {n r : ℕ} {G : Grid A n}
  {Z : I → Form (Aux r)} {s : Finset I} {i j : I} {l m : Fin n}
  {S : Finset (Fin n × I)}

variable {U : Additions G Z → Form (Space r)} {T : Finset (Sites G Z)} {ε : ℝ}


def cap (I : Type) [Fintype I] (r : ℕ) : ℕ := 2^(Fintype.card (Key I)+r)

theorem copies (I : Type) [Fintype I] [Nonempty I]
    (r : ℕ) (p : 0 < δ) :
    ∃ n : ℕ,5+r < n ∧ (cap I r:ℝ) ≤ δ*((n:ℝ)*DHJ.size I) := by
  have g := mul_pos p (DHJ.size_pos I)
  obtain ⟨n,h⟩ := exists_nat_gt ((cap I r:ℝ)/(δ*DHJ.size I))
  have b := (div_lt_iff₀ g).mp h
  refine ⟨n+6+r,by omega,?_⟩
  have y := mul_le_mul_of_nonneg_right
    (show (n:ℝ) ≤ ((n+6+r:ℕ):ℝ) by exact_mod_cast (show n ≤ n+6+r by omega)) g.le
  linarith only [y,b]

theorem ratio (u : Good G Z U) (z : Spread (joint A.P Z) (5+r)) (k : A.k=5+r+1)
    (e : DenseLines A δ) (a : Hits (joined G Z U) T)
    (b : (cap I r:ℝ) ≤ δ*((n:ℝ)*DHJ.size I)) (v : 0 < ε) (t : 2*δ ≤ ε) :
    (1-ε)*DHJ.size (Sites G Z) ≤ T.card := by
  have g := per_copy u z k e a
  have y : DHJ.size (Sites G Z)=(n:ℝ)*DHJ.size I+DHJ.size (Additions G Z) := by
    simp [DHJ.size,Sites,Fintype.card_sum,Fintype.card_prod]
  have o : DHJ.size (Additions G Z) ≤ (cap I r:ℝ) := by
    unfold DHJ.size cap
    exact_mod_cast additions G Z
  have h : 0 ≤ (n:ℝ)*DHJ.size I := by unfold DHJ.size;positivity
  have l : 0 ≤ DHJ.size (Additions G Z) := by unfold DHJ.size;positivity
  rw [y]
  linarith only [g,o,b,mul_nonneg v.le l,mul_le_mul_of_nonneg_right t h]

/-- 齐次实系数形式下的完整存在性结论。 -/
theorem homogeneous {r : ℕ} (d : 0 < r) (v : 0 < ε) :
    ∃ (L : Type) (_ : Fintype L) (P : L → Form (Space r)),
      UnitAt P (origin r) ∧ Full P ∧ (∀ i,Vertex P i) ∧
      (∀ s,Facet P s → 5+r+1 ≤ s.card) ∧
      ∀ T,Hits P T → (1-ε)*DHJ.size L ≤ T.card := by
  let δ := min (ε/2) (1/2)
  have p : 0 < δ := lt_min (by positivity) (by norm_num)
  obtain ⟨I,f,i,A,k,e⟩ := rail (k:=5+r+1) (by omega) p (min_le_right _ _)
  obtain ⟨n,h,b⟩ := copies I r p
  obtain ⟨G⟩ := grid A (n:=n) (by omega)
  obtain ⟨Z,z⟩ := columns A.interp r
  obtain ⟨U,u⟩ := auxiliary G z k d
  have a : 2*δ ≤ ε := by linarith only [show δ ≤ ε/2 from min_le_left _ _]
  exact ⟨Sites G Z,inferInstance,joined G Z U,join_unit u,
    full_union (body_full G z k) U,join_vertices u z k,large_facets u k d h,
    fun T q => ratio u z k e q b v a⟩

end
end EpsNets3D.Transversals.NoSimplex
