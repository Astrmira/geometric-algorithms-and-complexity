module

public import EpsNetsAnalysis.Transversals.GridLift.Keys

@[expose] public section

namespace EpsNets3D.Transversals.GridLift
noncomputable section
open scoped Classical
open Finset

open NetGraph _root_.EpsNets3D.Transversals.Lattice

variable {n B : ℕ} {i j k l : Fin n} {P : Fin n → ℤ × ℤ}


theorem radial_distinct (h : radialVal P B i = radialVal P B j) : i=j :=
  radial_unique (add_right_cancel h)

theorem no_cross (h : Box P B) (i j k : Fin n) :
    key P B (some i) (some j) ≠ radialVal P B k :=
  (gap h i j k).elim (fun p => p.2.ne) (fun p => p.2.ne')

theorem pairs (e : key P B (some i) (some j) = key P B (some k) (some l)) (a : i ≠ j) :
    (i=k ∧ j=l) ∨ (i=l ∧ j=k) :=
  pair_unique a (mul_left_cancel₀ (zero_lt_one.trans (height_pos n B)).ne' e)

/-- 每一个无序点对的距离都唯一，同时包括含附加源点的点对。 -/
theorem no_ties (h : Box P B) (u v w z : Site n) (a : u≠v) (b : w≠z)
    (q : hyp P B u v = hyp P B w z) :
    (u=w ∧ v=z) ∨ (u=z ∧ v=w) := by
  rw [test_eq] at q
  cases u <;> cases v <;> cases w <;> cases z <;> try contradiction
  · exact .inl ⟨rfl,congrArg some (radial_distinct q)⟩
  · exact .inr ⟨rfl,congrArg some (radial_distinct q)⟩
  · exact (no_cross h _ _ _ q.symm).elim
  · exact .inr ⟨congrArg some (radial_distinct q),rfl⟩
  · exact .inl ⟨congrArg some (radial_distinct q),rfl⟩
  · exact (no_cross h _ _ _ q.symm).elim
  · exact (no_cross h _ _ _ q).elim
  · exact (no_cross h _ _ _ q).elim
  · simpa only [Option.some.injEq] using pairs q (fun e => a (congrArg some e))

theorem radial_pos (h : Box P B) (i : Fin n) : 0 < radialVal P B i :=
  lt_of_le_of_lt (mul_nonneg (zero_lt_one.trans (height_pos n B)).le (by positivity))
    (key_middle h i).1

theorem key_pos (h : Box P B) (u v : Site n) (d : u ≠ v) : 0 < key P B u v := by
  cases u <;> cases v <;> try contradiction
  · exact radial_pos h _
  · exact radial_pos h _
  rename_i i j
  apply mul_pos (zero_lt_one.trans (height_pos n B))
  rw [← Int.cast_pos (R:=ℝ),sq_cast]
  exact sq_pos_of_pos (dist_pos.mpr ((point_inj.comp (move_inj P B)).ne
    (fun e => d (congrArg some e))))

theorem hyp_self (P : Fin n → ℤ × ℤ) (B : ℕ) (u : Site n) : hyp P B u u = 0 :=
  Code.distance_self (correct P B) _

theorem hyp_pos (h : Box P B) (u v : Site n) (d : u ≠ v) : 0 < hyp P B u v := by
  have q : key P B u u = 0 := by
    cases u <;> simp [key,Lattice.sq]
  rw [← hyp_self P B u,test_lt,q]
  exact key_pos h u v d

theorem distinct_points (h : Box P B) :
    Function.Injective (fun u => (code P B u).vec) := by
  intro i j e
  dsimp only at e
  by_contra n
  have q := hyp_pos h i j n
  have f : hyp P B i j = hyp P B j j := by
    unfold hyp Code.distance Code.score
    rw [e]
  rw [f,hyp_self] at q
  exact lt_irrefl _ q

end
end EpsNets3D.Transversals.GridLift
