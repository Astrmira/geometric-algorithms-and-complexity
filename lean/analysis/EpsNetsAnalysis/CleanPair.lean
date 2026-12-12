module

public import EpsNetsAnalysis.DensePair

@[expose] public section

namespace EpsNets3D.DenseGrid
noncomputable section
open scoped Classical
open Finset

open BinaryGrid


variable {α β : Type}

def compatible (p : α → β → Prop) (W : α → β → Finset α) (a b : α) (x : β) :=
  p a x ∧ p b x ∧ b ∉ W a x ∧ a ∉ W b x

/-- 在两次复制中排除原列指定的坏字母。每对字母的损失只按有向坏对总数计一次。 -/
theorem clean_pair (A : Finset α) (B : Finset β) (p : α → β → Prop)
    (W : α → β → Finset α) (R D : ℕ) (_hR : 0 < R)
    (bound : ∀ a x, a ∈ W a x ∧ (W a x).card ≤ D)
    (big : 4*R^2*D ≤ A.card) (hb : B.Nonempty)
    (ha' : A.Nonempty)
    (dense : A.card*B.card ≤ R*∑ a ∈ A, (B.filter (p a)).card) :
    ∃ a ∈ A, ∃ b ∈ A, a ≠ b ∧ B.card ≤ 4*R^2*(B.filter (compatible p W a b)).card := by
  let f := fun x => (A.filter (fun a => p a x)).card
  let g := fun a b => (B.filter (fun x => p a x ∧ p b x)).card
  have den : A.card*B.card ≤ R*∑ x ∈ B, f x := by
    unfold f
    simp only [card_filter] at dense ⊢
    rw [sum_comm] at dense
    exact dense
  have eq : ∑ x ∈ B, (f x)^2 = ∑ a ∈ A, ∑ b ∈ A, g a b := by
    have e (x : β) : (f x)^2 = ∑ a ∈ A, ∑ b ∈ A, if p a x ∧ p b x then 1 else 0 := by
      simp only [f,sq,card_filter,sum_mul,mul_sum]
      apply sum_congr rfl
      intro a _
      apply sum_congr rfl
      intro b _
      by_cases h : p a x <;> simp [h]
    simp only [e,g,card_filter]
    rw [sum_comm]
    exact sum_congr rfl fun _ _ => sum_comm
  have cs : (∑ x ∈ B, f x)^2 ≤ B.card*(∑ x ∈ B, (f x)^2) := by
    simpa using sum_mul_sq_le_sq_mul_sq B (fun _ => (1:ℕ)) f
  rw [eq] at cs
  have lo : (A.card*B.card)^2 ≤ R^2*(B.card*(∑ a ∈ A, ∑ b ∈ A, g a b)) := by
    apply (Nat.pow_le_pow_left den 2).trans
    rw [mul_pow]
    exact Nat.mul_le_mul_left _ cs
  let bad := fun a b => B.filter (fun x => b ∈ W a x)
  have row (a : α) : ∑ b ∈ A, (bad a b).card ≤ B.card*D := by
    have e (x : β) (_ : x ∈ B) : (A.filter (fun b => b ∈ W a x)).card ≤ D :=
      (card_le_card (show A.filter (fun b => b ∈ W a x) ⊆ W a x from
        fun _ h => (mem_filter.mp h).2)).trans (bound a x).2
    have r := sum_le_sum e
    unfold bad
    simp only [card_filter,sum_const,smul_eq_mul] at r ⊢
    rw [sum_comm]
    exact r
  have both := sum_le_sum (s := A) fun a _ => row a
  rw [sum_const,smul_eq_mul] at both
  by_contra! hn
  have hi (a : α) (ha : a ∈ A) (b : α) (hb' : b ∈ A) :
      4*R^2*g a b ≤ B.card + 4*R^2*((bad a b).card + (bad b a).card) := by
    let H := B.filter (compatible p W a b)
    have c : 4*R^2*H.card ≤ B.card := by
      by_cases e : a = b
      · subst b
        have u : B.filter (compatible p W a a) = ∅ :=
          eq_empty_of_forall_notMem fun x hx => (mem_filter.mp hx).2.2.2.1 (bound a x).1
        unfold H
        rw [u,card_empty,mul_zero]; exact Nat.zero_le _
      exact (hn a ha b hb' e).le
    have sub : B.filter (fun x => p a x ∧ p b x) ⊆ H ∪ (bad a b ∪ bad b a) := by
      intro x hx
      obtain ⟨h,u,v⟩ := mem_filter.mp hx
      by_cases h1 : b ∈ W a x
      · exact mem_union_right _ (mem_union_left _ (mem_filter.mpr ⟨h,h1⟩))
      by_cases h2 : a ∈ W b x
      · exact mem_union_right _ (mem_union_right _ (mem_filter.mpr ⟨h,h2⟩))
      exact mem_union_left _ (mem_filter.mpr ⟨h,u,v,h1,h2⟩)
    have u := (card_le_card sub).trans ((card_union_le _ _).trans
      (Nat.add_le_add_left (card_union_le _ _) _))
    exact (Nat.mul_le_mul_left _ u).trans (by rw [mul_add]; exact Nat.add_le_add_right c _)
  have all := sum_le_sum (s := A) fun a ha => sum_le_sum (hi a ha)
  simp only [← mul_sum,sum_add_distrib,sum_const,smul_eq_mul] at all
  have flip : ∑ a ∈ A, ∑ b ∈ A, (bad b a).card ≤ A.card*(B.card*D) := by
    rw [sum_comm]; exact both
  have up : 4*R^2*(∑ a ∈ A, ∑ b ∈ A, g a b) ≤ 3*A.card^2*B.card := by
    linarith only [all,Nat.mul_le_mul_left (4*R^2) both,Nat.mul_le_mul_left (4*R^2) flip,
      Nat.mul_le_mul_right (A.card*B.card) big]
  have ha := card_pos.mpr ha'
  have hb' := card_pos.mpr hb
  linarith only [lo,Nat.mul_le_mul_right B.card up,show 0 < A.card^2*B.card^2 by positivity]



def wx (W : ℕ → ℕ → β → Finset Cell) (a : ℕ) (z : ℕ × β) :=
  insert a ((W a z.1 z.2).image Prod.fst)
def wy (W : ℕ → ℕ → β → Finset Cell) (a b c : ℕ) (x : β) :=
  insert c (((W a c x).image Prod.snd) ∪ ((W b c x).image Prod.snd))
def square (p : ℕ → ℕ → β → Prop) (W : ℕ → ℕ → β → Finset Cell) (a b c d : ℕ) :=
  compatible (fun y x => compatible (fun u z => p u z.1 z.2) (wx W) a b (y,x))
    (wy W a b) c d

theorem clean_rectangle (A : Finset ℕ) (B : Finset β) (p : ℕ → ℕ → β → Prop)
    (W : ℕ → ℕ → β → Finset Cell) (r D : ℕ) (bound : ∀ a b x, (W a b x).card ≤ D)
    (big : 2^(4*r+7)*(D+1) ≤ A.card) (hb : B.Nonempty)
    (dense : A.card*(A.card*B.card) ≤ 2^r*∑ a ∈ A, ∑ b ∈ A, (B.filter (p a b)).card) :
    ∃ a ∈ A, ∃ b ∈ A, ∃ c ∈ A, ∃ d ∈ A, a ≠ b ∧ c ≠ d ∧
      B.card ≤ 2^(4*r+6)*(B.filter (square p W a b c d)).card := by
  have ha := card_pos.mp (lt_of_lt_of_le (by positivity) big)
  have e : 4*(2^r)^2*(D+1) ≤ A.card := by
    apply le_trans _ big
    rw [show (4:ℕ) = 2^2 by decide,← pow_mul,← pow_add]
    exact Nat.mul_le_mul_right _ (Nat.pow_le_pow_right (by decide) (by omega))
  have ax (a : ℕ) (z : ℕ × β) : a ∈ wx W a z ∧ (wx W a z).card ≤ D+1 := by
    exact ⟨mem_insert_self ..,(card_insert_le ..).trans
      (Nat.add_le_add_right (card_image_le.trans (bound ..)) 1)⟩
  let P := fun (a : ℕ) (z : ℕ × β) => p a z.1 z.2
  obtain ⟨a,ha',b,hb',u,h⟩ := clean_pair A (A ×ˢ B) P (wx W) (2^r) (D+1) (by positivity)
    ax e (ha.product hb) ha (by simp only [P,card_filter,card_product,sum_product]; simpa only [card_filter] using dense)
  let Q := fun c x => compatible P (wx W) a b (c,x)
  have h' : A.card*B.card ≤ 4*(2^r)^2*∑ y ∈ A, (B.filter (Q y)).card := by
    simpa only [Q,card_product,card_filter,sum_product] using h
  have v : 4*(4*(2^r)^2)^2 = 2^(4*r+6) := by
    rw [show (4:ℕ) = 2^2 by decide,← pow_mul (2:ℕ) r 2,← pow_add,← pow_mul,← pow_add]
    congr 1; omega
  have f : 4*(4*(2^r)^2)^2*(2*(D+1)) ≤ A.card := by
    rw [v,← mul_assoc,← pow_succ]
    exact big
  have ay (c : ℕ) (x : β) : c ∈ wy W a b c x ∧ (wy W a b c x).card ≤ 2*(D+1) := by
    refine ⟨mem_insert_self ..,(card_insert_le ..).trans ?_⟩
    have s := (card_union_le ((W a c x).image Prod.snd) ((W b c x).image Prod.snd)).trans
      (Nat.add_le_add (card_image_le.trans (bound a c x)) (card_image_le.trans (bound b c x)))
    omega
  obtain ⟨c,hc,d,hd,l,g⟩ := clean_pair A B Q (wy W a b) _ _ (by positivity) ay f hb ha h'
  rw [v] at g
  exact ⟨a,ha',b,hb',c,hc,d,hd,u,l,g⟩

theorem square_ok {p : ℕ → ℕ → β → Prop} {W : ℕ → ℕ → β → Finset Cell}
    {a b c d : ℕ} {x : β} (g : square p W a b c d x)
    {i j : ℕ} (e : i = a ∨ i = b) (f : j = c ∨ j = d) :
    p i j x ∧ ∀ z ∈ W i j x, (z.1 = a ∨ z.1 = b → i = z.1) ∧
      (z.2 = c ∨ z.2 = d → j = z.2) := by
  simp only [square,compatible,wx,wy,mem_insert,mem_union,mem_image,not_or] at g
  obtain ⟨⟨g1,g2,⟨_,g3⟩,_,g4⟩,⟨g5,g6,⟨_,g7⟩,_,g8⟩,⟨_,g9,g10⟩,_,g11,g12⟩ := g
  rcases e with rfl|rfl <;> rcases f with rfl|rfl <;>
    refine ⟨by assumption,?_⟩ <;> intro z hz <;> constructor <;>
    rintro (u|u) <;> first | exact u.symm | exfalso; solve
      | exact g3 ⟨z,hz,u⟩
      | exact g4 ⟨z,hz,u⟩
      | exact g7 ⟨z,hz,u⟩
      | exact g8 ⟨z,hz,u⟩
      | exact g9 ⟨z,hz,u⟩
      | exact g10 ⟨z,hz,u⟩
      | exact g11 ⟨z,hz,u⟩
      | exact g12 ⟨z,hz,u⟩

end
end EpsNets3D.DenseGrid
