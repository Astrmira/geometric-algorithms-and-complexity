module

public import EpsNetsAnalysis.Transversals.Slice.Grid

@[expose] public section

namespace EpsNets3D.Transversals.Slice
noncomputable section
open scoped Classical
open Finset

open Polynomial Real Precision
variable {I J : Type} [Fintype I] [DecidableEq I] [Fintype J] [DecidableEq J]
  {b d m n : ℕ} {x y z u v w a r l t : ℝ} {P Q : ℝ[X]}


variable {A : Curve} {S U : Finset I} {f g : I → ℝ}

theorem near_cell (p : 0 < r) (h : |x-y| ≤ 64*r) :
    cell r x ∈ Icc (cell r y-64) (cell r y+64) := by
  have a (x y : ℝ) (h : x-y ≤ 64*r) : cell r x ≤ cell r y+64 := by
    have v := wall_le p x
    have w := wall_lt p y
    unfold wall at *
    have q : (cell r x:ℝ) < (cell r y:ℝ) + 65 := by apply lt_of_mul_lt_mul_right _ p.le; linarith
    have z : cell r x < cell r y+65 := by exact_mod_cast q
    omega
  obtain ⟨l,u⟩ := abs_le.mp h
  exact mem_Icc.mpr ⟨by have := a y x (by linarith); omega,a x y u⟩

omit [Fintype I] [DecidableEq I] in
theorem column (p : 0 < r) (q : U.Nonempty) (v : ∀ i ∈ U,|f i-y| ≤ 64*r) :
    ∃ k : ℤ, U.card ≤ 129*(U.filter fun i => cell r (f i)=k).card := by
  obtain ⟨k,_,t,_⟩ := largest q (fun i => cell r (f i)) (fun i z => near_cell p (v i z))
  rw [Int.card_Icc,show cell r y+64+1-(cell r y-64)=129 by ring] at t
  exact ⟨k,t⟩

theorem facing (p0 : 0 < r) (a : ℝ) (k : ℤ) :
    ∃ e : Bool,∀ x, cell r x=k → flip e a-r < flip e x := by
  by_cases h : a ≤ wall r k
  · refine ⟨false,fun x v => ?_⟩
    have p := wall_le p0 x
    rw [v] at p
    change a-r < x
    linarith
  refine ⟨true,fun x v => ?_⟩
  have p := wall_lt p0 x
  rw [v] at p
  change -a-r < -x
  linarith


end
end EpsNets3D.Transversals.Slice
