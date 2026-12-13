module

public import EpsNetsAnalysis.TwoB.Instances

@[expose] public section

namespace EpsNets3D.TwoB
noncomputable section
open scoped Classical
open Finset


variable {J : Type} {D : Layout J} {r s : ℕ}

def row (D : Layout J) (x : D.Row) := univ.filter fun v => D.hit x v

@[simp] theorem in_row (i : D.Item) (x : D.Row) : i ∈ row D x ↔ D.hit x i := by
  simp [row]

theorem Counts.row_sum (c : Counts D r s) : ∑ x, (row D x).card = r*Fintype.card D.Item := by
  simp only [row,← sum_bit]
  rw [sum_comm]
  simp only [c.uniform,sum_const,card_univ,smul_eq_mul,mul_comm]

abbrev Full (D : Layout J) (s : ℕ) := {x : D.Row // (row D x).card = s}

def transpose (D : Layout J) (s : ℕ) (x : Full D s) := row D x.val

theorem Counts.row_lin (c : Counts D r s) {i j : D.Item} (ne : i ≠ j)
    {x y : D.Row} (a : D.hit x i) (b : D.hit x j) (a' : D.hit y i) (b' : D.hit y j) :
    x = y := by
  have u : (univ.filter fun z => D.hit z i ∧ D.hit z j).card ≤ 1 := by
    rw [← sum_bit]
    exact (Nat.le_add_right _ _).trans (c.linear _ _ ne)
  exact card_le_one_iff.mp u
    (mem_filter.mpr ⟨mem_univ _,a,b⟩) (mem_filter.mpr ⟨mem_univ _,a',b'⟩)

theorem Counts.col_exists (c : Counts D r s) (hr : 0 < r) (i : D.Item) :
    ∃ x, D.hit x i := by
  have u := c.uniform i
  rw [sum_bit] at u
  obtain ⟨x,hx⟩ := card_pos.mp (hr.trans_eq u.symm)
  exact ⟨x,(mem_filter.mp hx).2⟩

theorem Counts.col_unique (c : Counts D r s) (hr : 2 ≤ r)
    {i j : D.Item} (e : ∀ x, D.hit x i → D.hit x j) : i = j := by
  by_contra ne
  have h := c.linear i j ne
  have he (x : D.Row) : bit (D.hit x i ∧ D.hit x j) = bit (D.hit x i) :=
    bit_congr ⟨And.left,fun a => ⟨a,e x a⟩⟩
  simp only [he,c.uniform] at h
  omega


/-- 只保留恰好满宽的行。由总行数估计可知，它们至少承载一半关联。 -/
theorem Counts.full_inc [Fintype J] (c : Counts D r s) (h : Fintype.card J = 4*s*s) :
    r*Fintype.card D.Item ≤ 2*s*Fintype.card (Full D s) := by
  have p (x : D.Row) :
      (s+1)*(row D x).card ≤ s*s + s*bit ((row D x).card = s) := by
    have le : (row D x).card ≤ s := by simpa only [row,sum_bit] using c.cap x
    by_cases eq : (row D x).card = s
    · simp only [eq,bit_true]; exact le_of_eq (by ring)
    · have a := Nat.mul_le_mul_left s (show (row D x).card + 1 ≤ s by omega)
      simp only [bit,eq,↓reduceIte,mul_zero,add_zero]
      nlinarith
  have a := sum_le_sum (s:=univ) fun x _ => p x
  have f : (∑ x, bit ((row D x).card = s)) = Fintype.card (Full D s) := by
    rw [sum_bit,Fintype.card_subtype]
  rw [← mul_sum,c.row_sum,sum_add_distrib,sum_const,card_univ,smul_eq_mul,← mul_sum,f] at a
  have b := Nat.mul_le_mul_left s c.size
  have e := Fintype.card_congr D.owner
  rw [Fintype.card_prod,h] at e
  rw [e] at a b ⊢
  linarith only [a,b, Nat.zero_le (s*s*(2*r))]

theorem Counts.dual_dense [Fintype J] (c : Counts D (2^s) s) (h : Fintype.card J = 4*s*s) :
    Dense (transpose D s) s := by
  refine ⟨fun i => i.property,?_,?_,c.full_inc h⟩
  · intro x y ne
    rw [card_le_one]
    intro i hi j hj
    simp only [transpose,mem_inter,in_row] at hi hj
    by_contra e
    exact ne (Subtype.ext (c.row_lin e hi.1 hj.1 hi.2 hj.2))
  · intro i
    rw [← c.uniform i,sum_bit]
    apply card_le_card_of_injOn Subtype.val
    · intro x hx
      simp only [atRow,transpose,SetLike.mem_coe,mem_filter,in_row,mem_univ,true_and] at hx ⊢
      exact hx
    · exact Subtype.val_injective.injOn

/-- 对偶表的原始对象为列，这里估计总列数。 -/
theorem dual_count {m f : ℕ} (hs : 5 ≤ s) (w : m = 4*s*s)
    (p : PortBound (2^s) m f) :
    8*(f*m) ≤ ack (2^s+3) 3 := by
  let u := 2^s
  have hu : 0 < u := by unfold u; positivity
  have q : 1 + s + s ≤ u := le_trans (by omega) (five_le_pow _ hs)
  have a : 2*s*s ≤ 2^u := by
    have c : 2*s*s ≤ 2*2^s*2^s :=
      Nat.mul_le_mul (Nat.mul_le_mul_left _ (nat_le_two_pow s)) (nat_le_two_pow s)
    have b : 2^(1+s+s) ≤ 2^u := Nat.pow_le_pow_right (by decide) q
    rw [pow_add,pow_add,pow_one] at b
    exact c.trans b
  have d : 4*m ≤ ack u 4 := le_trans (by rw [w]; linarith) (ack4_ge u)
  have b : f ≤ ack u (4*m) := by
    change PortBound u m f at p
    simpa [PortBound,hu.ne'] using p
  have s1 : f ≤ ack (u+1) 4 := by rw [ack_four]; exact b.trans (ack_mono _ d)
  have s2 : 4 + (3+m) ≤ ack (u+1) 4 := by
    have c : 3 ≤ m := by rw [w]; nlinarith
    exact le_trans (by rw [pow_succ]; linarith) (ack4_ge (u+1))
  rw [ack_three (u+2),ack_four (u+1)]
  calc
    _ ≤ 2^(3+m)*ack (u+1) 4 := by
      rw [pow_add,show 8*(f*m) = 2^3*m*f by ring]
      exact Nat.mul_le_mul (Nat.mul_le_mul_left _ (nat_le_two_pow _)) s1
    _ ≤ _ := (ack_shift u 4 _).trans (ack_mono _ s2)

end
end EpsNets3D.TwoB
