module

public import EpsNetsAnalysis.Transversals.Remaining.RecordAlign

@[expose] public section
namespace EpsNets3D.Transversals.Records
open Finset IntervalCheck
open scoped Classical
noncomputable section

-- 实例中的高次幂都来自系数非负的线性因子，直接对打包整数取幂。
def Signal.fast (s : Signal) (d : ℕ) : Signal :=
  if s.n = 0 then ⟨s.d*d,s.m^d,s.p^d,0,s.r^d⟩ else s.pow d

theorem Signal.fast_eq (s : Signal) (d : ℕ) : s.fast d = s.pow d := by
  unfold fast
  split
  · next e =>
    induction d with
    | zero => simp [pow,num]
    | succ d ih => rw [pow,← ih];simp [times,e,pow_succ,Nat.mul_succ]
  · rfl

def Signal.fill (B n : ℕ) (s : Signal) :=
  if s.d = n then s else s.times ((seg B 1 1 1).fast (n-s.d))
def Signal.add (B : ℕ) (s t : Signal) :=
  let d := max s.d t.d
  (s.fill B d).merge (t.fill B d)

theorem Signal.fill_eq (B n : ℕ) (s : Signal) : s.fill B n = s.align B n := by
  unfold fill align
  rw [fast_eq]
  split
  · next h => rw [h,Nat.sub_self,pow];simp [times,num]
  · rfl

theorem Signal.Good.add {B : ℕ} {s t : Signal} {f g : ℝ → ℝ} (p : Good B s f) (z : Good B t g) :
    Good B (Signal.add B s t) (fun x => f x+g x) := by
  simp only [Signal.add,fill_eq]
  exact p.plus z

end
end EpsNets3D.Transversals.Records
