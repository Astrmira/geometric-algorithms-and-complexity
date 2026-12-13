module

public import EpsNetsAnalysis.TwoB.DSParts

@[expose] public section

namespace EpsNets3D.TwoB.DS
noncomputable section
open scoped Classical
open Finset

variable {X V : Type} [LinearOrder X] {S T : Finset X} {f : X → V} {b : X → ℕ} {m : ℕ}

def groups (m l : ℕ) := (m-1)/l+1
def len (m l a : ℕ) := min l (m-a*l)
def sect (b : X → ℕ) (l : ℕ) (x : X) := b x/l

theorem len_sum (m l q : ℕ) : ∑ a ∈ range q, (len m l a-1) ≤ m-1 := by
  suffices h : (∑ a ∈ range q, (len m l a-1)) + (m-q*l-1) ≤ m-1 from by omega
  induction q with
  | zero => simp
  | succ q ih =>
    rw [sum_range_succ,Nat.succ_mul]
    unfold len at *
    omega

theorem group_count (m : ℕ) {l : ℕ} (_hl : 0 < l) :
    l*(groups m l - 1) ≤ m-1 := by
  simp [groups,mul_comm l,Nat.div_mul_le_self]

theorem Blocks.group_bound (h : Blocks f S b m) (l : ℕ) (x : X) (a : x ∈ S) :
    sect b l x < groups m l :=
  Nat.lt_succ_of_le (Nat.div_le_div_right (Nat.le_sub_one_of_lt (h.below _ a)))

theorem Blocks.sorted (h : Blocks f S b m) (l : ℕ) : Sorted S (sect b l) :=
  fun _ a _ u g => Nat.div_le_div_right (h.mono _ a _ u g)

theorem Blocks.split {l : ℕ} (h : Blocks f S b m) (hl : 0 < l)
    (a : ℕ) : Blocks f (S.filter (fun x => sect b l x = a)) (fun x => b x%l) (len m l a) := by
  have key (x : X) (e : sect b l x = a) : a*l+b x%l = b x := by
    rw [← e,mul_comm,sect,Nat.div_add_mod]
  refine ⟨?_,?_,?_⟩
  · intro x hx y hy g
    obtain ⟨u,p⟩ := mem_filter.mp hx
    obtain ⟨v,q⟩ := mem_filter.mp hy
    have := h.mono _ u _ v g
    have := key x p
    have := key y q
    omega
  · intro x hx
    obtain ⟨u,p⟩ := mem_filter.mp hx
    have := h.below _ u
    have := key x p
    have := Nat.mod_lt (b x) hl
    unfold len
    omega
  · intro x hx y hy e v
    obtain ⟨u,p⟩ := mem_filter.mp hx
    obtain ⟨w,q⟩ := mem_filter.mp hy
    exact h.inj _ u _ w (by rw [← key x p,← key y q,e]) v

def Bound (X V : Type) [LinearOrder X] (i j : ℕ) : Prop :=
  ∀ (S : Finset X) (f : X → V) (b : X → ℕ) (m : ℕ),
    Blocks f S b m → Three f S → m ≤ ack i j →
      S.card ≤ 4*(i+1)*(S.image f).card + 8*(i+1)*j*(m-1)

omit [LinearOrder X] in
theorem letters_by_group (S : Finset X) (f : X → V) (g : X → ℕ) (q : ℕ) :
    let T := locals S f g
    ∑ a ∈ range q, ((T.filter (fun x => g x = a)).image f).card ≤ (T.image f).card := by
  intro T
  rw [← card_biUnion]
  · exact card_le_card (biUnion_subset.mpr (fun _ _ => image_subset_image (filter_subset _ _)))
  · intro i _ j _ ne
    apply disjoint_left.mpr
    intro z h k
    obtain ⟨x,hx,rfl⟩ := mem_image.mp h
    obtain ⟨y,hy,e⟩ := mem_image.mp k
    obtain ⟨u,rfl⟩ := mem_filter.mp hx
    obtain ⟨w,rfl⟩ := mem_filter.mp hy
    exact ne (loc_same u (mem_filter.mp w).1 e).symm

