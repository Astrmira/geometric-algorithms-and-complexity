module

public import EpsNetsAnalysis.Transversals.Proof17.FourRing

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem regular_exception (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 13) (q : ∀ i, 5 ≤ (nb v i).card) :
    ∃ x, (nb v x).card = 6 ∧ ∀ y ≠ x, (nb v y).card = 5 := by
  have t := degree_sum g (by omega) e
  obtain ⟨x,p⟩ : ∃ i, 6 ≤ (nb v i).card := by
    by_contra! l
    have a := sum_const_nat (s:=univ) (fun i _ => le_antisymm (Nat.le_of_lt_succ (l i)) (q i))
    rw [card_univ] at a
    omega
  have b := card_nsmul_le_sum (univ.erase x) (fun i => (nb v i).card) 5 (fun i _ => q i)
  have c := card_erase_add_one (s:=univ) (mem_univ x)
  rw [card_univ] at c
  rw [← add_sum_erase _ _ (mem_univ x)] at t
  rw [smul_eq_mul] at b
  refine ⟨x,by omega,fun y h => ?_⟩
  have h' : (∑ _i ∈ univ.erase x, 5) = ∑ i ∈ univ.erase x, (nb v i).card := by
    rw [sum_const,smul_eq_mul]
    omega
  exact ((sum_eq_sum_iff_of_le (fun i _ => q i)).mp h' y (mem_erase.mpr ⟨h,mem_univ _⟩)).symm

theorem Whole.no_four (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (m : 5 ≤ Fintype.card A)
    (l : y ∈ nb v x) (q : z ∈ nb v x) (p : w ∈ nb v x)
    (a : z ∈ nb v y) (b : w ∈ nb v y) : w ∉ nb v z := by
  intro h
  let S : Finset A := {w,z,y,x}
  have d : w ∉ ({z,y,x}:Finset A) := by
    simp [(in_nb.mp h).1,(in_nb.mp b).1,(in_nb.mp p).1]
  have u : S.card = 4 := by unfold S;rw [card_insert_of_notMem d,triple_card l a q]
  have k : Clique v S := by
    intro i mi j mj t
    rcases mem_insert.mp mi with rfl|r
    · simp only [S,mem_insert,mem_singleton] at mj
      rcases mj with rfl|rfl|rfl|rfl <;> first | contradiction | assumption
    rcases mem_insert.mp mj with rfl|r'
    · rw [rev]
      simp only [mem_insert,mem_singleton] at r
      rcases r with rfl|rfl|rfl <;> assumption
    exact clique3 l a q r r' t
  have := s.clique g e m k
  omega

theorem onto_ring (t : (nb v x ∩ nb v i).card = 2) :
    ∃ a b, a ≠ b ∧ a ∈ nb v x ∧ b ∈ nb v x ∧ a ∈ nb v i ∧ b ∈ nb v i := by
  obtain ⟨a,b,n,h⟩ := card_eq_two.mp t
  obtain ⟨u,hv⟩ := mem_inter.mp (show a ∈ nb v x ∩ nb v i by rw [h];simp)
  obtain ⟨q,r⟩ := mem_inter.mp (show b ∈ nb v x ∩ nb v i by rw [h];simp)
  exact ⟨a,b,n,u,q,hv,r⟩

end
end EpsNets3D.Transversals.Records.Small
