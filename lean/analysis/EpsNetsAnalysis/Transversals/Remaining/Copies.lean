module

public import EpsNetsAnalysis.Transversals.Remaining.Translate

@[expose] public section
namespace EpsNets3D.Transversals.Ratios
open Finset
open scoped Classical
noncomputable section

variable {Q : Type} {S : Finset ℝ} {P : Finset Site} {D : Q → E}
  {a : ℕ} {R u M : ℝ}

def copies (a : ℕ) (M : ℝ) (P : Finset Site) :=
  (range a).biUnion fun i => P.image (slide (deltaX M i))

def part (P : Finset Site) (M : ℝ) (N : Finset Site) (i : ℕ) :=
  P.filter fun p => slide (deltaX M i) p ∈ N

theorem count_copies (a : ℕ) (h : Bounded P D M) :
    (copies a M P).card = a * P.card := by
  rw [copies,card_biUnion (fun _ _ _ _ ij => separate_sites h ij (Subset.refl P) (Subset.refl P))]
  simp [card_image_of_injective _ (slide_inj _)]

theorem count_parts (a : ℕ) (N : Finset Site) (h : Bounded P D M) :
    ∑ i ∈ range a, (part P M N i).card ≤ N.card := by
  let f := fun i => (part P M N i).image (slide (deltaX M i))
  have sub : (range a).biUnion f ⊆ N := by
    intro x m
    obtain ⟨i,_,m⟩ := mem_biUnion.mp m
    obtain ⟨p,l,rfl⟩ := mem_image.mp m
    exact (mem_filter.mp l).2
  have le := card_le_card sub
  unfold f part at le
  unfold part
  rw [card_biUnion (fun _ _ _ _ ij => separate_sites h ij (filter_subset ..) (filter_subset ..))] at le
  simpa only [card_image_of_injective _ (slide_inj _)] using le

def localTest (D : Q → E) (q : Q) (p : Site) := (D q).contains p

-- 整个副本的严格门槛只需小于等于单个副本的门槛。
theorem restrict_copy (rp : 0 < R) (up : 0 < u) (au : (a:ℝ)*u ≤ R)
    (h : Bounded P D M) (unit : ∀ q, (D q).al = 1 ∧ (D q).rSq = 1)
    (useS : ∀ q, aspect (D q) ∈ S) {N : Finset Site}
    (net : StrongNet (opened (S:=S)) (1/R) (copies a M P) N) (i : ℕ) (m : i ∈ range a) :
    StrongNet (localTest D) (1/u) P (part P M N i) := by
  refine ⟨filter_subset ..,?_⟩
  intro q l
  let A : {C : E // aspect C ∈ S} := ⟨move (deltaX M i) (D q),useS q⟩
  have sub : (P.filter (localTest D q)).image (slide (deltaX M i)) ⊆
      (copies a M P).filter (opened A) := by
    intro x t
    obtain ⟨p,g,rfl⟩ := mem_image.mp t
    refine mem_filter.mpr ⟨mem_biUnion.mpr ⟨i,m,mem_image_of_mem _ (mem_filter.mp g).1⟩,?_⟩
    exact (match_move _ _ _).mpr (mem_filter.mp g).2
  have le := card_le_card sub
  rw [card_image_of_injective _ (slide_inj _)] at le
  have threshold : 1/R * (copies a M P).card ≤ 1/u * P.card := by
    rw [count_copies a h,Nat.cast_mul,← mul_assoc]
    apply mul_le_mul_of_nonneg_right _ (Nat.cast_nonneg _)
    rw [one_div,inv_mul_eq_div,div_le_div_iff₀ rp up,one_mul]
    exact au
  obtain ⟨x,t,v⟩ := net.2 A (lt_of_le_of_lt threshold (lt_of_lt_of_le l (Nat.cast_le.mpr le)))
  obtain ⟨j,_,w⟩ := mem_biUnion.mp (net.1 t)
  obtain ⟨p,b,rfl⟩ := mem_image.mp w
  have eq : i = j := unique_copy h unit q p b v
  subst j
  exact ⟨p,mem_filter.mpr ⟨b,t⟩,(match_move _ _ _).mp v⟩

theorem duplicate [Fintype Q] (rp : 0 < R) (up : 0 < u) (au : (a:ℝ)*u ≤ R)
    (unit : ∀ q, (D q).al = 1 ∧ (D q).rSq = 1)
    (useS : ∀ q, aspect (D q) ∈ S) {k : ℝ}
    (bound : ∀ N, StrongNet (localTest D) (1/u) P N → k ≤ N.card) :
    ∃ V, ∀ N, StrongNet (opened (S:=S)) (1/R) V N → (a:ℝ)*k ≤ N.card := by
  obtain ⟨M,h⟩ := enclosure P D
  refine ⟨copies a M P,?_⟩
  intro N net
  have le : ∑ _i ∈ range a, k ≤ ∑ i ∈ range a, ((part P M N i).card:ℝ) :=
    sum_le_sum fun i m => bound _ (restrict_copy rp up au h unit useS net i m)
  rw [sum_const,nsmul_eq_mul,card_range,← Nat.cast_sum] at le
  exact le.trans (Nat.cast_le.mpr (count_parts a N h))

end
end EpsNets3D.Transversals.Ratios