theorem locals_bound {i j : ℕ} (h : Blocks f S b m) (t : Three f S)
    (ih : Bound X V i j) (p : 0 < ack i j) :
    let T := locals S f (sect b (ack i j))
    T.card ≤ 4*(i+1)*(T.image f).card + 8*(i+1)*j*(m-1) := by
  intro T
  let l := ack i j
  let q := groups m l
  let g := sect b l
  let U := fun a => T.filter (fun x => g x = a)
  have u : T ⊆ S := filter_subset _ _
  have count : T.card = ∑ a ∈ range q, (U a).card := by
    apply card_eq_sum_card_fiberwise
    exact fun x hx => mem_range.mpr (h.group_bound l _ (u hx))
  have a (k : ℕ) : (U k).card ≤
      4*(i+1)*((U k).image f).card + 8*(i+1)*j*(len m l k-1) := by
    apply ih (U k) f (fun x => b x%l) (len m l k)
    · exact (h.sub u).split p k
    · exact t.sub ((filter_subset _ _).trans u)
    · exact min_le_left _ _
  rw [count]
  apply (sum_le_sum (s := range q) (fun k _ => a k)).trans
  rw [sum_add_distrib,← mul_sum,← mul_sum]
  exact Nat.add_le_add (Nat.mul_le_mul_left _ (letters_by_group S f g q))
    (Nat.mul_le_mul_left _ (len_sum m l q))

theorem middle_bound {i j : ℕ} (h : Blocks f S b m) (t : Three f S) (mj : m ≤ ack i (j+1))
    (p : 0 < ack i j) (prev : ∀ i', i = i'+1 → ∀ w, Bound X V i' w) :
    let g := sect b (ack i j)
    ((mid S f g).image (fun x => (g x,f x))).card ≤
      4*i*((globalSet S f g).image f).card + 8*i*(m-1) := by
  intro g
  cases i with
  | zero =>
    rw [mid_none f (g := sect b (ack 0 j)) ?_]
    · simp
    · intro x hx
      apply (Nat.div_lt_iff_lt_mul p).mpr
      have u := (h.below x hx).trans_le mj
      rw [ack_base] at u p ⊢
      omega
  | succ i =>
    let l := ack (i+1) j
    have u : m ≤ ack i l := mj
    have q : groups m l ≤ ack i l := by
      have v := ack_double i l
      unfold groups
      exact (Nat.succ_le_succ (Nat.div_le_self (m-1) l)).trans (by unfold l at *; omega)
    have a := h.sorted l
    obtain ⟨R,s,v,sz⟩ := mid_word (f := f) a (h.group_bound l)
    have r : R ⊆ S := s.trans (filter_subset _ _)
    have b' := prev i rfl l R f _ _ v (t.sub r) q
    rw [sz]
    apply b'.trans
    apply Nat.add_le_add
    · exact Nat.mul_le_mul_left _ (card_le_card (image_subset_image s))
    · rw [mul_assoc (8*(i+1))]
      exact Nat.mul_le_mul_left _ (group_count m p)

/-- 三阶分组递推。第一层使用两组二分，高层将中间各组缩成每列一项。 -/
theorem bound (X V : Type) [LinearOrder X] (i j : ℕ) : Bound X V i j := by
  induction i using Nat.strong_induction_on generalizing j with
  | ind i prev =>
    induction j with
    | zero =>
      intro S f b m h _ l
      have a : m ≤ 1 := by cases i <;> simp [ack_base,ack_zero] at l <;> omega
      exact h.small.trans (by nlinarith)
    | succ j ih =>
      intro S f b m h t l
      by_cases e : m ≤ 2
      · exact h.small.trans (by
          apply le_add_right
          rw [mul_comm]
          exact Nat.mul_le_mul_right _ (by omega))
      have p : 0 < ack i j := by
        by_cases a : j = 0
        · subst j
          rw [zero_add,ack_one] at l
          omega
        · have := ack_double i j
          omega
      let g := sect b (ack i j)
      have u := three_parts h t (h.sorted (ack i j))
      have v := locals_bound h t ih p
      have w := middle_bound h t l p (fun i' e z => prev i' (by omega) z)
      have size := Nat.mul_le_mul_left (4*(i+1)) (alphabets S f g)
      have small : 3*m ≤ 8*(m-1) := by omega
      dsimp only [g] at *
      linarith only [u,v,w,size,small]


end
end EpsNets3D.TwoB.DS
