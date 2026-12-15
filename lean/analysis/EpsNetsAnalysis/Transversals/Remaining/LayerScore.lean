module

public import EpsNetsAnalysis.Transversals.Remaining.LayerPath
public import EpsNetsAnalysis.Transversals.Remaining.LayerLevel

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset
open scoped Classical
noncomputable section

open MeasureTheory Prob Nav Terminal FreeSites Filter Topology
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3} {b : Selector v}
  {m r j : ℕ} {T : Parts A 3} {p q : A} {S : Finset A}

def gapAt (v : A → Space 3) (p i : A) : Score →ₗ[ℝ] ℝ where
  toFun a := a (v i) - a (v p)
  map_add' a b := by simp only [LinearMap.add_apply];ring
  map_smul' c a := by simp [mul_sub]

omit [Fintype A] [DecidableEq A] in
theorem shift_eq (v : A → Space 3) (p i : A) (a : Score) :
    gapAt v p i a = a (v i)-a (v p) := rfl

def others (p : A) := univ.erase p
def tieSide (p q : A) := (others p).erase q

theorem other_mem {a : A} : a ∈ others p ↔ a ≠ p := by simp [others]

theorem tie_mem {a : A} : a ∈ tieSide p q ↔ a ≠ q ∧ a ≠ p := by
  rw [tieSide,mem_erase,other_mem]

theorem shift_witness (g : General v univ) {p : A} {S : Finset A} (m : p ∈ S)
    (z : S.card ≤ 4) {i : A} (l : i ∈ S) (n : i ≠ p) :
    ∃ a : Score, gapAt v p i a = 1 ∧ ∀ j ∈ S, j ≠ i → gapAt v p j a = 0 := by
  obtain ⟨⟨u,c⟩,w⟩ := g S (subset_univ _) z (fun j => if j=i then 1 else 0)
  let a : Score := (innerSL ℝ u).toLinearMap
  have y (j) (h : j ∈ S) : a (v j)+c = if j=i then 1 else 0 := w j h
  have x : a (v p)+c = 0 := by simpa [n.symm] using y p m
  refine ⟨a,?_,fun j k e => ?_⟩
  · rw [shift_eq]
    have t := y i l;rw [ite_eq_left rfl] at t;linarith
  · rw [shift_eq]
    have t := y j k;rw [ite_eq_right e] at t;linarith

theorem crossing_one (g : General v univ) (p : A) :
    Crossable ⊤ (gapAt v p) (others p) := by
  intro i _ j u n
  obtain ⟨a,b,c⟩ := shift_witness g (p:=p) (S:={p,i,j}) (by simp)
    (by have := card_insert_le p {i,j};have := card_insert_le i {j};simp only [card_singleton] at *;omega)
    (i:=j) (by simp) (other_mem.mp u)
  exact ⟨a,Submodule.mem_top,c _ (by simp) n,by rw [b];norm_num⟩

theorem crossing_two (g : General v univ) (p q : A) :
    Crossable (LinearMap.ker (gapAt v p q)) (gapAt v p) (tieSide p q) := by
  intro i _ j u n
  have v4 : ({p,q,i,j} : Finset A).card ≤ 4 := by
    have := card_insert_le p {q,i,j}
    have := card_insert_le q {i,j}
    have := card_insert_le i {j}
    simp only [card_singleton] at *
    omega
  obtain ⟨a,b,c⟩ := shift_witness g (p:=p) (by simp) v4 (i:=j) (by simp) (tie_mem.mp u).2
  exact ⟨a,c q (by simp) (tie_mem.mp u).1.symm,c _ (by simp) n,by rw [b];norm_num⟩

end
end EpsNets3D.Transversals.Records
