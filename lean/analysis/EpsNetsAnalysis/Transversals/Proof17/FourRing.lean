module

public import EpsNetsAnalysis.Transversals.Proof17.CrossCount

@[expose] public section
namespace EpsNets3D.Transversals.Records.Small
open Finset Nav FreeSites Filter Topology
open scoped Classical
noncomputable section

open Fan
variable {A : Type} [Fintype A] [DecidableEq A] {v : A → Space 3}
  {x y z w a b i j p q : A} {U V S T D : Finset A} {k : ℕ}

theorem far_swap : y ∈ far v x ↔ x ∈ far v y := by
  rw [in_far,in_far,ne_comm,rev]

theorem opposite_sum (t : ∀ i ∈ S, (S ∩ far v i).card = 1) (f : A → ℕ)
    (h : ∀ i ∈ S, ∀ j ∈ S ∩ far v i, k ≤ f i + f j) :
    S.card*k ≤ 2*∑ i ∈ S, f i := by
  have a : (∑ i ∈ S, ∑ j ∈ S ∩ far v i, f j) = ∑ i ∈ S, f i := by
    simp_rw [← sum_ite_mem]
    rw [sum_comm]
    refine sum_congr rfl fun i m => ?_
    simp_rw [show ∀ j, i ∈ far v j ↔ j ∈ far v i from fun _ => far_swap]
    rw [sum_ite_mem,sum_const,t i m,one_smul]
  have b (i) (m : i ∈ S) : k ≤ f i + ∑ j ∈ S ∩ far v i, f j := by
    obtain ⟨j,q⟩ := card_eq_one.mp (t i m)
    rw [q,sum_singleton]
    exact h i m j (q ▸ mem_singleton_self _)
  have l := card_nsmul_le_sum S _ _ b
  rw [sum_add_distrib,a,smul_eq_mul] at l
  omega

theorem Whole.four_low (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 13) (h : (nb v x).card = 4) (t : ¬Has v univ 4)
    (a : y ∈ nb v x) (b : z ∈ nb v x ∩ far v y) :
    5 ≤ into v (far v x) y + into v (far v x) z := by
  let B := far v x
  let D := (B ∩ nb v y) ∪ (B ∩ nb v z)
  have bf : B.card = 8 := by have := far_size v x;unfold B;omega
  have r (i) (m : i ∈ B \ D) : i ∈ far v y ∧ i ∈ far v z := by
    obtain ⟨l,p⟩ := mem_sdiff.mp m
    have q := (in_far.mp l).2
    exact ⟨in_far.mpr ⟨fun w => q (w ▸ a),fun u =>
      p (mem_union_left _ (mem_inter.mpr ⟨l,u⟩))⟩,
      in_far.mpr ⟨fun w => q (w ▸ (mem_inter.mp b).1),fun u =>
      p (mem_union_right _ (mem_inter.mpr ⟨l,u⟩))⟩⟩
  have p := lacks t (mem_univ y) (subset_univ _) (Subset.rfl : far v y ⊆ _)
  have q := lacks p (mem_inter.mp b).2
    (show B \ D ⊆ far v y from fun _ m => (r _ m).1) (fun _ m => (r _ m).2)
  have j := s.clique g e (by omega) (all_edges q)
  have z1 := card_sdiff_add_card_inter B D
  have z2 := card_le_card (inter_subset_right (s₁:=B) (s₂:=D))
  have z3 : D.card ≤ into v B y + into v B z := card_union_le ..
  change 5 ≤ into v B y + into v B z
  omega

theorem Whole.four (s : Whole v) (g : General v univ) (e : points v univ = univ)
    (n : Fintype.card A = 13) (h : (nb v x).card = 4) : Has v univ 4 := by
  by_contra t
  have m : 4 ≤ Fintype.card A := by omega
  have u (i) (l : i ∈ nb v x) : (nb v x ∩ far v i).card = 1 := by
    have b := missing v l
    rw [into,s.two g m (rev.mp l)] at b
    omega
  have a := opposite_sum u (into v (far v x)) (fun _ y _ z => s.four_low g e n h t y z)
  have p := lacks t (mem_univ x) (subset_univ _) (Subset.rfl : far v x ⊆ _)
  have c := far_size v x
  have b (i) (l : i ∈ far v x) : 4 ≤ into v (far v x) i := by
    have q := lacks p l (inter_subset_left (s₁:=far v x) (s₂:=far v i)) inter_subset_right
    have r := s.clique g e (by omega) (all_edges q)
    have z := missing v l
    omega
  have q := card_nsmul_le_sum _ _ _ b
  rw [smul_eq_mul] at q
  have tot := s.total g m e x
  change 4*(nb v x).card + 2*(nb v x).sum (into v (far v x)) +
    (far v x).sum (into v (far v x)) + 12 = 6*Fintype.card A at tot
  change (nb v x).card * 5 ≤ 2*(nb v x).sum (into v (far v x)) at a
  omega

end
end EpsNets3D.Transversals.Records.Small
