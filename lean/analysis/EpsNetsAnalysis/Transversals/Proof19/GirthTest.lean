module

public import EpsNetsAnalysis.Transversals.Proof19.ShortExamples

@[expose] public section
namespace EpsNets3D.Transversals.Hard.SparseCode
open Finset Nav Rank Filter Topology
open scoped Classical
noncomputable section

open Packing
variable {n k m g : ℕ} {G : List (List ℕ)}

def roomy (k g m s : ℕ) := decide (m=0 ∨ g ≤ m ∨ (k-1)*m < s)

/-- 任取少于 g 条边，不可能用同样多的顶点在每条边上各标出两个点。
    任意 Berge 短环都会给出这种标记。 -/
def Separated (G : List (List ℕ)) (g : ℕ) :=
  ∀ (A : Finset (List ℕ)) (X : Finset ℕ), A ⊆ G.toFinset →
    0 < A.card → A.card < g → X.card = A.card →
    ¬ ∀ e ∈ A, 2 ≤ (e.toFinset ∩ X).card

theorem cycles (a : 2 ≤ k) (v : legal n k G = true)
    (s : traverse (roomy k g) G 0 [] = true) : Separated G g := by
  intro A X h p b z c
  have y : (k-1)*A.card < (unionRows A).card := by
    simpa [roomy,p.ne',not_le.mpr b] using certificates s h
  have low : unionRows A ⊆ X ∪ A.biUnion fun e => e.toFinset \ X := by
    intro i u
    obtain ⟨e,r,w⟩ := mem_biUnion.mp u
    by_cases t : i ∈ X
    · exact mem_union_left _ t
    exact mem_union_right _ (mem_biUnion.mpr ⟨e,r,mem_sdiff.mpr ⟨w,t⟩⟩)
  have r (e : List ℕ) (u : e ∈ A) : (e.toFinset \ X).card ≤ k-2 := by
    have l := List.all_eq_true.mp v e (List.mem_toFinset.mp (h u))
    simp only [Bool.and_eq_true,decide_eq_true_eq,beq_iff_eq] at l
    have t := List.toFinset_card_of_nodup l.1.2
    have q := c e u
    have j := card_sdiff_add_card_inter e.toFinset X
    omega
  have d := (card_le_card low).trans ((card_union_le ..).trans (Nat.add_le_add_left
    (card_biUnion_le.trans (sum_le_sum r)) _))
  rw [sum_const,smul_eq_mul,z] at d
  have eq : A.card + A.card * (k-2) = (k-1)*A.card := by
    rw [mul_comm (k-1),show k-1 = (k-2)+1 by omega,mul_add,mul_one,add_comm]
  exact y.not_ge (d.trans_eq eq)

set_option maxRecDepth 6000 in
set_option maxHeartbeats 4000000 in
theorem distances : Separated binary 5 ∧ Separated ternaryFour 5 ∧ Separated binarySix 6 :=
  ⟨cycles (n:=20) (k:=3) (by decide) (by decide +kernel) (by decide +kernel),
    cycles (n:=22) (k:=4) (by decide) (by decide +kernel) (by decide +kernel),
    cycles (n:=22) (k:=3) (by decide) (by decide +kernel) (by decide +kernel)⟩

end
end EpsNets3D.Transversals.Hard.SparseCode
