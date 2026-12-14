module

public import EpsNetsAnalysis.Transversals.Dyadic16.Matrix

@[expose] public section

namespace EpsNets3D.Transversals.Column16
noncomputable section
open scoped Classical
open Finset

open Nav BinaryGrid Grid Dyadic16 Embedding16 Fusion16
variable {h k l d : ℕ}

/-- 删去第零层后，各分量共享同一个偶数起点。 -/
abbrev Rows (h k : ℕ) := Fin h × Dyadic16.Piece k true
abbrev Data (h k : ℕ) := Start k × (Fin h → Fin (2^k))

def cellOf (p : 1 ≤ k) (a : Data h k) (i : Fin h) : Square k :=
  ⟨(2*(a.1:ℕ),(a.2 i:ℕ)),mem_cells.mpr ⟨by
    have e := Nat.mul_lt_mul_of_pos_left a.1.isLt (by decide : 0 < 2)
    rwa [half p] at e,(a.2 i).isLt⟩⟩

def tested (p : 1 ≤ k) (i : Rows h k) (a : Data h k) :=
  hit k (cellOf p a i.1).val i.2.val

abbrev Queries (h : ℕ) {k : ℕ} (p : 1 ≤ k) := Keep (tested (h:=h) p) (2^k)
abbrev relation (h : ℕ) {k : ℕ} (p : 1 ≤ k) := ask (tested (h:=h) p) (2^k)

theorem rows (h : ℕ) (p : 1 ≤ k) :
    4 * Fintype.card (Rows h k) = h*(k+1)*2^k := by
  rw [Fintype.card_prod,Fintype.card_fin,mul_left_comm,other_size p,mul_assoc]

theorem positive (m : 1 ≤ h) (p : 1 ≤ k) : 0 < Fintype.card (Rows h k) := by
  have a := rows h p
  have : 0 < h*(k+1)*2^k := by positivity
  omega

theorem escape (p : 1 ≤ k) (S : Finset (Rows h k)) (a : 2*S.card < Fintype.card (Rows h k)) :
    ∃ j : Queries h p,∀ i ∈ S, ¬relation h p i j := by
  let f (i : Fin h) := fun r : Dyadic16.Piece k true => (i,r) ∈ S
  let x : Start k → Data h k := fun u => (u,fun i =>
    ⟨(avoid p (f i) u).val.2,(mem_cells.mp (avoid p (f i) u).property).2⟩)
  have c (i : Fin h) (u : Start k) : cellOf p (x u) i = avoid p (f i) u := by
    apply Subtype.ext
    exact Prod.ext (start_even p _ _).symm rfl
  have l := many (R:=tested (h:=h) p) S x (fun i b => by
    obtain ⟨u,e⟩ := (available p (f i.1) i.2).mpr b
    exact ⟨u,by rw [tested,c];exact e⟩)
  have y : ∃ u,Fintype.card (Rows h k) ≤ 2^k * count (tested (h:=h) p) (x u) := by
    by_contra! g
    have z := sum_le_sum (s:=univ) (fun u _ => (g u).le)
    rw [←mul_sum,sum_const,card_univ,Fintype.card_fin,smul_eq_mul,←half p,mul_assoc,
      mul_left_comm] at z
    have b := Nat.le_of_mul_le_mul_left z (by positivity)
    omega
  obtain ⟨u,e⟩ := y
  exact ⟨⟨x u,e⟩,fun i b => by rw [relation,ask,tested,c];exact misses p (f i.1) i.2 u b⟩

theorem exists_query (m : 1 ≤ h) (p : 1 ≤ k) : Nonempty (Queries h p) := by
  obtain ⟨j,_⟩ := escape (h:=h) p ∅ (by simpa using positive m p)
  exact ⟨j⟩

theorem lower (m : 1 ≤ h) (p : 1 ≤ k) :
    Fintype.card (Rows h k) ≤ 2 * opt (relation h p) := by
  obtain ⟨S,g,e⟩ := (possible (R:=tested (h:=h) p) (N:=2^k) (positive m p)).attains
  by_contra! w
  obtain ⟨j,u⟩ := escape p S (by rwa [e])
  obtain ⟨i,a,b⟩ := g j
  exact u i a b

end
end EpsNets3D.Transversals.Column16
