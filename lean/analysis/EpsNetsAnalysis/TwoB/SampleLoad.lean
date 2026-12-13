module

public import EpsNetsAnalysis.TwoB.SamplePair

@[expose] public section

namespace EpsNets3D.TwoB.Upper
noncomputable section
open scoped Classical
open Finset

variable {X V Y : Type} [Fintype X] {D : ℕ} [NeZero D]
  {S I : Finset V} {U : V → X → Prop} {g : V → Y} {k Γ A : ℕ}

theorem in_sample {x : X} {y : Y}
    (h : y ∈ (rows U S x).image g) (band : Band U I k) (sub : S ⊆ I)
    (h2 : 2 ≤ k) (e : D = 4*k) :
    samples X D ≤ 16*D *
      (∑ c : X → Fin D, event (x ∈ takeZero c ∧
        y ∈ (rows U (paired U S (takeZero c)) x).image g)) := by
  obtain ⟨i,hi,rfl⟩ := mem_image.mp h
  obtain ⟨s,a⟩ := in_rows.mp hi
  apply (exposed_row (in_col.mpr a) h2 (band.lo _ (sub s)) (band.hi _ (sub s)) e).trans
  apply Nat.mul_le_mul_left
  apply sum_le_sum
  intro c _
  by_cases m : x ∈ takeZero c ∧ (col U i ∩ takeZero c).card = 2
  · have p : traceOn U (takeZero c) i = col U i ∩ takeZero c := by ext; simp [and_comm]
    have t : i ∈ paired U S (takeZero c) := mem_filter.mpr ⟨s,by rw [p,m.2]⟩
    rw [event_yes m,event_yes ⟨m.1,mem_image_of_mem _ (in_rows.mpr ⟨t,a⟩)⟩]
  · rw [event_no m]
    exact Nat.zero_le _

omit [Fintype X] in
theorem charge_one (B : Finset Y) (x : X) (Z : Finset X) (W : Finset Y) :
    (∑ y ∈ B, event (x ∈ Z ∧ y ∈ W)) ≤ if x ∈ Z then W.card else 0 := by
  by_cases h : x ∈ Z
  · rw [ite_eq_left h]
    have s : B.filter (fun y => y ∈ W) ⊆ W := fun _ z => (mem_filter.mp z).2
    apply le_trans _ (card_le_card s)
    rw [card_filter_sum]
    apply sum_le_sum
    intro y _
    by_cases e : y ∈ W <;> simp [event,h,e]
  · simp [event,h]

theorem exposure (band : Band U I k) (sub : S ⊆ I) (g : V → Y)
    (h2 : 2 ≤ k) (e : D = 4*k) :
    population U S g * samples X D ≤ 16*D *
      ∑ c : X → Fin D, countOn U (paired U S (takeZero c)) g (takeZero c) := by
  let B x := (rows U S x).image g
  let W c x := (rows U (paired U S (takeZero (c : X → Fin D))) x).image g
  have per (x) : (B x).card*samples X D ≤ 16*D*
      ∑ c, (if x ∈ takeZero c then (W c x).card else 0) := by
    have a := sum_le_sum (s := B x) (fun _ h => in_sample h band sub h2 e)
    rw [sum_const,smul_eq_mul,← mul_sum,sum_comm] at a
    exact a.trans (Nat.mul_le_mul_left _ (sum_le_sum (fun c _ =>
      charge_one (B x) x _ (W c x))))
  have b := sum_le_sum (s := univ) (fun x _ => per x)
  rw [← sum_mul,← mul_sum,sum_comm] at b
  apply b.trans_eq
  congr 1
  apply sum_congr rfl
  intro c _
  rw [← sum_filter,filter_mem_eq_inter,univ_inter]
  rfl

theorem all_intersections (U : V → X → Prop) (S : Finset V) :
    ∑ i ∈ S, ∑ j ∈ S, (col U i ∩ col U j).card = moment U S := by
  have e (i) : ∑ j ∈ S, (col U i ∩ col U j).card = ∑ x ∈ col U i, deg U S x := by
    have q (j) : col U i ∩ col U j = (col U i).filter (U j) := by ext; simp
    simp only [q,deg,rows,card_filter_sum]
    rw [sum_comm]
  simp only [e]
  simp only [col,sum_filter]
  rw [sum_comm]
  unfold moment
  apply sum_congr rfl
  intro x _
  rw [← sum_filter,sum_const,smul_eq_mul,sq]
  rfl

