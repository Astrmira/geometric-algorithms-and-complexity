module

public import EpsNetsAnalysis.Transversals.Remaining.ElevenSigns

@[expose] public section
namespace EpsNets3D.Transversals.Eleven
open Finset
open scoped Classical
noncomputable section

variable {m n : ℕ} {W : ℕ → ℕ} {q : Board m W n}
  {A B i j k l x y z : ℕ}

def in4 (i j k l : ℕ) := decide (i < 11) && decide (j < 11) &&
    decide (k < 11) && decide (l < 11)

theorem Board.full (q : Board m W n) : named q.f 11 = univ :=
  eq_of_subset_of_card_le (subset_univ _) (by rw [card_univ,q.hull.count,q.uniq.named_card])

theorem Board.side_values (q : Board m W n) (i j k l : ℕ)
    (low : in4 i j k l = true) (ok : weight (M4 i j k l) 11 = 4) :
    q.F (M4 i j k l) ↔
      ∀ x < 11, (M4 i j k l).testBit x = false →
      ∀ y < 11, (M4 i j k l).testBit y = false →
        0 < q.D i j k l x * q.D i j k l y := by
  simp only [in4,Bool.and_eq_true,decide_eq_true_eq] at low
  obtain ⟨⟨⟨h₀,h₁⟩,h₂⟩,h₃⟩ := low
  have eq := q.s4 h₀ h₁ h₂ h₃
  have n := (q.uniq.card _).trans ok
  rw [eq] at n
  unfold F
  have nz := q.wheel
  unfold Start at nz
  have pos (x y) : 0 < q.D i j k l x * q.D i j k l y ↔
      0 < br q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f x) *
        br q.v (q.f i) (q.f j) (q.f k) (q.f l) (q.f y) := by
    unfold D
    rw [mul_mul_mul_comm, mul_pos_iff_of_pos_left (mul_self_pos.mpr nz.nz)]
  have out (x) (h : x < 11) : (M4 i j k l).testBit x = false ↔
      q.f x ∉ ({q.f i,q.f j,q.f k,q.f l} : Finset q.I) := by
    rw [← eq,q.uniq.mem h,Bool.eq_false_iff]
  rw [eq,q.hull.one_side _ _ _ _ n]
  constructor
  · exact fun H x hx a y hy b => (pos x y).mpr
      (H _ ((out x hx).mp a) _ ((out y hy).mp b))
  intro H x hx y hy
  have all (x : q.I) : ∃ i < 11, q.f i = x := by
    have hh : x ∈ named q.f 11 := by rw [q.full];exact mem_univ _
    simpa [named] using hh
  obtain ⟨u,a,rfl⟩ := all x
  obtain ⟨w,b,rfl⟩ := all y
  exact (pos u w).mp (H u a ((out u a).mpr hx) w b ((out w b).mpr hy))

theorem Board.opposite (q : Board m W n) (i j k l x y : ℕ) (b : Bool)
    (low : in4 i j k l = true) (ok : weight (M4 i j k l) 11 = 4)
    (hx : x < 11) (hy : y < 11) (sx : (M4 i j k l).testBit x = false)
    (sy : (M4 i j k l).testBit y = false) (h : q.F (M4 i j k l))
    (tx : Signed b (q.D i j k l x)) (ty : Signed (!b) (q.D i j k l y)) : False := by
  have a := (q.side_values i j k l low ok).mp h x hx sx y hy sy
  have u := tx.prod ty
  have e : (b == !b) = false := by cases b <;> decide
  rw [e] at u
  exact a.not_ge (le_of_lt u)

def Board.sides (q : Board m W n) (i j k l : ℕ) (b : Bool) (A : ℕ) : Prop :=
  ∀ x ∈ pick 11 A, Signed b (q.D i j k l x)

theorem Board.side_one (q : Board m W n) (i j k l x : ℕ) (b : Bool) (h : x < 11)
    (s : Signed b (q.D i j k l x)) : q.sides i j k l b (bit x) := by
  intro y hy
  rw [pick_bit h,mem_singleton] at hy
  exact hy.symm ▸ s

theorem Board.side_both (q : Board m W n) (i j k l A B : ℕ) (b : Bool)
    (s : q.sides i j k l b A) (t : q.sides i j k l b B) :
    q.sides i j k l b (Nat.lor A B) := by
  intro x h
  rw [pick_or,mem_union] at h
  exact h.elim (s x) (t x)

theorem Board.all_sides (q : Board m W n) (i j k l A : ℕ) (b : Bool)
    (low : in4 i j k l = true) (ok : weight (M4 i j k l) 11 = 4)
    (full : weight (Nat.lor A (M4 i j k l)) 11 = 11)
    (s : q.sides i j k l b A) : q.F (M4 i j k l) := by
  have eq : pick 11 (Nat.lor A (M4 i j k l)) = range 11 := by
    apply eq_of_subset_of_card_le
    · exact filter_subset _ _
    rw [card_range,pick_card,full]
  have g (x) (hx : x < 11) (d : (M4 i j k l).testBit x = false) :
      Signed b (q.D i j k l x) := by
    have k : x ∈ pick 11 (Nat.lor A (M4 i j k l)) := by rw [eq];exact mem_range.mpr hx
    rw [pick_or,mem_union] at k
    exact s x (k.resolve_right (by simp [d]))
  apply (q.side_values i j k l low ok).mpr
  intro x h no y p t
  have u := (g x h no).prod (g y p t)
  rw [show (b == b) = true by simp] at u
  exact u

end
end EpsNets3D.Transversals.Eleven
