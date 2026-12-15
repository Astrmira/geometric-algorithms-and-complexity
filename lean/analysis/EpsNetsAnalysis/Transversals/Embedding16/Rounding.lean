module

public import EpsNetsAnalysis.Transversals.Embedding16.Slot

@[expose] public section

namespace EpsNets3D.Transversals.Embedding16
noncomputable section
open scoped Classical
open Finset

open Real Packet Tower Nav

variable {A B U X L I J W V Y Z : Type} {k d n m l : ℕ} {H s t p q ξ : ℝ} {r : Rates ξ}


variable [Fintype Y] [Fintype V]

def identifier (i : V) : ℝ := (Fintype.equivFin V i).val + 1

def approximation (H : ℝ) (x : Y → ℝ) (j : Y) : ℝ := ⌊H^150*x j⌋

def digitized (H : ℝ) (P : V → Y → ℝ) (i : V) :=
  pair (approximation H (P i)) (fun _ : Unit => identifier i)

theorem code_small (a : (Fintype.card V:ℝ) ≤ H) (i : V) :
    budget H 1 (identifier i) := by
  apply one_budget
  unfold identifier
  rw [abs_of_nonneg (by positivity)]
  exact le_trans (by exact_mod_cast (Fintype.equivFin V i).isLt : _ ≤ (Fintype.card V:ℝ)) a

omit [Fintype Y] in
theorem codes_inj (H : ℝ) (P : V → Y → ℝ) : Function.Injective (digitized H P) := by
  intro i j h
  have q : identifier i = identifier j := congrFun h (.inr ())
  apply (Fintype.equivFin V).injective
  exact Fin.ext (Nat.cast_injective (R:=ℝ) (add_right_cancel q))

omit [Fintype Y] in
theorem integer_coords (H : ℝ) (P : V → Y → ℝ) (i : V) (j : Y ⊕ Unit) :
    ∃ z : ℤ,digitized H P i j = z := by
  cases j
  · exact ⟨_,rfl⟩
  refine ⟨(Fintype.equivFin V i).val+1,?_⟩
  change identifier i = _
  simp [identifier]

omit [Fintype Y] in
theorem err_small (H : ℝ) (x : Y → ℝ) :
    small H 0 (approximation H x - H^150 • x) := by
  intro i
  change |(⌊H^150*x i⌋:ℝ)-H^150*x i| ≤ H^0
  rw [pow_zero,abs_le]
  constructor <;> linarith only [Int.floor_le (H^150*x i),Int.lt_floor_add_one (H^150*x i)]

omit [Fintype Y] in
theorem coordinate_bound (p : 2 ≤ H) (a : (Fintype.card V:ℝ) ≤ H)
    {P : V → Y → ℝ} {i : V} (m : small H 132 (P i)) :
    small H 283 (digitized H P i) := by
  have t : 1 ≤ H := by linarith
  have w := m.scale (power_budget (zero_le_one.trans t) 150)
  have x := (err_small H (P i)).plus w p
  rw [sub_add_cancel] at x
  exact x.pair (fun _ => (code_small a i).mono t (by decide))

omit [Fintype V] in
theorem deviation (p : 2 ≤ H) (n : (Fintype.card Y:ℝ) ≤ H) {x y : Y → ℝ}
    (l : small H 132 x) (r : small H 132 y) :
    budget H 287 (margin (approximation H x) (approximation H y) - H^300*margin x y) := by
  let R := H^150
  let a := approximation H x - R • x
  let b := approximation H y - R • y
  have e : margin (approximation H x) (approximation H y) - H^300*margin x y =
      R*(2*(dot x b + dot a y)-(dot x a + dot a x))+(2*dot a b-dot a a) := by
    dsimp only [a,b,R]
    simp only [margin,dot_sub_left,dot_sub_right,dot_scale_left,dot_scale_right]
    ring
  have z := power_budget (by linarith : 0 ≤ H) 150
  have u := err_small H x
  have v := err_small H y
  have o := two_budget p
  rw [e]
  exact (z.mul ((o.mul ((l.dot v n).add (u.dot r n) p)).sub
    ((l.dot u n).add (u.dot l n) p) p)).add ((o.mul (u.dot v n)).sub (u.dot u n) p) p

end
end EpsNets3D.Transversals.Embedding16