theorem Sparse.squares (h : Sparse U S k Γ) :
    Γ * (∑ i ∈ S, ∑ j ∈ S.erase i, (col U i ∩ col U j).card^2) ≤ k*moment U S := by
  rw [← all_intersections,mul_sum,mul_sum]
  apply sum_le_sum
  intro i hi
  apply le_trans _ (Nat.mul_le_mul_left k (sum_le_sum_of_subset (erase_subset i S)))
  rw [mul_sum,mul_sum]
  apply sum_le_sum
  intro j hj
  obtain ⟨n,a⟩ := mem_erase.mp hj
  rw [sq,← mul_assoc]
  exact Nat.mul_le_mul_right _ (h i hi j a n.symm).le

theorem collision_sum (U : V → X → Prop) (S : Finset V) (D : ℕ) [NeZero D] :
    D^2*(∑ c : X → Fin D, collision U S (takeZero c)) ≤
      (∑ i ∈ S, ∑ j ∈ S.erase i, (col U i ∩ col U j).card^2)*samples X D := by
  unfold collision
  rw [sum_comm,mul_sum,sum_mul]
  apply sum_le_sum
  intro i _
  rw [sum_comm,mul_sum,sum_mul]
  exact sum_le_sum (fun j _ => twoHit_sum _ D)

variable {C : Type} [Fintype C] {p : X → Pt} {f : V → C}

theorem Colorable.population_bound (h : Colorable U I g p f) (band : Band U I k)
    (sub : S ⊆ I) (small : Sparse U S k Γ) :
    Γ*population U S g ≤ 224*Γ*Fintype.card C*Fintype.card X + 8*moment U S := by
  have h2 : 2 ≤ k := by
    obtain ⟨t,u⟩ := band.mult
    have := band.pos
    omega
  let D := 4*k
  have dp : 0 < D := by unfold D; omega
  let _ : NeZero D := ⟨dp.ne'⟩
  have e := exposure band sub g h2 (show D = 4*k from rfl)
  have v := sum_le_sum (s := univ) (fun c _ =>
    (h.sub sub).estimate (takeZero (c : X → Fin D)))
  rw [sum_add_distrib,← mul_sum,← mul_sum] at v
  have b := e.trans (Nat.mul_le_mul_left _ v)
  have g := sample_sum X D
  have q := Nat.mul_le_mul_left Γ (collision_sum U S D)
  rw [← mul_assoc Γ _ (samples X D)] at q
  have y := q.trans (Nat.mul_le_mul_right _ small.squares)
  apply le_of_mul_le_mul_right _ (Nat.mul_pos dp (samples_pos X D))
  have z := Nat.mul_le_mul_right (Γ*D) b
  have u := congrArg (fun x => x * (Γ*D*Fintype.card C)) g
  have eq : 32*(k*moment U S*samples X D) = 8*moment U S*(D*samples X D) := by
    unfold D
    ring
  linarith only [z,u,y,eq]

def crowdA (J : ℕ) := 64*224*(J+1)
def crowdΓ (J : ℕ) := 64*8*160*crowdA J

theorem crowd_pos (J : ℕ) : 1 ≤ crowdA J := by unfold crowdA; omega
theorem crowd_wide (J : ℕ) : 128 ≤ crowdΓ J := by
  unfold crowdΓ
  have := crowd_pos J
  omega

theorem Colorable.pop (h : Colorable U I g p f) (band : Band U I k)
    (sub : S ⊆ I) (small : Sparse U S k (crowdΓ (Fintype.card C)))
    (large : Large U S k (crowdA (Fintype.card C))) :
    32*population U S g ≤ crowdA (Fintype.card C)*Fintype.card X := by
  let J := Fintype.card C
  have u := h.population_bound band sub small
  have m := large.bound
  have eq : 64*224*Fintype.card C ≤ crowdA (Fintype.card C) := by unfold crowdA; omega
  have v := Nat.mul_le_mul_right (crowdΓ (Fintype.card C)*Fintype.card X) eq
  apply le_of_mul_le_mul_left _ (by have := crowd_pos J; omega : 0 < crowdA J)
  unfold J
  unfold crowdΓ at v u
  linarith only [u,m,v]

end
end EpsNets3D.TwoB.Upper
