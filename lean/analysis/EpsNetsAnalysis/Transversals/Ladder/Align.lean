module

public import EpsNetsAnalysis.Transversals.Ladder.Step

@[expose] public section

namespace EpsNets3D.Transversals.Ladder
noncomputable section
open scoped Classical
open Finset

open Real
variable {I J : Type} {X : Finset I} {x y z a t u v : ℝ}
  {l r i j k d : ℤ} {s : Bool} {m n D : ℕ}


theorem shift (s : Bool) (i : ℤ) : ∃ k : ℤ,2*offset s (i+1)=k+offset s i := by
  cases s with
  | false => exact ⟨0,by simp [offset]⟩
  | true =>
    by_cases b : i%2=0
    · exact ⟨-1,by norm_num [offset,b,show (i+1)%2≠0 by omega]⟩
    exact ⟨1,by norm_num [offset,b,show (i+1)%2=0 by omega]⟩

theorem edge_step (s : Bool) (i l : ℤ) : ∃ k,edge s (i+1) l=edge s i k := by
  obtain ⟨d,e⟩ := shift s i
  refine ⟨2*l+d,?_⟩
  rw [edge,edge,next]
  push_cast
  linarith only [congrArg (fun t => step i*t) e]

theorem align (s : Bool) (i l : ℤ) (n : ℕ) :
    ∃ k,edge s (i+n) l=edge s i k := by
  induction n generalizing l with
  | zero => exact ⟨l,by simp⟩
  | succ n ih =>
    rw [Nat.cast_succ,←add_assoc]
    obtain ⟨b,r⟩ := edge_step s (i+n) l
    obtain ⟨c,u⟩ := ih b
    exact ⟨_,r.trans u⟩

theorem endpoint (s : Bool) (i l : ℤ) (n : ℕ) :
    edge s i (l+(2:ℤ)^n) = edge s i l+step (i+n) := by
  rw [edge,edge,many]
  push_cast
  ring

theorem children (s : Bool) (i l : ℤ) (n : ℕ) :
    ∃ k,∀ x,label s (i+n) x=l → label s i x ∈ Ico k (k+(2:ℤ)^n) := by
  obtain ⟨k,q⟩ := align s i l n
  refine ⟨k,fun x m => ?_⟩
  obtain ⟨a,b⟩ := cell.mp m
  rw [q] at a b
  rw [←endpoint] at b
  refine mem_Ico.mpr ⟨(at_edge s i k).symm.trans_le (increasing s i a),?_⟩
  have f := low s i x
  by_contra! d
  have r : edge s i (k+(2:ℤ)^n) ≤ edge s i (label s i x) :=
    mul_le_mul_of_nonneg_left (add_le_add_left (Int.cast_le.mpr d) _) (positive _).le
  exact b.not_ge (r.trans f)

end
end EpsNets3D.Transversals.Ladder
